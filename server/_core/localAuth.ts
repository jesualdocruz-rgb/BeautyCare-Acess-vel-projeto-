import crypto from "node:crypto";
import type { Express, Request, Response } from "express";
import { ipKeyGenerator, rateLimit } from "express-rate-limit";
import { z } from "zod";
import * as db from "../db";
import { clearAuthCookies, getAuthCookies, hashToken, setAuthCookies, REFRESH_COOKIE } from "./authCookies";
import { createAccessToken, createRefreshToken, verifyRefreshToken } from "./localJwt";
import { hashPassword, verifyPassword } from "./password";

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(320),
  password: z.string().min(8).max(128),
});

const registerSchema = credentialsSchema.extend({
  name: z.string().trim().min(2).max(120),
});

function emailKey(req: Request) {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const ip = ipKeyGenerator(req.ip ?? "unknown");
  return `${ip}:${crypto.createHash("sha256").update(email).digest("hex")}`;
}

const loginIpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Muitas tentativas. Tente novamente mais tarde." },
});

const loginAccountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  keyGenerator: emailKey,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Muitas tentativas para esta conta." },
});

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Limite de cadastros atingido. Tente mais tarde." },
});

function genericAuthError(res: Response) {
  res.status(401).json({ error: "E-mail ou senha inválidos" });
}

async function issueSession(res: Response, userId: number) {
  const sessionId = crypto.randomUUID();
  const accessToken = await createAccessToken(userId);
  const refreshToken = await createRefreshToken(userId, sessionId);

  await db.createAuthSession({
    id: sessionId,
    userId,
    refreshTokenHash: hashToken(refreshToken),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  setAuthCookies(res, accessToken, refreshToken);
}

export function registerLocalAuthRoutes(app: Express) {
  app.post("/api/auth/register", registerLimiter, async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Dados de cadastro inválidos" });
      return;
    }

    const { name, email, password } = parsed.data;
    try {
      if (await db.getLocalAccountByEmail(email)) {
        res.status(409).json({ error: "Não foi possível criar a conta com esses dados" });
        return;
      }

      const user = await db.createLocalAccount({
        name,
        email,
        passwordHash: await hashPassword(password),
      });
      await issueSession(res, user.id);

      res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
      console.error("[Auth] Registration failed", error instanceof Error ? error.message : "unknown error");
      res.status(409).json({ error: "Não foi possível criar a conta com esses dados" });
    }
  });

  app.post("/api/auth/login", loginIpLimiter, loginAccountLimiter, async (req, res) => {
    const parsed = credentialsSchema.safeParse(req.body);
    if (!parsed.success) {
      genericAuthError(res);
      return;
    }

    const { email, password } = parsed.data;
    try {
      const account = await db.getLocalAccountByEmail(email);
      if (!account || !(await verifyPassword(account.credentials.passwordHash, password))) {
        genericAuthError(res);
        return;
      }

      await db.markUserSignedIn(account.user.id);
      await issueSession(res, account.user.id);
      res.json({ user: { id: account.user.id, name: account.user.name, email: account.user.email, role: account.user.role } });
    } catch (error) {
      console.error("[Auth] Login failed", error instanceof Error ? error.message : "unknown error");
      res.status(503).json({ error: "Serviço de autenticação indisponível" });
    }
  });

  app.post("/api/auth/refresh", loginIpLimiter, async (req, res) => {
    const refreshToken = getAuthCookies(req)[REFRESH_COOKIE] as string | undefined;
    if (!refreshToken) {
      res.status(401).json({ error: "Sessão expirada" });
      return;
    }

    try {
      const payload = await verifyRefreshToken(refreshToken);
      const session = await db.getActiveAuthSession(payload.sessionId, hashToken(refreshToken));
      if (!session || session.userId !== payload.userId) {
        res.status(401).json({ error: "Sessão expirada" });
        return;
      }

      await db.revokeAuthSession(session.id);
      await issueSession(res, session.userId);
      res.status(204).send();
    } catch {
      clearAuthCookies(res);
      res.status(401).json({ error: "Sessão expirada" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    const refreshToken = getAuthCookies(req)[REFRESH_COOKIE] as string | undefined;
    if (refreshToken) {
      try {
        const payload = await verifyRefreshToken(refreshToken);
        await db.revokeAuthSession(payload.sessionId);
      } catch {
        // Logout remains idempotent when the token has already expired.
      }
    }
    clearAuthCookies(res);
    res.status(204).send();
  });
}
