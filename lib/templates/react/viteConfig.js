export default function createViteConfigTemplate(styling) {
    if (styling === "Tailwind CSS") {
        return `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        react(),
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
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [
        react(),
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