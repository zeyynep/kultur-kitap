<script setup lang="ts">
/** Adres ekleme / düzenleme modalı */
import type { Address, AddressInput } from '~/types'

const props = defineProps<{ open: boolean; address?: Address | null; saveToAccount?: boolean }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'saved', a: Address | AddressInput): void }>()
const toast = useToast()
const saving = ref(false)
const blank = (): AddressInput => ({ title: 'Ev', fullName: '', phone: '', city: '', district: '', line: '', postalCode: '', isDefault: false })
const form = reactive<AddressInput>(blank())
const { errors, validate, reset, applyServerErrors } = useFormValidation(form as unknown as Record<string, unknown>, {
  title: [rules.required('Adres başlığı zorunludur.')],
  fullName: [rules.required('Ad soyad zorunludur.'), rules.minLength(3)],
  phone: [rules.required('Telefon zorunludur.'), rules.phone()],
  city: [rules.required('İl zorunludur.')],
  district: [rules.required('İlçe zorunludur.')],
  line: [rules.required('Açık adres zorunludur.'), rules.minLength(10, 'Açık adres en az 10 karakter olmalıdır.')],
  postalCode: [rules.postalCode()]
})

watch(() => props.open, (v) => {
  if (!v) return
  reset()
  Object.assign(form, props.address ? { ...props.address } : blank())
})

const cities = ['Adana', 'Ankara', 'Antalya', 'Bursa', 'Diyarbakır', 'Erzurum', 'Eskişehir', 'Gaziantep', 'İstanbul', 'İzmir', 'Kayseri', 'Kocaeli', 'Konya', 'Mersin', 'Muğla', 'Samsun', 'Sakarya', 'Tekirdağ', 'Trabzon', 'Van'].map((c) => ({ value: c, label: c }))

async function submit() {
  if (!validate()) return
  const payload: AddressInput = { ...form }
  if (!props.saveToAccount) {
    emit('saved', payload)
    emit('close')
    return
  }
  saving.value = true
  try {
    const saved = props.address
      ? await apiFetch<Address>(`/api/me/addresses/${props.address.id}`, { method: 'PUT', body: payload })
      : await apiFetch<Address>('/api/me/addresses', { method: 'POST', body: payload })
    toast.success(props.address ? 'Adres güncellendi.' : 'Adres eklendi.')
    emit('saved', saved)
    emit('close')
  } catch (e) {
    const err = toApiError(e)
    applyServerErrors(err.fields)
    toast.error(err.message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <AppModal :open="open" :title="address ? 'Adresi Düzenle' : 'Adres Ekle'" width="620px" @close="emit('close')">
    <form class="form-grid" novalidate @submit.prevent="submit">
      <FormField label="Adres Başlığı" for="af-title" :error="errors.title" required>
        <BaseInput id="af-title" v-model="form.title" placeholder="Ev, İş…" :invalid="!!errors.title" />
      </FormField>
      <FormField label="Ad Soyad" for="af-name" :error="errors.fullName" required>
        <BaseInput id="af-name" v-model="form.fullName" autocomplete="name" :invalid="!!errors.fullName" />
      </FormField>
      <FormField label="Telefon" for="af-phone" :error="errors.phone" required>
        <BaseInput id="af-phone" v-model="form.phone" type="tel" autocomplete="tel" placeholder="0555 123 45 67" :invalid="!!errors.phone" />
      </FormField>
      <FormField label="İl" for="af-city" :error="errors.city" required>
        <BaseSelect id="af-city" v-model="form.city" :options="cities" placeholder="İl seçin" :invalid="!!errors.city" />
      </FormField>
      <FormField label="İlçe" for="af-district" :error="errors.district" required>
        <BaseInput id="af-district" v-model="form.district" :invalid="!!errors.district" />
      </FormField>
      <FormField label="Posta Kodu" for="af-postal" :error="errors.postalCode">
        <BaseInput id="af-postal" v-model="form.postalCode" inputmode="numeric" maxlength="5" :invalid="!!errors.postalCode" />
      </FormField>
      <FormField class="full" label="Açık Adres" for="af-line" :error="errors.line" required>
        <BaseTextarea id="af-line" v-model="form.line" :rows="3" :invalid="!!errors.line" />
      </FormField>
      <div v-if="saveToAccount" class="full"><BaseCheckbox v-model="form.isDefault">Varsayılan adresim olarak kaydet</BaseCheckbox></div>
      <div class="full af__actions">
        <BaseButton variant="outline" @click="emit('close')">Vazgeç</BaseButton>
        <BaseButton type="submit" :loading="saving">{{ address ? 'Güncelle' : 'Kaydet' }}</BaseButton>
      </div>
    </form>
  </AppModal>
</template>

<style scoped>
.af__actions { display: flex; justify-content: flex-end; gap: 10px; }
</style>
