# Maysan 360 | ميسان 360

نسخة المطورين من مشروع سوق ميسان 360. تشمل خادم السوق ولوحة الإدارة ولوحة البائعين. واجهة المتجر المخصصة للزبائن غير مضمّنة.

This development snapshot uses the [Mercur Basic template](https://github.com/mercurjs/mercur/tree/main/templates/basic) and Medusa. It contains the marketplace API, administrator dashboard and vendor portal. It does not include a customer storefront, production database or deployed service.

## Local setup

Use Bun 1.3.11 and a local PostgreSQL database. From the repository root run

```sh
bun install
cp packages/api/.env.template packages/api/.env
```

Set DATABASE_URL to an empty development database. Generate two independent random values for JWT_SECRET and COOKIE_SECRET, for example by running `openssl rand -hex 32` twice. Keep .env private. Set SEED_SELLER_PASSWORD only for local seeding. The optional administrator setup script reads ADMIN_SETUP_EMAIL and ADMIN_SETUP_PASSWORD from the environment and requires an existing admin account.

```sh
cd packages/api
bunx medusa db:migrate
cd ../..
bun dev
```

The API runs on port 9000. The development dashboards use ports 7000 and 7001. Review environment settings and credentials before deploying. This snapshot has not been tested against a live database.

## Attribution

The upstream Mercur code is copyright 2025 Rigby. See [LICENSE](LICENSE) for MIT terms. Third-party packages retain their own licenses.

## Upstream development notes

## What's Inside

This monorepo includes the following packages and apps:

### Apps and Packages

- `packages/api` - The Medusa backend with all marketplace functionality
- `apps/admin` - Admin dashboard customizations
- `apps/vendor` - Vendor portal customizations

### Project Structure

```
├── apps/
│   ├── admin/          # Admin dashboard extensions
│   └── vendor/         # Vendor portal extensions
├── packages/
│   └── api/            # Medusa backend
│       ├── src/
│       │   ├── api/         # Custom API routes
│       │   ├── jobs/        # Background jobs
│       │   ├── links/       # Module links
│       │   ├── modules/     # Custom modules
│       │   ├── scripts/     # CLI scripts
│       │   ├── subscribers/ # Event subscribers
│       │   └── workflows/   # Business workflows
│       └── medusa-config.ts
├── blocks.json         # Mercur blocks configuration
├── package.json
└── turbo.json
```

### Utilities

This project has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [Turborepo](https://turborepo.dev/) for monorepo management
- [Prettier](https://prettier.io) for code formatting

## How It Works

The Mercur basic template is built on top of [Medusa](https://medusajs.com) and is pre-configured for marketplace functionality.

### Modules

Custom modules allow you to extend the core functionality. See the [Modules](https://docs.medusajs.com/learn/fundamentals/modules) docs for details.

### Workflows

Workflows define multi-step business processes. See the [Workflows](https://docs.medusajs.com/learn/fundamentals/workflows) docs for details.

### API Routes

Custom API routes expose HTTP endpoints. See the [API Routes](https://docs.medusajs.com/learn/fundamentals/api-routes) docs for details.

### Links

Links define relationships between modules. See the [Links](https://docs.medusajs.com/learn/fundamentals/links) docs for details.

## Adding Blocks

You can extend your project with pre-built blocks using the Mercur CLI:

```bash
bunx @mercurjs/cli add block-name
```

Configure your block sources in `blocks.json`:

```json
{
  "aliases": {
    "workflows": "packages/api/src/workflows",
    "links": "packages/api/src/links",
    "api": "packages/api/src/api",
    "modules": "packages/api/src/modules"
  },
  "registries": {}
}
```

## Build

To build all apps and packages:

```bash
bun run build
```

## AI agents

This project bundles its documentation as a dependency (`@mercurjs/docs`), so AI agents can read it offline and version-matched to your installed packages. Point your agent at:

- `node_modules/@mercurjs/docs/llms.txt` — an index of every page
- `node_modules/@mercurjs/docs/content/**/*.mdx` — the full pages

`CLAUDE.md` and `AGENTS.md` instruct agents to read these before making changes. The same docs are online at [docs.mercurjs.com](https://docs.mercurjs.com).

## Questions

If you have any issues or questions start a [GitHub discussion](https://github.com/mercurjs/mercur/discussions).
