/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

// Public domain the dev server is served on through a reverse proxy; unset for local work.
const PUBLIC_HOST = process.env.PUBLIC_HOST

/** Dev server only: serve the SPA shell for page navigations to extensionless paths. */
const spaPages: Plugin = {
  name: 'spa-pages',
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
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    host: true,
    ...(PUBLIC_HOST
      ? {
          allowedHosts: [PUBLIC_HOST],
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
