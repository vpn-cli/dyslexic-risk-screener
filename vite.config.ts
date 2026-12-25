import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

/**
 * The built page may only talk to its own origin. With this policy the browser
 * itself blocks any request that would send answers somewhere else.
 * It is left out in development, because hot reload needs inline scripts.
 */
const policy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "media-src 'self' blob:",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

const contentSecurityPolicy: Plugin = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
      injectTo: 'head-prepend',
    },
  ],
}

/** 127.0.0.1 and not "localhost", which some systems resolve to an address nobody listens on. */
const address = { host: '127.0.0.1', port: 4310, strictPort: true }

export default defineConfig({
  plugins: [react(), contentSecurityPolicy],
  server: address,
  preview: address,
  // Fonts and clips stay separate files, so the policy needs no data: exception for them.
  build: { assetsInlineLimit: 0 },
  test: { include: ['src/**/*.test.ts'] },
})
