<script setup lang="ts">
import type { Address } from '~/types'

withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean; editable?: boolean }>(), { selectable: false, selected: false, editable: true })
const emit = defineEmits<{ (e: 'select'): void; (e: 'edit'): void; (e: 'delete'): void; (e: 'default'): void }>()
</script>

<template>
  <div class="addr" :class="{ 'addr--selected': selected, 'addr--selectable': selectable }" @click="selectable && emit('select')">
    <div class="addr__head">
      <strong>{{ address.title }}</strong>
      <BaseBadge v-if="address.isDefault" variant="status">Varsayılan</BaseBadge>
      <BaseIcon v-if="selected" name="check" :size="18" class="addr__check" />
    </div>
    <p class="addr__body">
      {{ address.fullName }} · {{ address.phone }}<br>
      {{ address.line }}<br>
      {{ address.district }} / {{ address.city }} <template v-if="address.postalCode">{{ address.postalCode }}</template>
    </p>
    <div v-if="editable" class="addr__actions" @click.stop>
      <button type="button" class="addr__btn" @click="emit('edit')"><BaseIcon name="edit" :size="14" /> Düzenle</button>
      <button v-if="!address.isDefault" type="button" class="addr__btn" @click="emit('default')">Varsayılan yap</button>
      <button type="button" class="addr__btn addr__btn--danger" @click="emit('delete')"><BaseIcon name="trash" :size="14" /> Sil</button>
    </div>
  </div>
</template>

<style scoped>
.addr { border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 16px; background: #fff; }
.addr--selectable { cursor: pointer; }
.addr--selectable:hover { border-color: var(--navy-600); }
.addr--selected { border: 2px solid var(--navy-700); background: #f6f8fd; }
.addr__head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
.addr__check { margin-left: auto; color: var(--navy-700); }
.addr__body { font-size: 13px; color: #555; margin: 0 0 10px; }
.addr__actions { display: flex; gap: 14px; flex-wrap: wrap; }
.addr__btn { border: 0; background: none; color: var(--navy-700); font-size: 12.5px; display: inline-flex; align-items: center; gap: 4px; padding: 0; }
.addr__btn:hover { text-decoration: underline; }
.addr__btn--danger { color: var(--red-500); }
</style>
