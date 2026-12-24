import { basename } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

// CouchFusion rewrites this list when it scaffolds a site.
const layers = {
    extends: [
        '../../layers/auth',
        '../../layers/orders',
        '../../layers/database',
        '../../layers/content',
        '../../layers/analytics',
        '../../layers/imagekit'
    ],
}
const hasAuth = layers.extends.includes('../../layers/auth')
const dashboard = hasAuth && layers.extends.includes('../../layers/analytics')
const needsAdmin = dashboard || (hasAuth && layers.extends.includes('../../layers/content'))
if (needsAdmin && !layers.extends.includes('../../layers/admin_workspace')) {
    layers.extends.push('../../layers/admin_workspace')
}

export default defineNuxtConfig({
    compatibilityDate: '2025-10-25',
    devServer: { port: Number(process.env.NUXT_PORT || process.env.PORT || 6018) },
    css: [
        '~/assets/css/fonts.css',
        '~/assets/css/main.css',
    ],
    modules: ["@pinia/nuxt"],
    runtimeConfig: {
        dbLoginPrefix: 'ns-',
        imagekit: {
            publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
            privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
            urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
        },
        public: {
            siteUrl: process.env.PUBLIC_SITE_URL,
            appSlug: basename(fileURLToPath(new URL('.', import.meta.url))),
            analytics: {
                admin: { enabled: dashboard }
            },
            // Configure auth layer login path (optional - defaults to /login)
            authLoginPath: '/login',
            imagekit: {
                publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
                urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
            }
        }
    },
    ...layers,
    app: {
        pageTransition: {
            name: 'page',
            mode: 'out-in'
        },
        head: {
            link: [
                {
                    rel: 'icon',
                    type: 'image/svg+xml',
                    href: '/favicon.svg',
                }
                /*{
                    rel: 'preload',
                    as: 'font',
                    type: 'font/woff2',
                    href: '/fonts/montserrat/Montserrat-Regular.woff2',
                    crossorigin: 'anonymous'
                },
                {
                    rel: 'preload',
                    as: 'font',
                    type: 'font/woff2',
                    href: '/fonts/montserrat/Montserrat-Bold.woff2',
                    crossorigin: 'anonymous'
                },
                {
                    rel: 'preload',
                    as: 'font',
                    type: 'font/woff2',
                    href: '/fonts/montserrat/Montserrat-Italic.woff2',
                    crossorigin: 'anonymous'
                },
                {
                    rel: 'preload',
                    as: 'font',
                    type: 'font/woff2',
                    href: '/fonts/montserrat/Montserrat-SemiBold.woff2',
                    crossorigin: 'anonymous'
                }*/
            ]
        }
    },
    vite: {
        plugins: [tailwindcss()],
        server: {
            fs: {
                allow: ['..']
            },
            watch: {
                usePolling: false,
                ignored: ['!**/node_modules/**']
            }
        }
    },
    // Keep the dev server's temporary files separate from the last production build.
    $production: {
        nitro: {
            output: {
                dir: './.output/dist',
                publicDir: './.output/dist/public',
                serverDir: './.output/dist/server',
            }
        }
    }
})
