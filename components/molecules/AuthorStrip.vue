<script setup lang="ts">
/** Yazarlar sayfasındaki yuvarlak portreli yazar şeridi (referans: "Minik okurların büyük yazarları" vb.) */
import type { AuthorWithCount } from '~/types'

withDefaults(defineProps<{ title: string; authors: AuthorWithCount[]; boxed?: boolean }>(), { boxed: false })
const track = ref<HTMLElement | null>(null)
function scrollBy(dir: 1 | -1) {
  track.value?.scrollBy({ left: dir * Math.max((track.value?.clientWidth ?? 300) - 160, 160), behavior: 'smooth' })
}
</script>

<template>
  <section class="as" :class="{ 'as--boxed': boxed }">
    <h2 class="as__title">{{ title }}</h2>
    <div class="as__row">
      <button type="button" class="as__arrow" aria-label="Önceki yazarlar" @click="scrollBy(-1)">❬</button>
      <ul ref="track" class="as__track">
        <li v-for="a in authors" :key="a.id">
          <NuxtLink :to="`/yazar/${a.slug}`" class="as__item">
            <BaseAvatar :name="a.name" :src="a.image" :size="116" class="as__avatar" />
            <span class="as__name">{{ a.name }}</span>
          </NuxtLink>
        </li>
      </ul>
      <button type="button" class="as__arrow" aria-label="Sonraki yazarlar" @click="scrollBy(1)">❭</button>
    </div>
  </section>
</template>

<style scoped>
.as { margin: 0 0 50px; }
.as--boxed { border: 1px solid var(--navy-600); border-radius: 8px; padding: 22px 0 26px; box-shadow: 0 14px 30px rgb(0 0 0 / 10%); }
.as__title { font-family: var(--font-head); font-size: 22px; font-weight: 700; color: #111; margin: 0 0 18px; }
.as--boxed .as__title { padding: 0 30px; }
.as__row { display: flex; align-items: center; gap: 4px; }
.as__arrow { flex-shrink: 0; border: 0; background: transparent; font-size: 44px; line-height: 1; color: #111; padding: 0 6px; margin-top: -40px; }
.as__track { position: relative; flex: 1; display: flex; gap: 38px; list-style: none; margin: 0; padding: 0; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.as__track::-webkit-scrollbar { display: none; }
.as__track li { flex: 0 0 116px; scroll-snap-align: start; }
.as__item { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px; }
.as__item:hover .as__name { color: var(--navy-700); text-decoration: underline; }
.as__avatar { background: linear-gradient(160deg, #1b3d8f, #0f2357); color: #fff; box-shadow: 0 4px 10px rgb(0 0 0 / 18%); font-family: var(--font-head); letter-spacing: 1px; }
.as__name { font-size: 14px; color: #555; line-height: 1.35; }
@media (max-width: 560px) { .as__arrow { display: none; } .as__track { gap: 18px; } .as--boxed .as__title { padding: 0 16px; } }
</style>
