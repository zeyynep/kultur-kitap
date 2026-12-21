# AGENTS.md — Proje Kuralları (yapay zekâ ajanları ve geliştiriciler için)

Bu dosyadaki kurallar sonraki tüm kodlama işlerinde geçerlidir.

## Teknoloji yığını
- **Ön yüz:** Nuxt 3 (Vue 3, Vue Router, Nitro), TypeScript **strict** (`noUncheckedIndexedAccess` açık), Pinia, Composition API.
- **API:** Express 5 + TypeScript (`server-api/`), `tsx` ile çalışır. json-server **kullanılmaz**.
- **Veri:** Katalog → `server-api/data/seed/*.json` (çalışma kopyası `data/runtime/`, git dışı). Kullanıcı verileri → Cloud Firestore (Firebase Admin) veya yerel JSON (demo modu).
- **Kimlik:** Firebase Authentication; yapılandırma yoksa API'nin demo kimlik doğrulaması.
- **Test:** Vitest + Supertest (birim/API), playwright-core + yerel Chrome (duman ve uçtan uca).

## Mimari kurallar
1. **Atomic Design:** `components/atoms` → `molecules` → `organisms` → `layouts` → `pages`. Bir alt seviye, üst seviyeden bileşen kullanamaz (atom molecule içeremez).
2. Kullanılmayan bileşen oluşturulmaz; sayı doldurmak için bileşen eklenmez.
3. Ortak iş mantığı `composables/`, uygulama durumu `stores/` (Pinia), saf yardımcılar `utils/` içindedir. `utils/text.ts` ve `utils/money.ts` API ile ortaktır; Nuxt'a özgü kod içeremez.
4. Tipler `types/index.ts` (alan modelleri, API) ve `types/ui.ts` (arayüz) içinde merkezi tutulur.

## TypeScript ve Vue standartları
- Tüm bileşenler `<script setup lang="ts">`; Options API kullanılmaz.
- Açık `any` yasak (`@typescript-eslint/no-explicit-any: error`). Bilinmeyen veri `unknown` ile alınıp daraltılır.
- Props ve emit'ler tip parametreli `defineProps<...>()` / `defineEmits<...>()` ile tanımlanır; `v-model` için `defineModel`.
- `npm run typecheck` ve `npm run lint` hatasız geçmelidir.

## Pinia kuralları
- Store'lar: `auth`, `cart`, `readingList`, `catalog`, `ui`, `order`, `search`, `admin`.
- Store'lar API'ye yalnızca `apiFetch` üzerinden erişir (jeton ekleme ve hata dönüşümü merkezi).
- Tarayıcıya özgü API'ler (`localStorage`) yalnızca `import.meta.client` koşulunda kullanılır.

## API kullanımı
- İstemci her zaman aynı kaynaktan `/api/**` çağırır; Nitro bunu `server/api/[...path].ts` ile Express'e aktarır.
- Yanıt zarfı: `{ ok: true, data }`, sayfalı `{ ok: true, data, pagination }`, hata `{ ok: false, error: { code, message, fields? } }`. Hata mesajları **Türkçe**dir.
- SSR verisi `useApiData` / `useBooks` (useAsyncData) ile; kullanıcı eylemleri `apiFetch` ile.
- Fiyat ve stok **asla** istemciye güvenilerek hesaplanmaz; sipariş sunucuda yeniden doğrulanır.

## Firebase kullanımı
- İstemci yapılandırması `NUXT_PUBLIC_FIREBASE_*`, sunucu `FIREBASE_PROJECT_ID/CLIENT_EMAIL/PRIVATE_KEY` ortam değişkenlerinden okunur; anahtarlar kaynak koda yazılmaz.
- Firestore'a yazma Admin SDK ile API'den yapılır; `firestore.rules` doğrudan istemci erişimine karşı ikinci savunma hattıdır.
- Yapılandırma eksik/uyumsuzsa kullanıcıya `DemoNotice` ile açık bir mesaj gösterilir.

## Güvenlik
- Yetki her API isteğinde `requireAuth` / `requireAdmin` ile sunucuda kontrol edilir; route middleware yalnızca arayüz katmanıdır.
- Kullanıcıya özel sayfalar CSR'dir ve `cache-control: private, no-store` ile sunulur.
- Gerçek ödeme yapılmaz, kart bilgisi istenmez/saklanmaz; ödeme "simülasyon" olarak etiketlenir.
- Yüklenen SVG'lerde betik reddedilir; yükleme boyutu 2 MB ile sınırlıdır.

## Dosya isimlendirme
- Bileşenler PascalCase (`BookCard.vue`), composable'lar `useXxx.ts`, store'lar camelCase (`readingList.ts`).
- Sayfa dosyaları Türkçe URL'lerle aynıdır (`pages/hesabim/okuma-listem.vue`), dinamik segmentler `[slug]`.
- Commit mesajları: `feat:`, `fix:`, `test:`, `docs:`, `chore:` + Türkçe açıklama.

## Test kuralları
- Yeni API uç noktası → `tests/api` altında en az bir test.
- Yeni saf yardımcı → `tests/unit` altında test.
- Yeni sayfa → `tests/e2e/smoke.mjs` listesine eklenir; konsol hatası ve yatay taşma olmamalıdır.
- Teslim öncesi: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run test:e2e`.

## Referans siteye görsel sadakat kuralları
- Referans: https://www.iskultur.com.tr — analiz için `REFERENCE-ANALYSIS.md`.
- Renkler `assets/css/main.css` değişkenlerinden kullanılır (lacivert `--navy-700`, turuncu `--orange-500`, yazar turuncusu `--author`).
- Başlıklar Roboto Condensed, gövde Open Sans.
- Header sticky değildir; ürün kartı yapısı (alta hizalı kapak, 2 satır başlık, turuncu yazar, lacivert fiyat, gri buton) değiştirilmez.
- Listeleme ızgarası masaüstünde 5 sütundur. Referansta olmayan animasyon eklenmez.
- Referansta olmayan özellikler (ödev gereği) mevcut tasarımı bozmadan eklenir ve belgelerde **[EKLENDİ]** olarak işaretlenir.
- Gerçek logo, kapak, fotoğraf ve tanıtım metni kopyalanmaz; kurum adı kurgusal "Kültür Kitap Yayınları"dır.
