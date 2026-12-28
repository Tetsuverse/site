# TETSUVERSE — Interactive Game Publisher Portal

![CI Quality Gate](https://github.com)

Portal web oficial e hub de identidade única da publisher **Tetsuverse** (*Tetsu* / 鉄 = ferro, metal forjado). Desenvolvido com foco em navegação instantânea, estética sci-fi/industrial de alto contraste e arquitetura escalável pronta para expansão multiplataforma (Web & Mobile).

---

## Destaques de Arquitetura & Engenharia

*   **Navegação Fluida & Motion Design:** Transições sem recarregamento (*zero-flicker*) entre categorias e abas usando `AnimatePresence` e indicadores magnéticos (`layoutId`) com **Motion**.
*   **Temas Dinâmicos por Título:** Cada jogo publicado possui sua própria paleta de destaque (`theme_color`) injetada dinamicamente no Hero Carousel e nos cards de catálogo, abrindo o portal dedicado de cada título em nova aba.
*   **Single Sign-On & Vínculo de Contas (`Tetsu ID`):** Autenticação unificada via **Supabase Auth** com geração automática de ID público (`#TV-XXXXX`) via Trigger PostgreSQL e vínculo de contas externas/in-game (`linked_accounts`).
*   **Carregamento Progressivo:** Uso de React `Suspense` e *Skeletons* metálicos dedicados para evitar bloqueios de renderização.
*   **Quality Gate Bloqueante (CI/CD):** Esteira no **GitHub Actions** exigindo aprovação em **ESLint**, **TypeScript (`tsc`)**, **Testes Unitários (Vitest)**, **Build de Produção** e **Testes E2E (Playwright)** antes de qualquer merge na `main`.

---

## Stack Tecnológica

*   **Framework:** Next.js 16 (App Router, Turbopack, Server & Client Components)
*   **Linguagem:** TypeScript (Strict Mode)
*   **Estilização & Animação:** Tailwind CSS v4, Motion, Lucide Icons
*   **Backend & Banco de Dados:** Supabase (PostgreSQL, Row Level Security, Auth & Triggers)
*   **Testes & Documentação:** Vitest, React Testing Library, Playwright, Storybook

---

## Como Rodar Localmente

1. **Clone o repositório e instale as dependências:**
   ```bash
   git clone https://github.com
   cd SEU-REPO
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
