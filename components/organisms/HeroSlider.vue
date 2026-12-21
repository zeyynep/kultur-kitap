<script setup lang="ts">
/** Ana sayfa üst slider'ı: "Sıradaki kitabı seçmenize yardımcı olalım" — otomatik geçiş, noktalar ve oklar */
import type { Banner } from '~/types'

const props = withDefaults(defineProps<{ banners: Banner[]; covers?: string[] }>(), { covers: () => [] })
const index = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
const paused = ref(false)
const reduceMotion = ref(false)
const count = computed(() => props.banners.length)

/** Referanstaki eğik kitap kapağı kolajı: her slayt kapak listesinin farklı bir diliminden 36 kapak gösterir */
function collage(slide: number): string[] {
  const list = props.covers
  if (!list.length) return []
  return Array.from({ length: 36 }, (_, i) => list[(slide * 7 + i * 3) % list.length]!)
}

function go(i: number) {
  if (!count.value) return
  index.value = (i + count.value) % count.value
}
function start() {
  stop()
  if (reduceMotion.value) return
  timer = setInterval(() => {
    if (!paused.value) go(index.value + 1)
  }, 6000)
}
function stop() {
  if (timer) clearInterval(timer)
}
onMounted(() => {
  reduceMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  start()
})
onBeforeUnmount(stop)
</script>

