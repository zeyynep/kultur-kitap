<script setup lang="ts">
/** Sepet ve ödeme: referanstaki sade header (ÇOCUK ve sepet kutusu gizli), dikkat dağıtmayan düzen */
</script>

<template>
  <div class="layout">
    <DemoNotice />
    <AppHeader />
    <main id="main" class="page-shell">
      <div class="container co">
        <slot />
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
.co { padding-top: 22px; padding-bottom: 10px; }
</style>
