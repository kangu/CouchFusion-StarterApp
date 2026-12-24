# CouchFusion site starter

Use **Create site** in CouchFusion to place this template under `apps/<name>` beside the workspace’s shared `layers/` directory. The template has no package manager preference or lockfile. It needs the workspace layers for installation and development.

Choose **Bun** or **Node.js with npm** during setup. You can override that choice for each new site. Workbench records the choice in `couchfusion.json` and sets up the matching component registry scripts. Check in your site's generated lockfile after installation.

| Runtime | Install | Develop | Build |
|---|---|---|---|
| Bun | `bun install` | `bun run --bun dev` | `bun run --bun build` |
| Node.js with npm | `npm install --install-links` | `npm run dev` | `npm run build` |

Use Node.js `^20.19.0 || >=22.12.0` with npm for the Node option. Workbench sets `install-links=true` for local layers when the site has no existing `.npmrc`. This also lets you run `npm install` directly.

The dev server listens on `127.0.0.1:6018` by default. Use `NUXT_PORT` or `PORT` to change it. Configure the local CouchDB login through the site wizard. Keep `.env` private.

## Sign in to Content Builder

Enable **Content** and **Auth** when creating the site. Give each site on the same CouchDB server a unique two-letter prefix. Choose **Create a new editor** or **Use an existing account**. If you choose **Configure later**, open the site in Workbench and select **Operations → Set up editor**.

Start the dev server and select **Open Content Builder**. At `/login`, enter the short editor username without the site prefix and the editor password. Keep the CouchDB administrator credentials separate. Editors can create, edit and publish pages. Deleting pages and changing site-wide settings require an administrator.

## Edit the homepage

With the matching Content layer, the first start creates a published **Home** page at `/` in an unused content database. Choose **Open site** in Workbench to see it. In Content Builder, open **Home**, expand **Welcome** and edit **Heading** and **Text**. The section uses **Analytics Example**. The **Show Counter** option starts on only if you enabled Analytics. You can turn it off without losing your text.

The starter leaves existing content and deleted pages alone. Customize `starterWelcome` in `nuxt.config.ts` before the first start, or set `runtimeConfig.content.starterHomepage` to `false` to start without a homepage. Later changes belong in Content Builder.

If you deselect Content in the workspace’s **Create site** wizard, `/` uses the same component directly. Edit `starterWelcome` in `nuxt.config.ts` or create your own `app/pages/index.vue` to replace it. This route needs no content database.

## Preview a production build

Production builds go to `.output/dist`. Preview your last build with `bun run --bun preview` or `npm run preview`. Development uses a separate directory. Rebuild to include your latest edits in the production preview.

## Maintaining this template

Keep the Nuxt scripts portable. The `couchfusion.componentRegistry` marker opts into runtime-specific script generation. The template uses Nuxt’s `jiti` runner so older launchers can still generate the registry. Keep the matching BaseLayers checkout up to date for automatic component updates.

The explicit Commander 14 development dependency satisfies the Nuxt CLI completion plugin on Node.js 20 and newer. It lets SVGO keep its own Commander 11 dependency. Without it, npm 9 can write a lockfile that fails on the next `npm ci`. When updating Nuxt, check a clean reinstall with `npm ci` and `bun install --frozen-lockfile` in separate generated sites.
