<script setup lang="ts">
/** 404 ve diğer hata sayfaları */
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
const is403 = computed(() => props.error.statusCode === 403)
useHead({ title: is404.value ? 'Sayfa bulunamadı' : 'Bir hata oluştu' })
const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout name="default">
    <div class="container err">
      <p class="err__code">{{ error.statusCode }}</p>
      <h1 class="page-title">{{ is404 ? 'Aradığınız sayfa bulunamadı' : is403 ? 'Bu sayfaya erişim yetkiniz yok' : 'Bir hata oluştu' }}</h1>
      <p class="err__msg">
        {{ is404 ? 'Sayfa kaldırılmış, adı değiştirilmiş ya da geçici olarak kullanım dışı olabilir.' : error.statusMessage || 'Beklenmeyen bir sorun oluştu. Lütfen daha sonra tekrar deneyin.' }}
      </p>
      <div class="err__actions">
        <BaseButton @click="handleError">Anasayfaya Dön</BaseButton>
        <BaseButton variant="outline" to="/kitaplar" @click="clearError()">Tüm Kitaplar</BaseButton>
      </div>
      <div class="err__search"><SearchBar variant="page" /></div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.err { text-align: center; padding: 60px 16px 40px; }
.err__code { font-family: var(--font-head); font-size: 110px; font-weight: 700; color: var(--navy-100); line-height: 1; margin: 0; -webkit-text-stroke: 2px var(--navy-700); }
.err__msg { color: #555; }
.err__actions { display: flex; justify-content: center; gap: 12px; margin: 20px 0 30px; }
.err__search { max-width: 640px; margin: 0 auto; text-align: left; }
</style>
