/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// Public domain the dev server is served on through a reverse proxy (live dev mode).
// Unset for plain local development.
const PUBLIC_HOST = process.env.PUBLIC_HOST

export default defineConfig({
  plugins: [
    // Must run before react() so route files are transformed first.
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      routesDirectory: './src/routes',
      generatedRouteTree: './src/routeTree.gen.ts',
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@registry': fileURLToPath(new URL('./registry', import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    ...(PUBLIC_HOST
      ? {
          allowedHosts: [PUBLIC_HOST],
          // The hot-reload websocket goes through https://PUBLIC_HOST (443), not 5173.
          hmr: { host: PUBLIC_HOST, protocol: 'wss', clientPort: 443 },
        }
      : {}),
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})
