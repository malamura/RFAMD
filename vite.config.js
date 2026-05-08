import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    build: {
        outDir: 'dist',
        rollupOptions: {
            input: {
                // ПОВЕРТАЄМО index.html — це критично для Vercel
                main: resolve(__dirname, 'index.html'),
                // Якщо в тебе є інші сторінки, розкоментуй їх нижче:
                // therapists: resolve(__dirname, 'our-therapists.html'),

                // Твій JS теж залишаємо
                bundle: resolve(__dirname, 'src/js/main.js'),
            },
            output: {
                // На Vercel краще залишити стандартні назви з хешами для кешування,
                // але якщо хочеш фіксовані — лишай так:
                entryFileNames: `[name].js`,
                chunkFileNames: `[name].js`,
                assetFileNames: `[name].[ext]`
            }
        }
    }
});