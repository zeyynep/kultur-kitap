/** Kullanıcıya özel (CSR) sayfaların paylaşımlı önbelleklerde saklanmasını engeller */
const PRIVATE = [/^\/sepet/, /^\/odeme/, /^\/siparis-onay/, /^\/hesabim/, /^\/admin/, /^\/uyelik/]

export default defineEventHandler((event) => {
  const path = event.path.split('?')[0] ?? ''
  if (PRIVATE.some((r) => r.test(path))) {
    setHeader(event, 'cache-control', 'private, no-store')
    setHeader(event, 'x-robots-tag', 'noindex')
  }
})
