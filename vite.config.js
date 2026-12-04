import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import blessingsHandler from './api/blessings.js'
import adminBlessingsHandler from './api/admin/blessings.js'

/* লোকাল ডেভ/প্রিভিউতে Vercel-স্টাইল /api রুট */
function localApi() {
  const routes = [
    { path: '/api/admin/blessings', handler: adminBlessingsHandler },
    { path: '/api/blessings', handler: blessingsHandler },
  ]

  const middleware = async (req, res, next) => {
    const path = (req.url || '').split('?')[0]
    const route = routes.find(
      (r) => path === r.path || path.startsWith(r.path + '/')
    )
    if (!route) return next()

    try {
      await route.handler(req, res)
    } catch (err) {
      console.error('[local-api]', err)
      if (!res.headersSent) {
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.end(JSON.stringify({ error: 'সার্ভারে সমস্যা হয়েছে' }))
      }
    }
  }

  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // লোকাল ডেভে শুধু .env ব্যবহার হবে (হোস্টের অন্য DATABASE_URL যেন ঢুকে না পড়ে)
  process.env.DATABASE_URL = env.DATABASE_URL || ''
  process.env.ADMIN_KEY = env.ADMIN_KEY || ''

  return {
    plugins: [react(), localApi()],
    base: './',
    server: {
      watch: {
        // ছবি/ফন্ট লেখার সময় Windows-এ ফাইল লক হয়ে watcher ক্র্যাশ করত
        ignored: ['**/public/images/**', '**/public/fonts/**'],
      },
    },
  }
})