<template>
  <section class="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div class="hero__viewport">
      <NuxtLink
        v-for="(b, i) in banners"
        v-show="i === index"
        :key="b.id"
        :to="b.link"
        class="hero__slide"
        :class="`hero__slide--${b.theme}`"
        role="group"
        aria-roledescription="slide"
        :aria-label="`${i + 1} / ${count}: ${b.title}`"
      >
        <span class="hero__texture" aria-hidden="true" />
        <span v-if="covers.length" class="hero__collage" aria-hidden="true">
          <img v-for="(c, ci) in collage(i)" :key="ci" :src="c" alt="" width="150" height="214" :loading="i === 0 ? 'eager' : 'lazy'">
        </span>
        <span class="hero__shade" aria-hidden="true" />
        <span class="hero__text">
          <strong class="hero__title">{{ b.title }}</strong>
          <span class="hero__subtitle">{{ b.subtitle }}</span>
          <span class="hero__desc">{{ b.text }}</span>
        </span>
      </NuxtLink>
    </div>
    <button type="button" class="hero__arrow hero__arrow--prev" aria-label="Önceki" @click="go(index - 1)">❬</button>
    <button type="button" class="hero__arrow hero__arrow--next" aria-label="Sonraki" @click="go(index + 1)">❭</button>
    <div class="hero__dots" role="tablist" aria-label="Slayt seç">
      <button
        v-for="(b, i) in banners"
        :key="b.id"
        type="button"
        role="tab"
        class="hero__dot"
        :class="{ 'is-active': i === index }"
        :aria-selected="i === index"
        :aria-label="`${i + 1}. slayt`"
        @click="go(i)"
      />
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; }
.hero__viewport { height: 400px; }
.hero__slide { position: relative; display: flex; align-items: center; justify-content: flex-end; height: 100%; padding: 0 52px; color: #fff; overflow: hidden; }
.hero__texture { position: absolute; inset: 0; background:
  radial-gradient(120% 90% at 20% 10%, rgb(255 255 255 / 14%), transparent 55%),
  radial-gradient(90% 80% at 80% 90%, rgb(0 0 0 / 25%), transparent 60%),
  repeating-linear-gradient(115deg, rgb(255 255 255 / 3%) 0 2px, transparent 2px 7px); }
/* Eğik kapak kolajı (özgün kapaklarımızla) */
.hero__collage { position: absolute; left: -8%; top: -55%; width: 92%; height: 210%; display: grid; grid-template-columns: repeat(9, 1fr); gap: 22px 26px; align-content: center; transform: rotate(-32deg); transform-origin: 50% 50%; pointer-events: none; }
.hero__collage img { width: 100%; height: auto; aspect-ratio: 150 / 214; object-fit: cover; border: 5px solid #fff; box-shadow: 0 10px 22px rgb(0 0 0 / 40%); background: #fff; }
.hero__collage img:nth-child(9n + 2), .hero__collage img:nth-child(9n + 5), .hero__collage img:nth-child(9n + 8) { transform: translateY(38%); }
.hero__collage img:nth-child(9n + 4), .hero__collage img:nth-child(9n + 7) { transform: translateY(-22%); }
.hero__shade { position: absolute; inset: 0; background: linear-gradient(90deg, transparent 0 48%, rgb(0 0 0 / 0%) 52%, var(--shade, rgb(10 30 110 / 85%)) 74%); pointer-events: none; }
.hero__slide--navy { background-color: #1534a4; --shade: rgb(19 46 150 / 92%); }
.hero__slide--teal { background-color: #0f6f73; --shade: rgb(12 92 96 / 92%); }
.hero__slide--wine { background-color: #7a1f3d; --shade: rgb(104 24 51 / 92%); }
.hero__slide--sand { background-color: #9c6b2f; --shade: rgb(128 86 36 / 92%); }
.hero__slide--orange { background-color: #d9601f; --shade: rgb(190 80 22 / 92%); }
.hero__slide--plum { background-color: #5b2a7a; --shade: rgb(78 34 106 / 92%); }
.hero__slide--forest { background-color: #2f5d3a; --shade: rgb(38 78 48 / 92%); }
.hero__slide--sky { background-color: #1f6fb8; --shade: rgb(24 94 160 / 92%); }
.hero__text { position: relative; display: flex; flex-direction: column; align-items: flex-end; text-align: right; max-width: 420px; text-shadow: 0 2px 10px rgb(0 0 0 / 35%); }
.hero__title { font-size: 60px; font-weight: 700; line-height: 1.05; }
.hero__subtitle { font-size: 22px; font-weight: 700; margin: 8px 0 20px; white-space: nowrap; }
.hero__desc { font-size: 14.5px; line-height: 1.5; max-width: 340px; white-space: pre-line; }
.hero__arrow { position: absolute; top: 50%; transform: translateY(-50%); border: 0; background: transparent; color: rgb(255 255 255 / 70%); font-size: 54px; padding: 0 8px; z-index: 2; }
.hero__arrow:hover { color: #fff; }
.hero__arrow--prev { left: 4px; }
.hero__arrow--next { right: 4px; }
.hero__dots { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; z-index: 2; }
.hero__dot { width: 11px; height: 11px; border-radius: 50%; border: 0; background: rgb(255 255 255 / 45%); padding: 0; }
.hero__dot.is-active { background: #fff; }
@media (min-width: 1200px) {
  .hero__viewport { height: auto; aspect-ratio: 3.2; min-height: 400px; }
  .hero__slide { padding: 0 50px; }
  .hero__title { font-size: 50px; line-height: 1.15; }
  .hero__subtitle { font-size: 20px; margin: 4px 0 14px; }
  .hero__desc { font-size: 13px; line-height: 18px; max-width: none; }
  .hero__text { max-width: 560px; padding-top: 68px; }
}
@media (max-width: 760px) {
  .hero__viewport { height: 240px; }
  .hero__slide { padding: 0 34px; }
  .hero__collage { width: 150%; left: -50%; gap: 12px 14px; }
  .hero__collage img { border-width: 3px; }
  .hero__shade { background: linear-gradient(90deg, transparent 0 20%, var(--shade, rgb(10 30 110 / 85%)) 60%); }
  .hero__title { font-size: 34px; }
  .hero__subtitle { font-size: 15px; white-space: normal; margin-bottom: 10px; }
  .hero__desc { font-size: 12px; }
  .hero__arrow { font-size: 36px; }
}
</style>
