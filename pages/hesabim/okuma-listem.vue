<script setup lang="ts">
/** Okuma listem: listeden çıkarma, sepete ekleme, detaya gitme */
definePageMeta({ layout: 'account', middleware: ['auth'] })
usePageSeo({ title: 'Okuma Listem', noindex: true })
const store = useReadingListStore()
const { addToCart, adding } = useCart()
const { toggle } = useReadingList()
onMounted(() => store.load())
async function addAll() {
  for (const b of store.books.filter((x) => x.stock > 0)) await addToCart(b)
}
</script>

<template>
  <div>
    <div class="rl__head">
      <h1 class="page-title">Okuma Listem <small class="muted">({{ store.count }})</small></h1>
      <BaseButton v-if="store.books.some((b) => b.stock > 0)" variant="navy" icon="basket" @click="addAll">Tümünü Sepete Ekle</BaseButton>
    </div>
    <DataState :loading="store.loading && !store.loaded" :error="store.error ? { message: store.error } : null" skeleton="list" :empty="store.loaded && !store.books.length" empty-icon="heart" empty-text="Okuma listeniz boş." @retry="store.load()">
      <template #empty-action><p class="muted">Kitap sayfalarındaki “Okuma Listeme Ekle” düğmesiyle listenizi oluşturabilirsiniz.</p><BaseButton to="/okuma-listesinin-favorileri" size="sm">Okuma listesinin favorilerine göz atın</BaseButton></template>
      <ul class="rl__list">
        <li v-for="b in store.books" :key="b.id" class="rl__item">
          <NuxtLink :to="`/kitap/${b.slug}`"><img :src="b.coverImage" :alt="b.title" width="60" height="96" loading="lazy"></NuxtLink>
          <div class="rl__info">
            <NuxtLink :to="`/kitap/${b.slug}`" class="rl__title">{{ b.title }}</NuxtLink>
            <AuthorLink v-if="b.author" :name="b.author.name" :slug="b.author.slug" class="rl__author" />
            <BasePrice :value="b.salePrice" size="sm" />
            <BaseBadge v-if="b.stock <= 0" variant="soldout">TÜKENDİ</BaseBadge>
          </div>
          <div class="rl__actions">
            <BaseButton size="sm" icon="basket" :disabled="b.stock <= 0" :loading="adding === b.id" @click="addToCart(b)">Sepete Ekle</BaseButton>
            <BaseButton size="sm" variant="ghost" icon="trash" @click="toggle(b)">Listeden Çıkar</BaseButton>
          </div>
        </li>
      </ul>
    </DataState>
  </div>
</template>

<style scoped>
.rl__head { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.rl__list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
.rl__item { display: grid; grid-template-columns: 60px 1fr auto; gap: 16px; align-items: center; border: 1px solid var(--line); border-radius: 8px; padding: 12px; background: #fff; }
.rl__item img { width: 60px; height: auto; box-shadow: 0 2px 5px rgb(0 0 0 / 20%); }
.rl__info { display: flex; flex-direction: column; gap: 4px; align-items: flex-start; }
.rl__title { font-weight: 700; font-size: 15px; }
.rl__author { font-size: 12px; }
.rl__actions { display: flex; flex-direction: column; gap: 6px; }
@media (max-width: 560px) { .rl__item { grid-template-columns: 60px 1fr; } .rl__actions { grid-column: 1 / -1; flex-direction: row; } }
</style>
