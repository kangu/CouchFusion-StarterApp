# Runtime choice for generated sites

## Initial prompt

Keep the starter independent of the package manager and apply the user's Bun or Node.js choice when creating an actual project.

## Plan followed

1. Remove the template lockfile and move the default port to Nuxt configuration.
2. Keep portable registry scripts for earlier launchers. Let Workbench specialize them in newly created sites.
3. Use the same starter to test installation, development, component updates, Content Builder and Analytics in an isolated Linux guest.
4. Reinstall from each generated lockfile. Check the Debian npm 9 resolver alongside a recent npm release.
5. Build each site, run development and then preview the same build. Check the production entry point and manifest for changes.

## Proposed next steps

Release the corresponding BaseLayers and Workbench revisions alongside this starter. Keep a single lockfile in each generated project.

## Implementation summary

The starter declares no runtime preference. Workbench records the selected runtime in each generated site. The selected package manager writes its own lockfile at install time. Existing sites keep their scripts.

On Debian, npm 9 initially hoisted SVGO’s Commander 11 to the root. The optional peer of the Nuxt CLI completion plugin requires Commander 13 or later. Adding Commander 14 as a development dependency keeps the plugin compatible with Node.js 20 and gives SVGO a separate version. Both package managers can use the same dependency declaration.

The original Nitro output path applied to development too. Starting either dev server erased the production manifest and replaced the server entry point. The production-only configuration preserves `.output/dist` for deployment. On both runtimes the checksums stayed the same through development and a subsequent preview served the login page.
