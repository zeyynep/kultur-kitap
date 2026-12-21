<script setup lang="ts">
/** Ana sayfa üst slider'ı: "Sıradaki kitabı seçmenize yardımcı olalım" — otomatik geçiş, noktalar ve oklar */
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
const paused = ref(false)
const reduceMotion = ref(false)
const count = computed(() => props.banners.length)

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
.hero { position: relative; margin: 0 7px; border-radius: 2px; overflow: hidden; }
.hero__viewport { height: 400px; }
.hero__slide { position: relative; display: flex; align-items: center; justify-content: flex-end; height: 100%; padding: 0 52px; color: #fff; overflow: hidden; }
.hero__texture { position: absolute; inset: 0; background:
  radial-gradient(120% 90% at 20% 10%, rgb(255 255 255 / 14%), transparent 55%),
  radial-gradient(90% 80% at 80% 90%, rgb(0 0 0 / 25%), transparent 60%),
  repeating-linear-gradient(115deg, rgb(255 255 255 / 3%) 0 2px, transparent 2px 7px); }
.hero__slide--navy { background-color: #1534a4; }
.hero__slide--teal { background-color: #0f6f73; }
.hero__slide--wine { background-color: #7a1f3d; }
.hero__slide--sand { background-color: #9c6b2f; }
.hero__slide--orange { background-color: #d9601f; }
.hero__slide--plum { background-color: #5b2a7a; }
.hero__slide--forest { background-color: #2f5d3a; }
.hero__slide--sky { background-color: #1f6fb8; }
.hero__text { position: relative; display: flex; flex-direction: column; align-items: flex-end; text-align: right; max-width: 380px; }
.hero__title { font-size: 52px; font-weight: 700; line-height: 1.05; }
.hero__subtitle { font-size: 21px; font-weight: 700; margin: 6px 0 22px; white-space: nowrap; }
.hero__desc { font-size: 14px; line-height: 1.35; max-width: 340px; }
.hero__arrow { position: absolute; top: 50%; transform: translateY(-50%); border: 0; background: transparent; color: rgb(255 255 255 / 70%); font-size: 54px; padding: 0 8px; }
.hero__arrow:hover { color: #fff; }
.hero__arrow--prev { left: 4px; }
.hero__arrow--next { right: 4px; }
.hero__dots { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; }
.hero__dot { width: 11px; height: 11px; border-radius: 50%; border: 0; background: rgb(255 255 255 / 45%); padding: 0; }
.hero__dot.is-active { background: #fff; }
@media (max-width: 760px) {
  .hero__viewport { height: 240px; }
  .hero__slide { padding: 0 34px; }
  .hero__title { font-size: 34px; }
  .hero__subtitle { font-size: 15px; white-space: normal; margin-bottom: 10px; }
  .hero__desc { font-size: 12px; }
  .hero__arrow { font-size: 36px; }
}
</style>
