# BeautyCare Acessível — Plano de implementação

## Objetivo
Construir um MVP web acessível que conecte pessoas idosas e pessoas com deficiência a profissionais de beleza próximos, com busca, filtros de acessibilidade, perfis, agendamento e avaliação.

## Decisões de implementação
- Frontend React + TypeScript existente no starter Webdev.
- Primeira entrega com dados demonstrativos locais para permitir navegação completa sem depender de login ou disponibilidade de dados reais.
- Estado da busca, favoritos, agendamentos, avaliações e preferências de acessibilidade mantido na interface durante a sessão.
- Estrutura preparada para evolução posterior para procedimentos tRPC e tabelas Drizzle de usuários, profissionais, serviços, horários, agendamentos e avaliações.
- Linguagem simples, foco visível, botões grandes, alto contraste, suporte a aumento de fonte e redução de movimento.

## Direção visual
Foram consideradas três direções: Acolhimento Sereno (0,07), Clareza Solar (0,06) e Jardim Inclusivo (0,08). A escolhida é **Jardim Inclusivo**.

- **Movimento:** design orgânico e contemporâneo, inspirado em cuidado, conexão e bem-estar.
- **Princípios:** reduzir ansiedade; destacar o que é acionável; comunicar acessibilidade com clareza; preservar calor humano sem infantilizar.
- **Cores:** verde profundo para confiança e estabilidade, coral para ações e acolhimento, creme para conforto visual, e azul-esverdeado para informação.
- **Layout:** cabeçalho compacto e hero assimétrico; busca em painel destacado; conteúdo em trilha vertical com cartões amplos.
- **Assinaturas:** marca com símbolo de pétala; chips de acessibilidade; faixa lateral de confiança e segurança.
- **Interação:** poucos cliques, confirmação imediata e microcopy orientativa; estados selecionados sempre visíveis.
- **Animação:** transições suaves de 180–240ms; respeitar `prefers-reduced-motion`.
- **Tipografia:** Lexend para títulos e textos, com escala generosa (base 16–18px) e line-height confortável.
- **Essência:** beleza acessível, perto de você, com autonomia e segurança. Personalidade: acolhedora, clara, confiável.
- **Voz:** direta, respeitosa e encorajadora. Exemplos: “Encontre um cuidado que combina com você.” e “Veja a acessibilidade antes de sair de casa.”
- **Marca:** wordmark BeautyCare com pétala coral envolvendo um ponto verde, representando cuidado que conecta pessoas.
- **Cor proprietária:** verde-jardim `#356859`.

## Estrutura
- `client/src/pages/Home.tsx`: experiência principal e estado do MVP.
- `client/src/index.css`: tokens visuais, responsividade e acessibilidade.
- `public/manus-routes.json`: manifesto de rotas.
- `drizzle/schema.ts`: base atual de autenticação, pronta para extensão.
- `server/routers.ts`: ponto de entrada para persistência futura.
