/**
 * Express API vekili: /api/** istekleri (hem SSR hem tarayıcı) runtimeConfig.apiBase adresindeki Express sunucusuna aktarılır.
 */
export default defineEventHandler((event) => {
  const { apiBase } = useRuntimeConfig(event)
  const target = `${apiBase.replace(/\/$/, '')}${event.path}`
  return proxyRequest(event, target)
})
