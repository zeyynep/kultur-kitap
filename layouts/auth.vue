<script setup lang="ts">
/** Üyelik sayfaları (giriş, kayıt, şifre): sade içerik kartı, ortalanmış form */
</script>

<template>
  <div class="layout">
    <DemoNotice />
    <AppHeader />
    <main id="main" class="page-shell">
      <div class="auth-wrap">
        <slot />
      </div>
    </main>
    <AppFooter />
    <MobileBottomNav />
    <CategoryDrawer />
    <ClientOnly>
      <LoginModal />
      <ToastContainer />
    </ClientOnly>
  </div>
</template>

<style scoped>
.auth-wrap { max-width: 560px; margin: 30px auto 10px; padding: 0 16px; }
</style>
