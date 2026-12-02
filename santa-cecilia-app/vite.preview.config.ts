import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

/**
 * Pré-visualização SEM Laravel: serve as mesmas páginas React com um "servidor" simulado
 * (preview/server.ts). Serve para demonstrar o site e a área admin antes de ligar o backend.
 * Não é usado em produção: o projecto Laravel continua a usar o seu próprio vite.config.ts.
 */
const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
    root: here('./preview'),
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            '@inertiajs/react': here('./preview/inertia-shim.tsx'),
            '@': here('./resources/js'),
        },
    },
    server: { host: true, fs: { allow: [here('.')] } },
    build: { outDir: here('./dist-preview'), emptyOutDir: true },
});
