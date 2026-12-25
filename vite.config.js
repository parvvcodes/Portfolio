import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function buildProductionCsp(hasTurnstile) {
  const scriptSrc = hasTurnstile
    ? "'self' https://www.googletagmanager.com https://challenges.cloudflare.com"
    : "'self' https://www.googletagmanager.com"
  const connectSrc = hasTurnstile
    ? "'self' https://script.google.com https://script.googleusercontent.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://challenges.cloudflare.com"
    : "'self' https://script.google.com https://script.googleusercontent.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com"
  const frameSrc = hasTurnstile ? 'https://challenges.cloudflare.com' : "'none'"

  return [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    `script-src ${scriptSrc}`,
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https://cdn.jsdelivr.net https://*.google-analytics.com https://*.googletagmanager.com",
    "media-src 'self'",
    `connect-src ${connectSrc}`,
    `frame-src ${frameSrc}`,
    'upgrade-insecure-requests',
  ].join('; ')
}

function productionCspPlugin(hasTurnstile) {
  const cspContent = buildProductionCsp(hasTurnstile)

  return {
    name: 'inject-production-csp',
    apply: 'build',
    transformIndexHtml(html) {
      const metaTag = `    <meta http-equiv="Content-Security-Policy" content="${cspContent}" />`
      const target = '    <!-- Production Content-Security-Policy is injected at build time by vite.config.js -->'
      if (html.includes(target)) {
        return html.replace(target, metaTag)
      }
      return html.replace('<head>', `<head>\n${metaTag}`)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const hasTurnstile = Boolean(env.VITE_TURNSTILE_SITE_KEY?.trim())

  return {
    base: '/Portfolio/',
    plugins: [react(), productionCspPlugin(hasTurnstile)],
  }
})
