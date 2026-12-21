<script setup lang="ts">
/** Yükleniyor / hata / boş durumlarını tek yerden gösterir */
withDefaults(
  defineProps<{ loading?: boolean; error?: unknown; empty?: boolean; emptyText?: string; emptyIcon?: 'book' | 'basket' | 'heart' | 'search' | 'box'; skeleton?: 'grid' | 'list' | 'none' }>(),
  { loading: false, error: undefined, empty: false, emptyText: 'Gösterilecek kayıt bulunamadı.', emptyIcon: 'book', skeleton: 'none' }
)
const emit = defineEmits<{ (e: 'retry'): void }>()

function errorText(e: unknown): string {
  const m = (e as { message?: string } | null)?.message
  return m && !/^\[|fetch|FetchError|<no response>/i.test(m) ? m : 'Veriler yüklenemedi. Lütfen daha sonra tekrar deneyin.'
}
</script>

<template>
  <div v-if="loading" class="ds ds--loading" aria-busy="true">
    <div v-if="skeleton === 'grid'" class="book-grid">
      <div v-for="i in 10" :key="i" class="ds__card">
        <BaseSkeleton height="180px" />
        <BaseSkeleton height="14px" width="80%" />
        <BaseSkeleton height="10px" width="50%" />
        <BaseSkeleton height="20px" width="60%" />
      </div>
    </div>
    <div v-else-if="skeleton === 'list'" class="ds__list">
      <BaseSkeleton v-for="i in 5" :key="i" height="56px" />
    </div>
    <div v-else class="ds__center"><BaseSpinner /> <span>Yükleniyor…</span></div>
  </div>
  <div v-else-if="error" class="ds ds__center ds--error" role="alert">
    <BaseIcon name="alert" :size="36" />
    <p>{{ errorText(error) }}</p>
    <BaseButton variant="outline" size="sm" @click="emit('retry')">Tekrar dene</BaseButton>
  </div>
  <div v-else-if="empty" class="ds ds__center ds--empty">
    <BaseIcon :name="emptyIcon" :size="44" />
    <p>{{ emptyText }}</p>
    <slot name="empty-action" />
  </div>
  <slot v-else />
</template>

<style scoped>
.ds__center { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 48px 16px; text-align: center; color: #666; }
.ds--loading .ds__center { flex-direction: row; }
.ds--error { color: #a33; }
.ds--empty :deep(.base-icon) { color: #b9c3d6; }
.ds__card { display: flex; flex-direction: column; gap: 10px; padding: 8px; }
.ds__list { display: flex; flex-direction: column; gap: 10px; }
</style>
