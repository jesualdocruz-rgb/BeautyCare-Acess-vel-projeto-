import crypto from "node:crypto";
import type { Request, Response } from "express";
import { parse as parseCookieHeader } from "cookie";
import { ENV } from "./env";

export const ACCESS_COOKIE = "bc_access";
export const REFRESH_COOKIE = "bc_refresh";

const crossOrigin = Boolean(ENV.frontendOrigin && !ENV.frontendOrigin.includes("localhost"));
const sameSite: "none" | "lax" = crossOrigin ? "none" : "lax";
const secure = ENV.isProduction || crossOrigin;

export function getAuthCookies(req: Request) {
  return parseCookieHeader(req.headers.cookie ?? "");
}

export function setAuthCookies(
  res: Response,
  accessToken: string,
  refreshToken: string,
) {
  res.cookie(ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    secure,
    sameSite,
    path: "/",
    maxAge: 15 * 60 * 1000,
  });
  res.cookie(REFRESH_COOKIE, refreshToken, {
    httpOnly: true,
    secure,
    sameSite,
    path: "/api/auth",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, { httpOnly: true, secure, sameSite, path: "/" });
  res.clearCookie(REFRESH_COOKIE, { httpOnly: true, secure, sameSite, path: "/api/auth" });
}

export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}
