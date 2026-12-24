# CouchFusion site starter

Use **Create site** in CouchFusion to place this template under `apps/<name>` beside the workspace’s shared `layers/` directory. The template has no package manager preference or lockfile. It needs the workspace layers for installation and development.

Choose **Bun** or **Node.js with npm** during setup. You can override that choice for each new site. Workbench records the choice in `couchfusion.json` and sets up the matching component registry scripts. Check in your site's generated lockfile after installation.

| Runtime | Install | Develop | Build |
|---|---|---|---|
| Bun | `bun install` | `bun run --bun dev` | `bun run --bun build` |
| Node.js with npm | `npm install --install-links` | `npm run dev` | `npm run build` |

Use Node.js `^20.19.0 || >=22.12.0` with npm for the Node option. Workbench sets `install-links=true` for local layers when the site has no existing `.npmrc`. This also lets you run `npm install` directly.

The dev server listens on `127.0.0.1:6018` by default. Use `NUXT_PORT` or `PORT` to change it. Configure the local CouchDB login through the site wizard. Keep `.env` private.

Production builds go to `.output/dist`. Preview your last build with `bun run --bun preview` or `npm run preview`. Development uses a separate directory. Rebuild to include your latest edits in the production preview.

## Maintaining this template

Keep the Nuxt scripts portable. The `couchfusion.componentRegistry` marker opts into runtime-specific script generation. The template uses Nuxt’s `jiti` runner so older launchers can still generate the registry. Keep the matching BaseLayers checkout up to date for automatic component updates.

The explicit Commander 14 development dependency satisfies the Nuxt CLI completion plugin on Node.js 20 and newer. It lets SVGO keep its own Commander 11 dependency. Without it, npm 9 can write a lockfile that fails on the next `npm ci`. When updating Nuxt, check a clean reinstall with `npm ci` and `bun install --frozen-lockfile` in separate generated sites.
