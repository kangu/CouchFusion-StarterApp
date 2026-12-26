# Public website and private admin builds

## Initial prompt

I want to introduce inside the starter app and initialization wizard the concept of public and admin builds which we've been using recently to isolate authenticated endpoints from the public url to decrease the potential attack surface.

## Plan followed

1. Inspect the active Nuxt layers, production folders and deployment conventions.
2. Select visitor pages and server handlers after registration, keep private operations in admin, and preserve local development.
3. Give both targets separate output, launch checks, documentation and wizard support.
4. Build generated sites with npm and Bun. Check the compiled results against an isolated CouchDB, including temporary routes outside the usual editor prefixes.

## Proposed next steps

Deploy the complete public and admin directories behind their respective origins. Verify the private ingress and the database privileges granted to each service in that environment. Keep the starter policy and the launcher's compatibility copy aligned when updating the layers.

## Implementation summary

The starter provides build and preview commands for public and admin. The default commands select public. The visitor policy checks files, routes and methods, preserves published content and analytics, removes editing code and excludes new routes by default. The admin server retains the selected layers and binds to loopback. Development keeps the original application. Both server artifacts validate their route inventories at startup.

Generated test sites used Nuxt 4.1.2, Nitro 2.14.0, Vite 7.3.8, Vue 3.5.22 and h3 1.15.11. Local checks covered draft and restricted content, translated pages, editor sign-in, Builder, analytics, fonts, the store, public ImageKit settings, incorrect inventories and temporary page, alias, child, handler and plugin fixtures. External ingress, real payment processing and production data were outside these checks.
