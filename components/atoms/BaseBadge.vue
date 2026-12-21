<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'ribbon' | 'soldout' | 'new' | 'best' | 'status' | 'neutral'; tone?: string }>(), {
  variant: 'neutral',
  tone: ''
})
</script>

<template>
  <span class="badge" :class="[`badge--${variant}`, tone ? `badge--tone-${tone}` : '']"><slot /></span>
</template>

<style scoped>
.badge { display: inline-flex; align-items: center; font-size: 11px; font-weight: 700; line-height: 1; padding: 5px 8px; border-radius: 3px; white-space: nowrap; }
/* Referanstaki kapak üzerindeki kırmızı "SERT KAPAK" şeridi */
.badge--ribbon { background: var(--red-500); color: #fff; padding: 5px 10px 5px 14px; border-radius: 0; clip-path: polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 50%); letter-spacing: 0.3px; }
.badge--soldout { background: #666; color: #fff; letter-spacing: 0.5px; }
.badge--new { background: var(--navy-700); color: #fff; }
.badge--best { background: var(--orange-500); color: #fff; }
.badge--neutral { background: var(--grey-bg); color: #444; }
.badge--status { background: #eef1f7; color: var(--navy-700); border-radius: 20px; padding: 5px 10px; }
.badge--tone-beklemede { background: #fff4e0; color: #8a5300; }
.badge--tone-hazirlaniyor { background: #e7f0ff; color: #1c4fa0; }
.badge--tone-kargoda { background: #e8f6ff; color: #0b6a99; }
.badge--tone-teslim-edildi { background: #e6f5e8; color: #1f6d2a; }
.badge--tone-iptal { background: #fde8e8; color: #a11d1d; }
</style>
