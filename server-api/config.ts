import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))

// Proje kökündeki .env dosyasını (varsa) yükle — Nuxt kendi .env yüklemesini yapar, Express için burada yapılır
const envFile = resolve(here, '..', '.env')
if (existsSync(envFile) && !process.env.VITEST) {
  try {
    process.loadEnvFile(envFile)
  } catch {
    console.warn('[api] .env dosyası okunamadı')
  }
}

function env(name: string, fallback = ''): string {
  return process.env[name]?.trim() || fallback
}

/** API_AUTH_SECRET verilmezse runtime klasöründe kalıcı rastgele bir anahtar üretilir (yeniden başlatmada oturumlar korunur). */
function persistentSecret(dir: string): string {
  const fromEnv = env('API_AUTH_SECRET')
  if (fromEnv) return fromEnv
  const file = resolve(dir, '.auth-secret')
  if (existsSync(file)) return readFileSync(file, 'utf8').trim()
  mkdirSync(dir, { recursive: true })
  const secret = randomBytes(32).toString('hex')
  writeFileSync(file, secret, { mode: 0o600 })
  return secret
}

const runtimeDir = resolve(env('API_DATA_DIR', resolve(here, 'data/runtime')))

const firebasePrivateKey = env('FIREBASE_PRIVATE_KEY').replace(/\\n/g, '\n')

export const config = {
  port: Number(env('API_PORT', '4000')),
  corsOrigins: env('API_CORS_ORIGINS', 'http://localhost:3000').split(',').map((s) => s.trim()),
  seedDir: resolve(here, 'data/seed'),
  runtimeDir,
  uploadDir: resolve(here, 'uploads'),
  /** Demo kimlik doğrulama jetonlarını imzalamak için. Üretimde mutlaka .env ile verilmelidir. */
  authSecret: persistentSecret(runtimeDir),
  demoAdminEmail: env('DEMO_ADMIN_EMAIL', 'admin@kulturkitap.test'),
  demoAdminPassword: env('DEMO_ADMIN_PASSWORD', 'Admin.12345'),
  /** Firebase Admin SDK yapılandırması — üçü birden verilirse Firestore + Firebase Auth kullanılır */
  firebase: {
    projectId: env('FIREBASE_PROJECT_ID'),
    clientEmail: env('FIREBASE_CLIENT_EMAIL'),
    privateKey: firebasePrivateKey,
    adminEmails: env('FIREBASE_ADMIN_EMAILS').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  },
  /** Demo modunda e-posta gönderilemediği için doğrulama/sıfırlama bağlantıları yanıtta döndürülür */
  exposeDemoLinks: env('API_EXPOSE_DEMO_LINKS', 'true') === 'true'
}

export const firebaseEnabled = Boolean(config.firebase.projectId && config.firebase.clientEmail && config.firebase.privateKey)
