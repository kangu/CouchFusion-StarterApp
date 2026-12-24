# An editable homepage on the first visit

## Initial prompt

Provide a heading and some text on the starter’s root route, ready for editing in Content Builder. Reuse the Analytics example and let the user open the site from Workbench.

## Plan followed

1. Follow the Content layer’s existing page lookup and Builder save path.
2. Let the starter supply page content only for an unused content database.
3. Use editable component fields for the heading, paragraph and optional counter.
4. Verify the first request, Builder edits, restarts and analytics in a disposable Linux guest.
5. Test the separate Create site wizard with Content turned off.

## Proposed next steps

Distribute the matching StarterApp, BaseLayers and Workbench revisions together. Use a fresh database prefix to repeat the first-run test.

## Implementation summary

The starter supplies a published Home page at `/` through `runtimeConfig.content.starterHomepage`. The Content layer creates it with the same save operation as Builder. It waits for the page before serving the first request and skips databases with existing content or deletions.

The Welcome section uses Analytics Example. Its Heading and multiline Text fields are editable. Show Counter starts on only when the Analytics layer is present. Existing uses of Analytics Example retain the counter and start without the welcome text.

Sites without Content replace the starter’s content route with the welcome component at `/`. A custom index takes precedence. Edit `starterWelcome` in `nuxt.config.ts` for these sites.

The test guest ran Bun and Node.js sites, saved changes through Builder, verified that a restart retained the edits, checked a site without Analytics, and received a public test click in Realtime. Production startup checks returned 200 for `/` and 404 for an unknown path.
