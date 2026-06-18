export type StackType = "frontend" | "backend" | "fullstack" | "monorepo"
export type PackageManager = "npm" | "yarn" | "pnpm" | "bun"
export type LibCategory =
  | "ui"
  | "forms"
  | "validation"
  | "state"
  | "orm"
  | "auth"
  | "api"

export interface Library {
  id: string
  name: string
  description: string
  features: string[]
  category: LibCategory
  stacks: StackType[]
  packages: string[]
  installOverride?: string
  postInstall?: string[]
  aiContext: string
  docsUrl: string
}

function pmInstall(pm: PackageManager, pkgs: string): string {
  const cmds: Record<PackageManager, string> = {
    npm: `npm install ${pkgs}`,
    yarn: `yarn add ${pkgs}`,
    pnpm: `pnpm add ${pkgs}`,
    bun: `bun add ${pkgs}`,
  }
  return cmds[pm]
}

export const libraries: Library[] = [
  {
    id: "shadcn",
    name: "shadcn/ui",
    description:
      "Coleção de componentes reutilizáveis construída sobre Radix UI e estilizada com Tailwind CSS. Os componentes são copiados diretamente para o projeto, sem lock-in de dependência.",
    features: [
      "50+ componentes acessíveis e altamente customizáveis",
      "Componentes copiados para o projeto — sem lock-in",
      "Tema via CSS variables com dark mode nativo",
      "Integração direta com Tailwind CSS 4",
      "CLI para adicionar componentes individualmente",
    ],
    category: "ui",
    stacks: ["frontend", "fullstack"],
    packages: [],
    installOverride: "npx shadcn@latest init",
    aiContext:
      "Components live in /components/ui. Import like: import { Button } from \"@/components/ui/button\". Add components with: npx shadcn@latest add [component-name].",
    docsUrl: "https://ui.shadcn.com/docs",
  },
  {
    id: "lucide",
    name: "Lucide React",
    description:
      "Biblioteca de ícones SVG modernos, consistentes e tree-shakeable com mais de 1000 ícones prontos para uso.",
    features: [
      "1000+ ícones SVG modernos e consistentes",
      "Tree-shaking nativo — importa apenas o necessário",
      "Customização de cor, tamanho e espessura via props",
      "Atualizado frequentemente com novos ícones",
      "Totalmente compatível com TypeScript",
    ],
    category: "ui",
    stacks: ["frontend", "fullstack"],
    packages: ["lucide-react"],
    aiContext:
      "Import icons directly: import { Search, User } from \"lucide-react\". Each icon accepts size, color, and strokeWidth props.",
    docsUrl: "https://lucide.dev/guide/packages/lucide-react",
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    description:
      "Biblioteca de animação declarativa para React com suporte a gestos, layout animations e transições de entrada/saída fluidas.",
    features: [
      "Animações declarativas com API intuitiva",
      "Layout animations automáticas entre estados de UI",
      "Gestos: drag, hover, tap e pan",
      "AnimatePresence para animações de entrada/saída",
      "Suporte a reduced-motion para acessibilidade",
    ],
    category: "ui",
    stacks: ["frontend", "fullstack"],
    packages: ["framer-motion"],
    aiContext:
      "Use <motion.div> instead of <div> for animated elements. Use AnimatePresence for enter/exit animations. Use variants for complex multi-step animations.",
    docsUrl: "https://motion.dev/docs",
  },
  {
    id: "react-hook-form",
    name: "React Hook Form",
    description:
      "Gerenciamento de formulários de alta performance com mínimo de re-renders e integração nativa com validadores como Zod.",
    features: [
      "Performance otimizada com mínimo de re-renders",
      "Integração direta com Zod via @hookform/resolvers",
      "API baseada em hooks, sem componentes wrapper",
      "Suporte a formulários complexos e campos aninhados",
      "Validação nativa, customizada e assíncrona",
    ],
    category: "forms",
    stacks: ["frontend", "fullstack"],
    packages: ["react-hook-form", "@hookform/resolvers"],
    aiContext:
      "Pattern: const form = useForm({ resolver: zodResolver(schema) }). Use register, handleSubmit, and formState.errors. Use Controller for controlled components.",
    docsUrl: "https://react-hook-form.com/docs",
  },
  {
    id: "zod",
    name: "Zod",
    description:
      "Biblioteca TypeScript-first de validação e parsing de schemas com inferência automática de tipos a partir da definição.",
    features: [
      "Inferência automática de tipos TypeScript",
      "Schemas compostos e reutilizáveis com .merge() e .extend()",
      "Transformação e sanitização de dados",
      "Mensagens de erro totalmente customizáveis",
      "Integração nativa com tRPC, React Hook Form e Next.js",
    ],
    category: "validation",
    stacks: ["frontend", "backend", "fullstack"],
    packages: ["zod"],
    aiContext:
      "Define schemas with z.object(), z.string(), z.number(), etc. Use z.infer<typeof schema> to extract TypeScript types. Always validate at system boundaries (API inputs, form submissions).",
    docsUrl: "https://zod.dev",
  },
  {
    id: "tanstack-query",
    name: "TanStack Query",
    description:
      "Gerenciamento de estado assíncrono com cache automático, sincronização em background e invalidação inteligente de dados do servidor.",
    features: [
      "Cache automático com invalidação e revalidação inteligente",
      "Refetch em background e ao focar na janela",
      "Estados de loading, error e success totalmente gerenciados",
      "Paginação e infinite scroll com suporte nativo",
      "DevTools para visualizar e inspecionar o cache em tempo real",
    ],
    category: "state",
    stacks: ["frontend", "fullstack"],
    packages: ["@tanstack/react-query", "@tanstack/react-query-devtools"],
    aiContext:
      "Wrap app with QueryClientProvider. Use useQuery for data fetching, useMutation for mutations. Invalidate queries after mutations with queryClient.invalidateQueries({ queryKey: [...] }).",
    docsUrl: "https://tanstack.com/query/latest",
  },
  {
    id: "zustand",
    name: "Zustand",
    description:
      "Gerenciamento de estado global minimalista para React, sem boilerplate e sem Context Provider obrigatório.",
    features: [
      "API baseada em hooks, sem Redux boilerplate",
      "Sem Context Provider necessário",
      "Middlewares prontos: persist, devtools, immer",
      "Seletores eficientes para evitar re-renders desnecessários",
      "Funciona fora de componentes React (em callbacks, utils, etc.)",
    ],
    category: "state",
    stacks: ["frontend", "fullstack"],
    packages: ["zustand"],
    aiContext:
      "Create stores with create(set => ({ ... })). Access state via custom hooks: const count = useStore(state => state.count). Use persist middleware for localStorage persistence.",
    docsUrl: "https://zustand.docs.pmnd.rs",
  },
  {
    id: "prisma",
    name: "Prisma",
    description:
      "ORM moderno com tipagem completa gerada a partir do schema, migrations automáticas e Prisma Studio para visualização e edição dos dados.",
    features: [
      "Schema declarativo em arquivo .prisma com DSL legível",
      "Migrations automáticas com histórico versionado",
      "Prisma Studio — GUI visual para o banco de dados",
      "Suporte a PostgreSQL, MySQL, SQLite e MongoDB",
      "Type-safety end-to-end gerada automaticamente do schema",
    ],
    category: "orm",
    stacks: ["backend", "fullstack"],
    packages: ["prisma", "@prisma/client"],
    postInstall: ["npx prisma init"],
    aiContext:
      "Schema at prisma/schema.prisma. Singleton client at lib/prisma.ts: const prisma = new PrismaClient(). Run migrations: npx prisma migrate dev. Regenerate types: npx prisma generate. View data: npx prisma studio.",
    docsUrl: "https://www.prisma.io/docs",
  },
  {
    id: "drizzle",
    name: "Drizzle ORM",
    description:
      "ORM leve e tipo-seguro com schema em TypeScript puro, zero overhead de runtime e migrations gerenciadas pelo Drizzle Kit.",
    features: [
      "Schema definido em TypeScript puro — sem DSL separado",
      "Zero overhead em runtime — SQL direto ao banco",
      "Drizzle Kit para migrations e introspection do banco",
      "Query builder SQL-like com type-safety total",
      "Suporte a PostgreSQL, MySQL, SQLite, Turso e outros",
    ],
    category: "orm",
    stacks: ["backend", "fullstack"],
    packages: ["drizzle-orm", "drizzle-kit"],
    aiContext:
      "Schema defined in TypeScript at db/schema.ts. Create db client with drizzle(connection). Run migrations: npx drizzle-kit migrate. Config at drizzle.config.ts.",
    docsUrl: "https://orm.drizzle.team/docs/overview",
  },
  {
    id: "better-auth",
    name: "Better Auth",
    description:
      "Solução de autenticação moderna, modular e type-safe para TypeScript com suporte nativo a Next.js, Prisma e Drizzle.",
    features: [
      "OAuth com Google, GitHub, Discord e outros provedores",
      "Email/senha e magic links prontos para uso",
      "Autenticação em 2 fatores (2FA/TOTP)",
      "Gestão de sessões com refresh tokens automáticos",
      "Sistema de plugins extensível para features adicionais",
    ],
    category: "auth",
    stacks: ["backend", "fullstack"],
    packages: ["better-auth"],
    aiContext:
      "Server config at lib/auth.ts with betterAuth(). Client config at lib/auth-client.ts with createAuthClient(). Mount API at app/api/auth/[...all]/route.ts. Client hooks: useSession, signIn, signOut from better-auth/react.",
    docsUrl: "https://www.better-auth.com/docs/introduction",
  },
  {
    id: "nextauth",
    name: "Auth.js (NextAuth v5)",
    description:
      "Biblioteca de autenticação consolidada para Next.js com mais de 50 provedores OAuth, sessões flexíveis e suporte a Edge Runtime.",
    features: [
      "50+ provedores OAuth prontos (Google, GitHub, Discord…)",
      "JWT e sessões baseadas em banco de dados via adapters",
      "Middleware de proteção de rotas integrado",
      "Adapters para Prisma, Drizzle, TypeORM e outros",
      "Compatível com Edge Runtime e App Router",
    ],
    category: "auth",
    stacks: ["backend", "fullstack"],
    packages: ["next-auth@beta"],
    aiContext:
      "Config at auth.ts (root). Use auth() in Server Components to get session. Wrap client tree with SessionProvider. Protect routes in middleware.ts. API route at app/api/auth/[...nextauth]/route.ts.",
    docsUrl: "https://authjs.dev/getting-started",
  },
  {
    id: "trpc",
    name: "tRPC",
    description:
      "Framework para APIs TypeScript de ponta a ponta com type-safety automático entre cliente e servidor, sem geração de código ou schemas separados.",
    features: [
      "Type-safety end-to-end sem geração de código",
      "Integração nativa com TanStack Query no cliente",
      "Validação de procedures com Zod",
      "Suporte a queries, mutations e subscriptions (WebSocket)",
      "Sem schema GraphQL ou REST — apenas TypeScript",
    ],
    category: "api",
    stacks: ["backend", "fullstack"],
    packages: [
      "@trpc/server",
      "@trpc/client",
      "@trpc/react-query",
      "@trpc/next",
    ],
    aiContext:
      "Router defined in server/api/trpc.ts and server/api/root.ts. Use publicProcedure.input(zodSchema).query() and .mutation(). Client: trpc.routerName.procedureName.useQuery(). Mount at app/api/trpc/[trpc]/route.ts.",
    docsUrl: "https://trpc.io/docs",
  },
  {
    id: "hono",
    name: "Hono",
    description:
      "Framework web ultra-rápido e leve para criar APIs REST, compatível com Node.js, Bun, Deno, Cloudflare Workers e Edge Runtime.",
    features: [
      "Roteamento expressivo com middleware chainable",
      "Compatível com Node, Bun, Deno e Cloudflare Edge",
      "RPC client type-safe integrado — similar ao tRPC",
      "Validação de requests com Zod e outros validators",
      "Overhead mínimo — uma das APIs mais rápidas disponíveis",
    ],
    category: "api",
    stacks: ["backend", "fullstack"],
    packages: ["hono", "@hono/node-server"],
    aiContext:
      "Create app with new Hono(). Use app.get(), app.post(), app.use() for middleware. Mount in Next.js via route handler: export { handler as GET, handler as POST }.",
    docsUrl: "https://hono.dev/docs",
  },
  {
    id: "express",
    name: "Express",
    description:
      "Framework minimalista e flexível para Node.js — o mais popular do ecossistema com ecossistema maduro e vasto suporte de middleware.",
    features: [
      "API simples e flexível para roteamento e middleware",
      "Ecossistema maduro com milhares de plugins",
      "Suporte a TypeScript via @types/express",
      "Compatível com todos os ORMs e bibliotecas Node.js",
      "Fácil integração com ferramentas e infraestrutura existentes",
    ],
    category: "api",
    stacks: ["backend", "fullstack"],
    packages: ["express", "@types/express"],
    aiContext:
      "Create app with express(). Use app.get/post('/path', handler). Apply middleware with app.use(). Start with app.listen(3000). Use Router() to split routes into separate files at routes/.",
    docsUrl: "https://expressjs.com/en/4x/api.html",
  },
  {
    id: "fastify",
    name: "Fastify",
    description:
      "Framework web de alta performance para Node.js e Bun com serialização JSON otimizada, schema-based validation e sistema de plugins robusto.",
    features: [
      "Uma das APIs HTTP mais rápidas disponíveis para Node e Bun",
      "Validação e serialização via JSON Schema — 2× mais rápido que Express",
      "Sistema de plugins poderoso com encapsulamento de contexto",
      "Suporte nativo a TypeScript com type providers",
      "Hooks de ciclo de vida granulares (onRequest, preHandler, onSend…)",
    ],
    category: "api",
    stacks: ["backend", "fullstack"],
    packages: ["fastify", "@fastify/type-provider-typebox", "@sinclair/typebox"],
    aiContext:
      "Create server with Fastify({ logger: true }). Register routes with fastify.get/post('/path', { schema }, handler). Use fastify.register() for plugins and route prefixes. Start with fastify.listen({ port: 3000, host: '0.0.0.0' }).",
    docsUrl: "https://fastify.dev/docs/latest/",
  },
  {
    id: "elysia",
    name: "ElysiaJS",
    description:
      "Framework Bun-first ultra-rápido com type-safety end-to-end automática e Eden Treaty para um cliente type-safe sem geração de código.",
    features: [
      "Performance máxima no runtime Bun — benchmarks líderes",
      "Type-safety end-to-end automática sem geração de código",
      "Eden Treaty — cliente RPC type-safe nativo",
      "Validação integrada com TypeBox (zero overhead)",
      "Plugin system composable com contexto e lifecycle hooks",
    ],
    category: "api",
    stacks: ["backend", "fullstack"],
    packages: ["elysia"],
    aiContext:
      "Create app with new Elysia(). Use .get(), .post(), .use() for middleware. Define schemas inline: .post('/path', handler, { body: t.Object({...}) }). Eden Treaty for type-safe client: import { treaty } from '@elysiajs/eden'.",
    docsUrl: "https://elysiajs.com/introduction",
  },
]

