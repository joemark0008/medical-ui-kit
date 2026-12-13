/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// Public domain the dev server is served on through a reverse proxy (live dev mode).
// Unset for plain local development.
const PUBLIC_HOST = process.env.PUBLIC_HOST

/**
 * Dev-server only: Vite resolves an extensionless URL such as /components against the file
 * system with its import extensions, which turns the /components page into components.json.
 * Serve the SPA shell for every page navigation instead (production nginx already does).
 */
const spaPages: Plugin = {
  name: 'medkit-spa-pages',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = req.url?.split('?')[0] ?? ''
      const wantsHtml = req.headers.accept?.includes('text/html') ?? false
      if (req.method === 'GET' && wantsHtml && path !== '/' && !path.includes('.')) {
        req.url = '/index.html'
      }
      next()
    })
  },
}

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
    spaPages,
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
    // Form tests type a lot; under a loaded host they need more than the 5 s default.
    testTimeout: 15000,
    // Stylesheets are stubbed out, except the token file the docs read with `?raw`.
    css: { include: [/tokens\.css/] },
  },
})
