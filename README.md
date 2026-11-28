# Durak Mono

Monorepo for **Durachok** – an online multiplayer version of the Russian card game *Durak*, built as a Telegram Mini App. It contains the React client, a WebSocket/REST lobby server and the shared game engine and protocol packages.

> Status: work in progress (active refactoring). No public demo/deploy URL.

## Features

- Durak game rules implemented in a standalone engine (shared by client and server)
- Offline mode (play locally) and online mode over WebSockets
- Lobby system: create and list lobbies, join games
- Drag-and-drop card interaction, SVG card deck
- Telegram Mini App integration (init data, theme) with TON Connect wiring

## Tech stack

TypeScript, React 18, Vite, React Router, SCSS/CSS modules, `@telegram-apps/sdk`, TON Connect, Node.js, Express, `ws`, PostgreSQL (`pg`), Vitest, Yarn workspaces, ESLint.

## Structure

- `apps/web3` – Telegram Mini App client (React + Vite)
- `apps/web3-server` – lobby REST API + WebSocket game server (Express, ws, PostgreSQL migrations)
- `packages/engine` – `durak-engine`: game rules/state shared by client and server
- `packages/transport` – `durak-transport`: shared API types and transport layer

## Running locally

Requirements: Node >= 18.17, Yarn 1.

```bash
yarn install
yarn build                      # builds engine/transport packages (and apps)

# server
cp apps/web3-server/sample.env apps/web3-server/.env   # fill in DB credentials
yarn workspace @durachok/web3-server migrate           # apply PostgreSQL migrations
yarn dev:web3-server

# client
yarn dev:web3
```

Lint: `yarn lint`.