export function getLibrariesForStack(stack: StackType): Library[] {
  if (stack === "monorepo") return libraries
  return libraries.filter((lib) => lib.stacks.includes(stack))
}

export function getMonorepoTarget(lib: Library): "web" | "api" {
  const isBackendOnly =
    lib.stacks.includes("backend") && !lib.stacks.includes("frontend")
  return isBackendOnly ? "api" : "web"
}

export function generateCommands(
  selected: Library[],
  pm: PackageManager,
  stack: StackType = "fullstack"
): string[] {
  if (stack === "monorepo") return generateMonorepoCommands(selected, pm)

  const commands: string[] = []
  const regularPackages: string[] = []

  for (const lib of selected) {
    if (!lib.installOverride) {
      regularPackages.push(...lib.packages)
    }
  }

  if (regularPackages.length > 0) {
    commands.push(pmInstall(pm, regularPackages.join(" ")))
  }

  for (const lib of selected) {
    if (lib.installOverride) {
      commands.push(lib.installOverride)
    }
  }

  for (const lib of selected) {
    if (lib.postInstall) {
      commands.push(...lib.postInstall)
    }
  }

  return commands
}

function generateMonorepoCommands(
  selected: Library[],
  pm: PackageManager
): string[] {
  const commands: string[] = []
  const webLibs = selected.filter((l) => getMonorepoTarget(l) === "web")
  const apiLibs = selected.filter((l) => getMonorepoTarget(l) === "api")

  const webPackages = webLibs
    .filter((l) => !l.installOverride)
    .flatMap((l) => l.packages)
  const apiPackages = apiLibs
    .filter((l) => !l.installOverride)
    .flatMap((l) => l.packages)

  if (webPackages.length > 0)
    commands.push(`cd apps/web && ${pmInstall(pm, webPackages.join(" "))}`)
  if (apiPackages.length > 0)
    commands.push(`cd apps/api && ${pmInstall(pm, apiPackages.join(" "))}`)

  for (const lib of webLibs) {
    if (lib.installOverride)
      commands.push(`cd apps/web && ${lib.installOverride}`)
  }

  for (const lib of webLibs) {
    if (lib.postInstall)
      commands.push(...lib.postInstall.map((cmd) => `cd apps/web && ${cmd}`))
  }
  for (const lib of apiLibs) {
    if (lib.postInstall)
      commands.push(...lib.postInstall.map((cmd) => `cd apps/api && ${cmd}`))
  }

  return commands
}

