import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        allowedHosts: [
            'tweed-excusable-happier.ngrok-free.dev',
            // Or use '.ngrok-free.dev' to allow any free ngrok subdomain
        ],
    },
})
