<script setup lang="ts">
/**
 * "Kitap Yorumlarımız…" bandı. Referanstaki illüstrasyonlu görselin özgün karşılığı:
 * arka planda soluk yorum kartları (blog başlıklarından), solda koltukta kitap okuyan iki figür (SVG), ortada büyük başlık.
 */
const props = withDefaults(defineProps<{ notes?: string[] }>(), { notes: () => [] })
const cards = computed(() => {
  const base = props.notes.length ? props.notes : ['Klasikleri yeniden okumak', 'Kış akşamları için öneriler', 'Çocuklarla okuma saati']
  return Array.from({ length: 16 }, (_, i) => base[i % base.length]!)
})
</script>

<template>
  <NuxtLink to="/blog" class="rb" aria-label="Kitap yorumlarımızı okuyun">
    <span class="rb__notes" aria-hidden="true">
      <span v-for="(n, i) in cards" :key="i" class="rb__note" :style="{ '--r': `${((i * 37) % 9) - 4}deg` }">
        <b>{{ n }}</b>
        <i>Okurlarımızın ve editörlerimizin kısa değerlendirmeleri… <u>Devamı</u></i>
      </span>
    </span>
    <svg class="rb__art" viewBox="0 0 330 200" aria-hidden="true">
      <!-- koltuk -->
      <path d="M40 120 q0 -40 40 -40 h70 q40 0 40 40 v50 H40z" fill="#6aa287" />
      <rect x="28" y="118" width="34" height="56" rx="14" fill="#5b9479" />
      <rect x="168" y="118" width="34" height="56" rx="14" fill="#5b9479" />
      <rect x="56" y="170" width="10" height="22" fill="#3d5f4f" /><rect x="164" y="170" width="10" height="22" fill="#3d5f4f" />
      <!-- koltukta uzanan okur -->
      <circle cx="96" cy="70" r="15" fill="#f2c4a8" />
      <path d="M82 62 q14 -22 30 -2 q-8 -4 -14 2 q-6 -6 -16 0z" fill="#6b3b2a" />
      <path d="M86 86 q12 -6 26 2 l14 40 h-44z" fill="#f1f3f8" />
      <path d="M110 120 h64 q16 0 20 16 l-6 6 q-10 -10 -24 -8 h-54z" fill="#5b7fb8" />
      <path d="M184 136 l18 8 v8 l-22 -4z" fill="#2f3a52" />
      <rect x="96" y="96" width="30" height="20" rx="2" fill="#e9a23b" transform="rotate(-18 111 106)" />
      <!-- yerde oturan okur -->
      <circle cx="262" cy="96" r="14" fill="#e8b496" />
      <path d="M248 90 q12 -20 28 -4 q-6 -2 -10 2 q-8 -6 -18 2z" fill="#3a2a22" />
      <path d="M244 112 q18 -8 34 2 l8 46 h-50z" fill="#e07b52" />
      <path d="M236 160 h66 q8 0 10 10 l-2 6 h-60 q-14 0 -14 -16z" fill="#5d6f86" />
      <rect x="230" y="118" width="34" height="24" rx="2" fill="#fff" stroke="#c9ced8" transform="rotate(12 247 130)" />
    </svg>
    <span class="rb__text">Kültür Kitap’tan <strong>Kitap Yorumlarımız…</strong></span>
    <span class="rb__cta">ŞİMDİ OKUMAYA BAŞLA <span aria-hidden="true">↘</span></span>
  </NuxtLink>
</template>

<style scoped>
.rb { position: relative; display: grid; grid-template-columns: 26% 1fr; align-items: center; width: 100%; aspect-ratio: 8 / 1; background: linear-gradient(90deg, #f4f1ff 0%, #e3eafa 45%, #c8d6f3 100%); overflow: hidden; margin: 20px 0 10px; }
.rb__notes { position: absolute; inset: -10px 0 -10px 24%; display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(2, 1fr); gap: 10px 14px; pointer-events: none; opacity: 0.42; }
.rb__note { transform: rotate(var(--r)); background: rgb(255 255 255 / 55%); border-radius: 4px; padding: 8px 10px; font-size: 10px; line-height: 1.35; color: #8792ad; overflow: hidden; }
.rb__note b { display: block; color: #6c7796; margin-bottom: 4px; }
.rb__note i { font-style: normal; }
.rb__note u { color: #5a6fa8; }
.rb__art { position: relative; width: 100%; height: 100%; max-height: 220px; }
.rb__text { position: relative; justify-self: center; text-shadow: 0 0 18px #eef2fc, 0 0 6px #eef2fc; font-size: clamp(26px, 3.1vw, 58px); color: var(--navy-700); line-height: 1.1; padding-right: 4%; }
.rb__text strong { font-weight: 800; color: #0f2a6b; }
.rb__cta { text-shadow: 0 0 10px #e3eafa; position: absolute; right: 13%; bottom: 14%; color: #1f3fb0; font-weight: 800; font-size: clamp(12px, 1.3vw, 24px); letter-spacing: 0.3px; }
.rb:hover .rb__cta { text-decoration: underline; }
@media (max-width: 1199px) { .rb { aspect-ratio: 6 / 1; } }
@media (max-width: 900px) {
  .rb { grid-template-columns: 1fr; aspect-ratio: auto; padding: 24px 20px 46px; min-height: 0; }
  .rb__art, .rb__notes { display: none; }
  .rb__cta { right: 20px; bottom: 14px; }
}
</style>
