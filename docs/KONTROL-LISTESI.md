# Teknik Gereksinim Kontrol Listesi

| Gereksinim | Hedef | Durum | Kanıt |
|---|---|---|---|
| Referans site analizi | ✓ | ✅ | `REFERENCE-ANALYSIS.md` + 4 envanter dosyası |
| Farklı sayfa sayısı | ≥ 15 | ✅ 55 sayfa dosyası | `pages/`, `PAGE-INVENTORY.md` |
| Layout | ≥ 4 | ✅ 5 | `layouts/` |
| Atom | ≥ 15 | ✅ 18 | `components/atoms` |
| Molecule | ≥ 12 | ✅ 21 | `components/molecules` |
| Organism | ≥ 8 | ✅ 25 | `components/organisms` |
| Pinia store | ≥ 5 | ✅ 8 | `stores/` |
| Composable | ≥ 6 | ✅ 14 | `composables/` |
| Middleware | ≥ 3 | ✅ 4 (auth, guest, admin, cart-not-empty) | `middleware/` |
| Dinamik / iç içe route | ≥ 4 | ✅ 10 | `kitap/[slug]`, `kategori/[slug]/[alt]`, `yazar/[slug]`, `dizi/[slug]`, `blog/[slug]`, `hesabim/siparisler/[id]`, `admin/kitaplar/[id]`, `admin/siparisler/[id]`, `admin/kullanicilar/[uid]`, `siparis-onay/[orderNo]` |
| Express endpoint | ≥ 12 | ✅ 85 rota tanımı | `server-api/routes/index.ts` |
| json-server kullanılmadı | ✓ | ✅ | — |
| Aktif Firestore koleksiyonu | ≥ 4 | ✅ 6 (users, carts, readingLists, addresses, orders, messages) | `server-api/services/userStore.ts` |
| Kitap / kategori / yazar / dizi / çevirmen / blog | 100/10/20/5/10/10 | ✅ 109/65/60/7/10/10 | `server-api/data/seed` |
| Merkezi tip/interface | ≥ 12 | ✅ 52 | `types/index.ts` |
| SSR ≥ 6, SSG ≥ 4, CSR ≥ 2 | ✓ | ✅ 19+ / 11 / 6 grup | `nuxt.config.ts`, README |
| TypeScript strict, açık `any` yok | ✓ | ✅ | `npm run typecheck`, ESLint kuralı |
| Firebase yetkilendirme | ✓ | ⚠️ kod hazır, demo modu test edildi; gerçek Firebase projesiyle test edilmedi | `stores/auth.ts`, `authService.ts` |
| Firestore güvenlik kuralları, `.env.example` | ✓ | ✅ | `firestore.rules`, `.env.example` |
| Arama / sıralama / sayfalama | ✓ | ✅ | API ve E2E testleri |
| Okuma listesi, sepet, üyelik | ✓ | ✅ | E2E |
| Misafir alışverişi, ödeme simülasyonu, sipariş | ✓ | ✅ | E2E |
| Admin paneli ve sunucu tarafı yetki | ✓ | ✅ | API testi (401/403), E2E |
| Responsive (1920, 1440, 1024, 768, 390, 360) | ✓ | ✅ yatay taşma yok | `tests/e2e/smoke.mjs` |
| Loading / skeleton / error / empty | ✓ | ✅ | `DataState` |
| SEO: title, meta, OG, canonical, JSON-LD, sitemap, robots | ✓ | ✅ | `useSeo.ts`, `server/routes/sitemap.xml.ts` |
| AGENTS.md, AI-LOG.md (≥ 10 kayıt), README.md | ✓ | ✅ 12 kayıt | kök dizin |
| Production build | ✓ | ✅ | `npm run build` |
| Git commit | ≥ 50 hedef | ⚠️ commit sayısı için `git log --oneline \| wc -l` | Commit'ler gerçek geliştirme adımlarına göre atıldı; yapay commit oluşturulmadı. |
| Demo senaryosu, rapor taslağı | ✓ | ✅ | `docs/` |
