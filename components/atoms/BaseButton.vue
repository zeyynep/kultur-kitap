<script setup lang="ts">
import type { ButtonVariant, IconName } from '~/types/ui'

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
    to?: string
    href?: string
    block?: boolean
    loading?: boolean
    disabled?: boolean
    icon?: IconName
    iconRight?: IconName
  }>(),
  { variant: 'primary', size: 'md', type: 'button', to: undefined, href: undefined, block: false, loading: false, disabled: false, icon: undefined, iconRight: undefined }
)

const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => (props.to ? NuxtLink : props.href ? 'a' : 'button'))
const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href }
  return { type: props.type, disabled: props.disabled || props.loading }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'is-loading': loading }]"
    :aria-busy="loading || undefined"
  >
    <BaseSpinner v-if="loading" :size="16" />
    <BaseIcon v-else-if="icon" :name="icon" :size="size === 'lg' ? 20 : 16" />
    <span class="btn__label"><slot /></span>
    <BaseIcon v-if="iconRight && !loading" :name="iconRight" :size="14" />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.btn--sm { padding: 6px 12px; font-size: 13px; }
.btn--md { padding: 10px 18px; font-size: 14px; }
.btn--lg { padding: 14px 24px; font-size: 18px; font-weight: 400; }
.btn--block { width: 100%; }
.btn--primary { background: var(--orange-500); color: #fff; }
.btn--primary:hover:not(:disabled) { background: var(--orange-600); }
.btn--navy { background: var(--navy-700); color: #fff; }
.btn--navy:hover:not(:disabled) { background: var(--navy-900); }
.btn--grey { background: var(--grey-btn); color: #333; font-weight: 400; }
.btn--grey:hover:not(:disabled) { background: var(--orange-500); color: #fff; }
.btn--outline { background: #fff; color: var(--navy-700); border-color: var(--navy-700); font-weight: 400; }
.btn--outline:hover:not(:disabled) { background: var(--navy-100); }
.btn--ghost { background: transparent; color: var(--navy-700); }
.btn--ghost:hover:not(:disabled) { background: var(--grey-bg); }
.btn--danger { background: var(--red-500); color: #fff; }
.btn--danger:hover:not(:disabled) { background: #b81f24; }
.btn--link { background: none; border: 0; padding: 0; color: var(--author); font-weight: 400; text-decoration: underline; }
.btn:disabled { background: #aaa; color: #f4f4f4; cursor: not-allowed; }
.btn--link:disabled { background: none; color: #aaa; }
</style>
