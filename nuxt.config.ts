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
const hasContent = layers.extends.includes('../../layers/content')
const hasAnalytics = layers.extends.includes('../../layers/analytics')
const dashboard = hasAuth && hasAnalytics
const needsAdmin = dashboard || (hasAuth && hasContent)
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
        content: {
            // Copied into a normal Builder page only on an unused content database.
            starterHomepage: hasContent && {
                title: 'Home',
                description: 'Welcome to your new site.',
                body: [['analytics-example', {
                    __builderSectionId: 'welcome',
                    heading: 'Welcome to your site',
                    text: 'This is your homepage. Open Content Builder to change the heading, edit this text or add a new section.',
                    showCounter: hasAnalytics,
                }]],
                meta: { builder: { sectionNamesById: { welcome: 'Welcome' } } },
            },
        },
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
