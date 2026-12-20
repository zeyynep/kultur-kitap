import cors from 'cors'
import express, { type Express } from 'express'
import { config } from './config'
import { errorMiddleware } from './lib/http'
import { createRouter } from './routes'
import { seedDemoAdmin } from './services/authService'
import { initCatalog } from './services/catalogService'
import { initSales } from './services/salesService'

/** Express uygulamasını oluşturur (testlerde de kullanılır) */
export async function createApp(): Promise<Express> {
  initCatalog()
  initSales()
  await seedDemoAdmin()

  const app = express()
  app.disable('x-powered-by')
  app.set('etag', false)
  app.use(cors({ origin: config.corsOrigins, credentials: false }))
  app.use(express.json({ limit: '4mb' }))
  app.use((_req, res, next) => {
    // Kişiye özel yanıtların ortak önbelleğe alınmasını engelle
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    next()
  })
  app.use('/api/uploads', express.static(config.uploadDir, { maxAge: '7d', fallthrough: false }))
  app.use('/api', createRouter())
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: { code: 'NOT_FOUND', message: 'İstenen API uç noktası bulunamadı.' } })
  })
  app.use(errorMiddleware)
  return app
}
