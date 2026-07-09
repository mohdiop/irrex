# Irrex Consulting — Landing Page

Site vitrine d'Irrex Consulting, implémenté depuis le design Figma « Irrex Branding ».

## Stack

- [Next.js 15](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [next-intl](https://next-intl.dev) — bilingue EN (`/en`, défaut) / FR (`/fr`)
- Police : JetBrains Mono (Google Fonts, via `next/font`)
- Gestionnaire de paquets : [bun](https://bun.sh)

## Développement

```bash
bun install
bun run dev
```

Le site est servi sur http://localhost:3000 (redirige vers `/en`).

## Build & production

```bash
bun run build
bun run start
```

## Déploiement sur Render

Créer un **Web Service** pointant sur ce repo avec :

- **Build command** : `bun install && bun run build`
- **Start command** : `bun run start`
- **Environment** : Node (ou l'image bun de Render)

Render fournit la variable `PORT` automatiquement ; `next start` la respecte.

## Structure

- `src/app/[locale]/` — layout (fonts, metadata par locale) et page
- `src/components/` — sections de la landing (Hero, Services, WhoWeAre, Projects, Clients, Contact, Footer…) + modale de contact (UI seule pour l'instant)
- `src/messages/{en,fr}.json` — tous les textes
- `src/i18n/` + `src/middleware.ts` — routing next-intl

## Design

Fichier Figma : [Irrex Branding](https://www.figma.com/design/8TZTLxE7YtKFtRYz2nRmiU/Irrex-Branding?node-id=0-1)

Tokens principaux : `irrex #b5f70f`, `ink #0d0d0f`, `fog #f4f6f8`, `steel #93a1af`, `deco #686868`, accent Nafa `#febf10`.
