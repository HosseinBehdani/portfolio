import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const BASE = '/react/';

// Components and CSS reference shared files as "/assets/..." and "/resume/...".
// In production those exist at the site root. In dev the app is served under
// BASE, so forward them to "BASE/assets/..." and "BASE/resume/..." to keep them working.
function devAssetsRewrite(): Plugin {
    return {
        name: 'dev-assets-rewrite',
        apply: 'serve',
        configureServer(server) {
            server.middlewares.use((req, _res, next) => {
                if (req.url?.startsWith('/assets/') || req.url?.startsWith('/resume/')) {
                    req.url = `${BASE}${req.url.slice(1)}`;
                }
                next();
            });
        }
    };
}

function rootAssetPreloads(): Plugin {
    return {
        name: 'root-asset-preloads',
        apply: 'build',
        transformIndexHtml: {
            order: 'post',
            handler(html) {
                return html
                    .replace(
                        `href="${BASE}assets/fonts/vazirmatn/Vazirmatn-Variable.woff2"`,
                        'href="/assets/fonts/vazirmatn/Vazirmatn-Variable.woff2"'
                    )
                    .replace(
                        `href="${BASE}assets/images/My photo hero.webp"`,
                        'href="/assets/images/My photo hero.webp"'
                    );
            }
        }
    };
}

export default defineConfig({
    base: BASE,
    plugins: [react(), devAssetsRewrite(), rootAssetPreloads()],
    build: {
        outDir: '../../dist/deploy/react',
        emptyOutDir: true
    }
});