export function generateAIPrompt(
  stack: StackType,
  selected: Library[],
  pm: PackageManager
): string {
  if (stack === "monorepo") return generateMonorepoPrompt(selected, pm)

  const stackLabels: Record<Exclude<StackType, "monorepo">, string> = {
    frontend: "Frontend (Next.js + React)",
    backend: "Backend (Next.js API Routes)",
    fullstack: "Full-Stack (Next.js App Router)",
  }

  const libList =
    selected.length > 0
      ? selected.map((lib) => `- **${lib.name}**: ${lib.aiContext}`).join("\n")
      : "_(Nenhuma biblioteca adicional selecionada)_"

  const hasDb = selected.some((l) => l.category === "orm")
  const hasAuth = selected.some((l) => l.category === "auth")
  const hasApi = selected.some((l) => l.category === "api")

  return `You are an expert developer helping me build a ${stackLabels[stack]} application.

## Project Setup

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Package Manager**: ${pm}

## Installed Libraries

${libList}

## Key Conventions

- Use the **App Router** (\`app/\` directory) — not the Pages Router
- **Server Components** are the default — add \`"use client"\` only for interactivity, hooks, or browser APIs
- \`params\` and \`searchParams\` in pages/layouts are **Promises** — always \`await\` them
- Co-locate related files near where they are used
- Use TypeScript strictly — avoid \`any\` types
- Prefer named exports for components and utilities

## Patterns to Follow

- Fetch data directly in Server Components using \`async/await\`
- API endpoints as Route Handlers at \`app/api/[route]/route.ts\`
- Environment variables in \`.env.local\` — never commit secrets to the repo${
    hasDb
      ? "\n- Database client as a singleton (lib/prisma.ts or lib/db.ts) to avoid connection pool exhaustion"
      : ""
  }${
    hasAuth
      ? "\n- Protect routes using \`middleware.ts\` at the project root with matcher config"
      : ""
  }${
    hasApi
      ? "\n- Validate all API inputs at the boundary using Zod schemas before processing"
      : ""
  }

When writing code: provide full TypeScript types, follow best practices for each library, and explain any non-obvious decisions.`
}

