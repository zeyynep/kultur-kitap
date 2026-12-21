<script setup lang="ts">
/** Hesabım sayfaları: solda hesap menüsü, sağda içerik */
</script>

<template>
  <div class="layout">
    <DemoNotice />
    <AppHeader />
    <main id="main" class="page-shell">
      <div class="container acc">
        <AccountNav class="acc__nav" />
        <section class="acc__body">
          <slot />
        </section>
      </div>
    </main>
    <AppFooter />
    <MobileBottomNav />
    <CategoryDrawer />
    <ClientOnly>
      <LoginModal />
      <ConfirmDialog />
      <ToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.acc { display: grid; grid-template-columns: 250px 1fr; gap: 28px; padding-top: 24px; padding-bottom: 20px; align-items: start; }
.acc__body { min-width: 0; }
@media (max-width: 900px) { .acc { grid-template-columns: 1fr; } }
</style>
