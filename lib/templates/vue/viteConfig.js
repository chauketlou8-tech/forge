export default function createViteConfigTemplate(styling) {
    if (styling === "Tailwind CSS") {
        return `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        vue(),
        tailwindcss(),
    ],
    server: {
        proxy: {
            "/api": {
            target: "http://localhost:3002",
            changeOrigin: true,
            secure: false,
            },
        },
    }
});`
    }

    return `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [
        vue(),
    ],
    server: {
        proxy: {
            "/api": {
            target: "http://localhost:3002",
            changeOrigin: true,
            secure: false,
            },
        },
    }
});`
}