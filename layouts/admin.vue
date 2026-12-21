<script setup lang="ts">
/** Yönetim paneli: müşteri arayüzünden tamamen ayrı, koyu kenar menülü düzen */
useHead({ titleTemplate: '%s | KK Yönetim Paneli', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
</script>

<template>
  <div class="adm">
    <AdminSidebar />
    <main id="main" class="adm__main">
      <slot />
    </main>
    <ClientOnly>
      <ConfirmDialog />
      <ToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.adm { display: flex; min-height: 100vh; background: #f1f5f9; }
.adm__main { flex: 1; min-width: 0; padding: 24px 28px 60px; }
.adm :deep(.adm-title) { font-size: 24px; font-weight: 700; color: #0f172a; margin-bottom: 18px; font-family: var(--font-body); }
.adm :deep(.adm-card) { background: #fff; border-radius: 10px; box-shadow: 0 1px 3px rgb(0 0 0 / 8%); padding: 18px; }
@media (max-width: 900px) { .adm { flex-direction: column; } .adm__main { padding: 16px; } }
</style>