function generateMonorepoPrompt(selected: Library[], pm: PackageManager): string {
  const webLibs = selected.filter((l) => getMonorepoTarget(l) === "web")
  const apiLibs = selected.filter((l) => getMonorepoTarget(l) === "api")

  const webLibList =
    webLibs.length > 0
      ? webLibs.map((l) => `- **${l.name}**: ${l.aiContext}`).join("\n")
      : "_(Nenhuma biblioteca adicional selecionada)_"

  const apiLibList =
    apiLibs.length > 0
      ? apiLibs.map((l) => `- **${l.name}**: ${l.aiContext}`).join("\n")
      : "_(Nenhuma biblioteca adicional selecionada)_"

  const hasDb = apiLibs.some((l) => l.category === "orm")
  const hasAuth = apiLibs.some((l) => l.category === "auth")

  return `You are an expert developer helping me build a Monorepo application with separate frontend and backend apps.

## Project Structure

\`\`\`
my-monorepo/
  apps/
    web/        ← Next.js 16 App Router (frontend)
    api/        ← Node.js backend server
  packages/
    shared/     ← shared types, Zod schemas, and utilities
  package.json  ← workspace root: { "workspaces": ["apps/*", "packages/*"] }
\`\`\`

## apps/web — Frontend

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Package Manager**: ${pm}

### Installed Libraries (apps/web)

${webLibList}

## apps/api — Backend

- **Runtime**: Node.js
- **Language**: TypeScript
- **Package Manager**: ${pm}

### Installed Libraries (apps/api)

${apiLibList}

## Key Conventions

- Use the **App Router** (\`app/\` directory) in \`apps/web\` — not the Pages Router
- **Server Components** are the default — add \`"use client"\` only for interactivity, hooks, or browser APIs
- Share Zod schemas and TypeScript types in \`packages/shared\` — import as \`@workspace/shared\`
- Use TypeScript strictly — avoid \`any\` types
- Prefer named exports for components and utilities
- Co-locate related files near where they are used${
    hasDb
      ? "\n- Database client as a singleton in apps/api/lib/db.ts to avoid connection pool exhaustion"
      : ""
  }${
    hasAuth
      ? "\n- Auth middleware lives in apps/api — apps/web validates sessions via API calls or shared tokens"
      : ""
  }

## Patterns to Follow

- Fetch data in \`apps/web\` by calling \`apps/api\` endpoints — avoid duplicating business logic
- Environment variables in each app's \`.env.local\` — never commit secrets to the repo
- Validate all API inputs at the boundary in \`apps/api\` using Zod schemas from \`packages/shared\`

When writing code: provide full TypeScript types, follow best practices for each library, and explain any non-obvious decisions.`
}
