/** Sayfa başlığı, açıklama, Open Graph ve kanonik URL */
export function usePageSeo(opts: { title: MaybeRefOrGetter<string>; description?: MaybeRefOrGetter<string>; image?: MaybeRefOrGetter<string>; type?: 'website' | 'book' | 'article'; noindex?: boolean }) {
  const route = useRoute()
  const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
  const canonical = computed(() => `${siteUrl}${route.path}`)
  const image = computed(() => {
    const img = toValue(opts.image)
    return img ? (img.startsWith('http') ? img : `${siteUrl}${img}`) : `${siteUrl}/og-image.svg`
  })
  useSeoMeta({
    title: () => toValue(opts.title),
    description: () => toValue(opts.description) ?? 'Kültür Kitap Yayınları — eğitim amaçlı örnek e-ticaret projesi.',
    ogTitle: () => `${toValue(opts.title)} | Kültür Kitap Yayınları`,
    ogDescription: () => toValue(opts.description) ?? '',
    ogType: opts.type === 'book' ? 'book' : opts.type === 'article' ? 'article' : 'website',
    ogImage: () => image.value,
    ogUrl: () => canonical.value,
    ogLocale: 'tr_TR',
    ogSiteName: 'Kültür Kitap Yayınları',
    twitterCard: 'summary_large_image',
    robots: opts.noindex ? 'noindex, nofollow' : 'index, follow'
  })
  useHead({ link: [{ rel: 'canonical', href: () => canonical.value }] })
}
