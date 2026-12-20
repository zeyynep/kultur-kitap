import { createApp } from './app'
import { config, firebaseEnabled } from './config'

const app = await createApp()
app.listen(config.port, () => {
  console.log(`[api] Kültür Kitap API http://localhost:${config.port}/api adresinde çalışıyor`)
  console.log(`[api] Veri deposu: ${firebaseEnabled ? 'Cloud Firestore (Firebase Admin)' : 'Yerel JSON (demo modu)'}`)
  if (!firebaseEnabled) {
    console.log(`[api] Demo yönetici: ${config.demoAdminEmail} (şifre .env içindeki DEMO_ADMIN_PASSWORD)`)
  }
})
