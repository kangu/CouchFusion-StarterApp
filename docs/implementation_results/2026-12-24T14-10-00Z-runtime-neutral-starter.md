# Runtime choice for generated sites

## Initial prompt

Keep the starter independent of the package manager and apply the user's Bun or Node.js choice when creating an actual project.

## Plan followed

1. Remove the template lockfile and move the default port to Nuxt configuration.
2. Keep portable registry scripts for earlier launchers. Let Workbench specialize them in newly created sites.
3. Use the same starter to test installation, development, component updates, Content Builder and Analytics in an isolated Linux guest.

## Proposed next steps

Release the corresponding BaseLayers and Workbench revisions alongside this starter. Keep a single lockfile in each generated project.

## Implementation summary

The starter declares no runtime preference. Workbench records the selected runtime in each generated site. The selected package manager writes its own lockfile at install time. Existing sites keep their scripts.
