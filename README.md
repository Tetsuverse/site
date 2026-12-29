# TETSUVERSE — Interactive Game Publisher Portal

[![CI Quality Gate](https://github.com)](https://github.com)
[![Live Demo](https://shields.io)](https://vercel.app)

Portal web oficial e hub de identidade única da publisher **Tetsuverse** (*Tetsu* / 鉄 = ferro, metal forjado). Desenvolvido com foco em navegação instantânea, estética sci-fi/industrial de alto contraste e arquitetura escalável para conectar jogadores aos universos forjados sob a filosofia **Engine First**.

**[Acessar Portal Ao Vivo](https://vercel.app)**

---

## Ecossistema & Integração com Motores C#

O portal atua como a camada de entrada, identidade e catálogo para os títulos desenvolvidos com os núcleos proprietários da publisher:

*   **Bestial (TCG Tático):** Card game competitivo em C# puro desacoplado de `MonoBehaviour`, combinando geometria de xadrez, Trono do Rei com 7 Campeões, Cofre de 10 Moedas e compatibilidade com **Rollback Netcode (P2P Síncrono)**.
*   **Tetsuverse.Gacha (`core-gacha-whitelabel`):** Runtime *white-label* em C# responsável por inventário empilhável, carteira multi-moeda e sistema de drops ponderados dedicado exclusivamente a itens cosméticos (zero *pay-to-win*).
*   **Tetsu ID (Single Sign-On):** Identidade unificada que permite ao jogador gerenciar seu perfil (`#TV-XXXXX`), avatar customizado e vincular contas criadas dentro dos jogos ou plataformas externas.

---

## Destaques de Arquitetura & Engenharia

*   **Navegação Fluida & Motion Design:** Transições sem recarregamento (*zero-flicker*) entre categorias e abas usando `AnimatePresence` e indicadores magnéticos (`layoutId`) com **Motion**.
*   **Temas Dinâmicos por Título:** Cada jogo publicado injeta sua própria paleta de destaque (`theme_color`) dinamicamente no Hero Carousel e nos cards de catálogo, direcionando para o portal dedicado de cada título em nova aba.
*   **Autenticação, Storage & Triggers PostgreSQL:** Fluxo completo via **Supabase** com geração automática de `Tetsu ID` via Trigger no banco, Row Level Security (RLS) restritivo por usuário e upload de avatar com recorte interativo em HTML5 Canvas (`react-easy-crop`).
*   **Carregamento Progressivo:** Uso de React `Suspense` e *Skeletons* metálicos dedicados para evitar bloqueios de renderização.
*   **Quality Gate Bloqueante (CI/CD):** Esteira no **GitHub Actions** exigindo aprovação em **ESLint**, **TypeScript (`tsc`)**, **Testes Unitários (Vitest)**, **Build de Produção** e **Testes E2E (Playwright)** antes de qualquer merge na `main`.

---

## Stack Tecnológica

*   **Framework:** Next.js 16 (App Router, Turbopack, Server & Client Components)
*   **Linguagem:** TypeScript (Strict Mode)
*   **Estilização & Animação:** Tailwind CSS v4, Motion, Lucide Icons
*   **Backend, Auth & Storage:** Supabase (PostgreSQL, Row Level Security, Triggers & Buckets)
*   **Testes & Documentação:** Vitest, React Testing Library, Playwright, Storybook

---

## Como Rodar Localmente

1. **Clone o repositório e instale as dependências:**
   ```bash
   git clone https://github.com
   cd site
   npm install
   ```

2. **Configure as variáveis de ambiente:**
   Copie o arquivo `.env.example` para `.env.local` e preencha com as credenciais do seu projeto Supabase:
   ```bash
   cp .env.example .env.local
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000`.

### Scripts Disponíveis
*   `npm run dev` — Inicia o ambiente de desenvolvimento.
*   `npm run test` — Executa a suíte de testes unitários e de componentes (Vitest).
*   `npm run test:e2e` — Executa os testes end-to-end no navegador (Playwright).
*   `npm run typecheck` — Valida a tipagem TypeScript em todo o projeto.
*   `npm run storybook` — Inicia a documentação interativa dos componentes UI.
