<script setup lang="ts">
/** Müşteri arayüzü: referans header + içerik kartı + footer + mobil alt menü */
</script>

<template>
  <div class="layout">
    <a href="#main" class="skip-link">İçeriğe geç</a>
    <DemoNotice />
    <AppHeader />
    <main id="main" class="page-shell">
      <slot />
    </main>
    <AppFooter />
    <MobileBottomNav />
    <CategoryDrawer />
    <ClientOnly>
      <LoginModal />
      <ConfirmDialog />
      <CoverLightbox />
      <ToastContainer />
    </ClientOnly>
    <BackToTop />
  </div>
</template>

<style scoped>
.skip-link { position: absolute; left: -999px; top: 0; background: #fff; padding: 8px 12px; z-index: 2000; }
.skip-link:focus { left: 8px; }
</style>
