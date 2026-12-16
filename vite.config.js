
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/app.css',
                'resources/ts/main.tsx',
            ],
            refresh: true,
        }),
        react(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/ts'),
            '@components': path.resolve(__dirname, 'resources/ts/components'),
            '@context': path.resolve(__dirname, 'resources/ts/context'),
            '@layouts': path.resolve(__dirname, 'resources/ts/layouts'),
            '@pages': path.resolve(__dirname, 'resources/ts/pages'),
        },
    },
});
