<script setup lang="ts">
/**
 * Ödeme / teslimat (CSR) — referanstaki "teslimat-bilgileri" sayfası temel alındı:
 * "Fatura Adresim Farklı", Teslimat Adresi, Kargo Bilgileri, Ödeme Bilgileri, Varsa Notunuz ve sağda özet.
 * Ek olarak (ödev gereği) üyelik/misafir seçimi, kişisel bilgiler ve sipariş özeti adımları vardır.
 * ÖDEME SİMÜLASYONDUR: kart numarası istenmez, saklanmaz.
 */
import type { Address, AddressInput, CreateOrderPayload, PaymentMethod, ShippingCarrier } from '~/types'

definePageMeta({ layout: 'checkout', middleware: ['cart-not-empty'] })
usePageSeo({ title: 'Teslimat ve Ödeme Bilgileri', noindex: true })

const auth = useAuthStore()
const cart = useCartStore()
const ui = useUiStore()
const orderStore = useOrderStore()
const toast = useToast()

const guestMode = ref(false)
const addresses = ref<Address[]>([])
const addressesLoading = ref(false)
const selectedShippingId = ref<string>('')
const selectedBillingId = ref<string>('')
const billingDifferent = ref(false)
const addressModal = reactive<{ open: boolean; target: 'shipping' | 'billing'; editing: Address | null }>({ open: false, target: 'shipping', editing: null })
const guestShipping = ref<AddressInput | null>(null)
const guestBilling = ref<AddressInput | null>(null)
const carrier = ref<ShippingCarrier | ''>('')
const payment = ref<PaymentMethod | ''>('')
const note = ref('')
const acceptTerms = ref(false)
const submitting = ref(false)
const serverError = ref('')
const showItems = ref(false)

const contact = reactive({ fullName: '', email: '', phone: '' })
const { errors, validate, applyServerErrors } = useFormValidation(contact, {
  fullName: [rules.required('Ad soyad zorunludur.'), rules.minLength(3)],
  email: [rules.required('E-posta zorunludur.'), rules.email()],
  phone: [rules.required('Telefon zorunludur.'), rules.phone()]
})

const loginForm = reactive({ email: '', password: '' })
const loginBusy = ref(false)
const loginError = ref('')

async function loadAddresses() {
  if (!auth.isLoggedIn) return
  addressesLoading.value = true
  try {
    addresses.value = await apiFetch<Address[]>('/api/me/addresses')
    const def = addresses.value.find((a) => a.isDefault) ?? addresses.value[0]
    if (def && !selectedShippingId.value) selectedShippingId.value = def.id
  } catch (e) {
    toast.error(toApiError(e).message)
  } finally {
    addressesLoading.value = false
  }
}

function fillContactFromUser() {
  if (!auth.user) return
  contact.fullName = auth.user.displayName
  contact.email = auth.user.email
  contact.phone = auth.user.phone || contact.phone
}

onMounted(async () => {
  await auth.init()
  if (!cart.loaded) await cart.load()
  try {
    await cart.validate()
  } catch { /* sipariş sırasında tekrar doğrulanır */ }
  if (auth.isLoggedIn) {
    fillContactFromUser()
    await loadAddresses()
  }
})
watch(() => auth.isLoggedIn, async (v) => {
  if (v) {
    guestMode.value = false
    fillContactFromUser()
    await loadAddresses()
  }
})

const stage = computed<'auth' | 'details'>(() => (auth.isLoggedIn || guestMode.value ? 'details' : 'auth'))

async function inlineLogin() {
  loginError.value = ''
  if (!EMAIL_PATTERN.test(loginForm.email) || !loginForm.password) {
    loginError.value = 'E-posta ve şifrenizi girin.'
    return
  }
  loginBusy.value = true
  try {
    await auth.login(loginForm.email.trim(), loginForm.password)
    toast.success('Giriş yapıldı. Siparişinize devam edebilirsiniz.')
  } catch (e) {
    loginError.value = toApiError(e).message
  } finally {
    loginBusy.value = false
  }
}

const shippingAddress = computed<AddressInput | null>(() => {
  if (auth.isLoggedIn) return addresses.value.find((a) => a.id === selectedShippingId.value) ?? null
  return guestShipping.value
})
const billingAddress = computed<AddressInput | null>(() => {
  if (!billingDifferent.value) return shippingAddress.value
  if (auth.isLoggedIn) return addresses.value.find((a) => a.id === selectedBillingId.value) ?? null
  return guestBilling.value
})

function openAddressModal(target: 'shipping' | 'billing', editing: Address | null = null) {
  addressModal.target = target
  addressModal.editing = editing
  addressModal.open = true
}
async function onAddressSaved(a: Address | AddressInput) {
  if (auth.isLoggedIn && 'id' in a) {
    await loadAddresses()
    if (addressModal.target === 'shipping') selectedShippingId.value = a.id
    else selectedBillingId.value = a.id
  } else if (addressModal.target === 'shipping') guestShipping.value = a
  else guestBilling.value = a
}

const subtotal = computed(() => cart.subtotal)
const discount = computed(() => cart.validation?.couponDiscount ?? 0)
const carrierFee = computed(() => CARRIERS.find((c) => c.id === carrier.value)?.fee ?? 0)
const shipping = computed(() => (carrier.value ? shippingFee(subtotal.value - discount.value, carrierFee.value) : null))
const paymentLabel = computed(() => (payment.value ? PAYMENT_LABELS[payment.value] : null))

const missing = computed(() => {
  const m: string[] = []
  if (!shippingAddress.value) m.push('teslimat adresi')
  if (billingDifferent.value && !billingAddress.value) m.push('fatura adresi')
  if (!carrier.value) m.push('kargo firması')
  if (!payment.value) m.push('ödeme yöntemi')
  if (!acceptTerms.value) m.push('sözleşme onayı')
  return m
})
const canSubmit = computed(() => stage.value === 'details' && missing.value.length === 0 && !cart.isEmpty)

const steps = computed(() => [
  { label: 'Sepet', done: true },
  { label: 'Üyelik', done: stage.value === 'details' },
  { label: 'Kişisel Bilgiler', done: Boolean(contact.fullName && contact.email && contact.phone) },
  { label: 'Teslimat Adresi', done: Boolean(shippingAddress.value) },
  { label: 'Fatura Adresi', done: Boolean(billingAddress.value) },
  { label: 'Kargo ve Ödeme', done: Boolean(carrier.value && payment.value) },
  { label: 'Sipariş Özeti', done: acceptTerms.value },
  { label: 'Onay', done: false }
])

async function submit() {
  serverError.value = ''
  if (!validate()) {
    toast.error('Lütfen kişisel bilgilerinizi kontrol edin.')
    document.getElementById('co-contact')?.scrollIntoView({ behavior: 'smooth' })
    return
  }
  if (!canSubmit.value || !shippingAddress.value || !carrier.value || !payment.value) {
    toast.error(`Eksik bilgi: ${missing.value.join(', ')}.`)
    return
  }
  const total = roundMoney(subtotal.value - discount.value + (shipping.value ?? 0))
  const ok = await ui.ask({
    title: 'Siparişi onaylıyor musunuz?',
    message: `${cart.count} ürün · Toplam ${formatPrice(total)} TL · ${PAYMENT_LABELS[payment.value]}. Bu bir ödeme simülasyonudur; gerçek ödeme alınmaz.`,
    confirmText: 'Siparişi Tamamla'
  })
  if (!ok) return
  const strip = (a: AddressInput): AddressInput => ({ title: a.title, fullName: a.fullName, phone: a.phone, city: a.city, district: a.district, line: a.line, postalCode: a.postalCode, isDefault: false })
  const payload: CreateOrderPayload = {
    items: cart.items,
    contact: { fullName: contact.fullName.trim(), email: contact.email.trim(), phone: contact.phone.trim() },
    shippingAddress: strip(shippingAddress.value),
    billingSameAsShipping: !billingDifferent.value,
    billingAddress: billingDifferent.value && billingAddress.value ? strip(billingAddress.value) : null,
    carrier: carrier.value,
    paymentMethod: payment.value,
    note: note.value,
    couponCode: cart.validation?.couponCode ?? null,
    acceptTerms: acceptTerms.value
  }
  submitting.value = true
  try {
    const r = await orderStore.place(payload)
    await navigateTo({ path: `/siparis-onay/${r.order.orderNo}`, query: { t: r.accessToken } })
  } catch (e) {
    const err = toApiError(e)
    serverError.value = err.message
    applyServerErrors(err.fields, 'contact.')
    toast.error(err.message)
    if (err.code === 'STOCK_CHANGED') await cart.validate().catch(() => undefined)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="co">
    <h1 class="sr-only">Teslimat ve Ödeme Bilgileri</h1>
    <ol class="co__steps" aria-label="Sipariş adımları">
      <li v-for="(s, i) in steps" :key="s.label" :class="{ 'is-done': s.done }"><span>{{ i + 1 }}</span>{{ s.label }}</li>
    </ol>

    <!-- 2. Adım: Üyelik veya misafir -->
    <section v-if="stage === 'auth'" class="co__auth">
      <div class="co__auth-box">
        <h2 class="co__h">Üye Girişi</h2>
        <p class="muted">Kayıtlı adreslerinizi kullanmak ve siparişlerinizi takip etmek için giriş yapın.</p>
        <form class="co__login" novalidate @submit.prevent="inlineLogin">
          <FormField label="E-posta" for="co-le"><BaseInput id="co-le" v-model="loginForm.email" type="email" autocomplete="email" /></FormField>
          <FormField label="Şifre" for="co-lp"><BaseInput id="co-lp" v-model="loginForm.password" type="password" autocomplete="current-password" /></FormField>
          <p v-if="loginError" class="co__err" role="alert">{{ loginError }}</p>
          <BaseButton type="submit" :loading="loginBusy" icon="user">GİRİŞ YAP</BaseButton>
          <NuxtLink to="/uyelik/sifre" class="co__link">Şifremi unuttum</NuxtLink>
        </form>
      </div>
      <div class="co__auth-box">
        <h2 class="co__h">Üye Olmadan Devam Et</h2>
        <p class="muted">Üyelik oluşturmadan hızlıca sipariş verebilirsiniz. Siparişinizi “Sipariş Takip” sayfasından sorgulayabilirsiniz.</p>
        <BaseButton variant="navy" icon-right="chevron-right" @click="guestMode = true">Misafir Olarak Devam Et</BaseButton>
        <BaseDivider :spacing="22" />
        <p class="muted">Henüz üye değil misiniz?</p>
        <BaseButton variant="outline" to="/uyelik/kayit?redirect=/odeme">Üye Ol</BaseButton>
      </div>
    </section>

    <div v-else class="co__grid">
      <div class="co__main">
        <div class="co__top">
          <span v-if="guestMode && !auth.isLoggedIn" class="co__guest">Misafir olarak devam ediyorsunuz · <button type="button" @click="guestMode = false">Giriş yap</button></span>
          <div class="co__diff"><BaseCheckbox v-model="billingDifferent">Fatura Adresim Farklı</BaseCheckbox></div>
        </div>

        <!-- 3. Kişisel bilgiler -->
        <section id="co-contact" class="co__section">
          <h2 class="co__h">Kişisel Bilgiler</h2>
          <div class="form-grid">
            <FormField label="Ad Soyad" for="co-name" :error="errors.fullName" required><BaseInput id="co-name" v-model="contact.fullName" autocomplete="name" :invalid="!!errors.fullName" /></FormField>
            <FormField label="E-posta" for="co-email" :error="errors.email" required><BaseInput id="co-email" v-model="contact.email" type="email" autocomplete="email" :invalid="!!errors.email" :disabled="auth.isLoggedIn" /></FormField>
            <FormField label="Telefon" for="co-phone" :error="errors.phone" required><BaseInput id="co-phone" v-model="contact.phone" type="tel" autocomplete="tel" placeholder="0555 123 45 67" :invalid="!!errors.phone" /></FormField>
          </div>
        </section>

        <!-- 4. Teslimat adresi -->
        <section class="co__section">
          <h2 class="co__h">Teslimat Adresi</h2>
          <template v-if="auth.isLoggedIn">
            <div v-if="addressesLoading" class="co__loading"><BaseSpinner :size="20" /></div>
            <div v-else class="co__addresses">
              <AddressCard v-for="a in addresses" :key="a.id" :address="a" selectable :selected="a.id === selectedShippingId" :editable="false" @select="selectedShippingId = a.id" />
              <button type="button" class="co__add" @click="openAddressModal('shipping')"><BaseIcon name="house-plus" :size="26" />Adres Ekle</button>
            </div>
          </template>
          <template v-else>
            <AddressCard v-if="guestShipping" :address="{ ...guestShipping, id: 'guest-s' }" :selected="true" :editable="false" />
            <button type="button" class="co__add co__add--wide" @click="openAddressModal('shipping')"><BaseIcon name="house-plus" :size="26" />{{ guestShipping ? 'Adresi Değiştir' : 'Adres Ekle' }}</button>
          </template>
        </section>

        <!-- 5. Fatura adresi -->
        <section v-if="billingDifferent" class="co__section">
          <h2 class="co__h">Fatura Adresi</h2>
          <template v-if="auth.isLoggedIn">
            <div class="co__addresses">
              <AddressCard v-for="a in addresses" :key="a.id" :address="a" selectable :selected="a.id === selectedBillingId" :editable="false" @select="selectedBillingId = a.id" />
              <button type="button" class="co__add" @click="openAddressModal('billing')"><BaseIcon name="house-plus" :size="26" />Adres Ekle</button>
            </div>
          </template>
          <template v-else>
            <AddressCard v-if="guestBilling" :address="{ ...guestBilling, id: 'guest-b' }" :selected="true" :editable="false" />
            <button type="button" class="co__add co__add--wide" @click="openAddressModal('billing')"><BaseIcon name="house-plus" :size="26" />{{ guestBilling ? 'Fatura Adresini Değiştir' : 'Fatura Adresi Ekle' }}</button>
          </template>
        </section>

        <!-- 6. Kargo ve ödeme -->
        <section class="co__section">
          <h2 class="co__h">Kargo Bilgileri</h2>
          <p class="co__note"><BaseIcon name="truck" :size="16" /> Kargo firmalarında yaşanan yoğunluk sebebiyle siparişinizi bekletmemek için farklı bir kargo firması ile gönderi yapılabilmektedir.</p>
          <div class="co__options" role="radiogroup" aria-label="Kargo firması">
            <div v-for="c in CARRIERS" :key="c.id" class="co__opt" :class="{ 'is-selected': carrier === c.id }" @click="carrier = c.id">
              <BaseRadio v-model="carrier" name="carrier" :value="c.id"><span class="sr-only">{{ c.name }}</span></BaseRadio>
              <span class="co__carrier" :class="`co__carrier--${c.id}`">{{ c.name }}</span>
              <em>{{ shippingFee(subtotal - discount, c.fee) === 0 ? 'Ücretsiz' : `${formatPrice(c.fee)} TL` }}</em>
            </div>
          </div>
        </section>
        <section class="co__section">
          <h2 class="co__h">Ödeme Bilgileri</h2>
          <div class="co__options" role="radiogroup" aria-label="Ödeme yöntemi">
            <div class="co__opt" :class="{ 'is-selected': payment === 'kredi-karti' }" @click="payment = 'kredi-karti'">
              <BaseRadio v-model="payment" name="payment" value="kredi-karti"><span class="sr-only">Kredi Kartı</span></BaseRadio>
              <BaseIcon name="card" :size="58" class="co__payicon" />
              <em>Kredi Kartı</em>
            </div>
            <div class="co__opt" :class="{ 'is-selected': payment === 'havale' }" @click="payment = 'havale'">
              <BaseRadio v-model="payment" name="payment" value="havale"><span class="sr-only">Havale</span></BaseRadio>
              <BaseIcon name="bank" :size="58" class="co__payicon" />
              <em>Havale</em>
            </div>
          </div>
          <p v-if="payment === 'kredi-karti'" class="notice notice--warning co__sim">
            <BaseIcon name="alert" :size="18" /> Ödeme simülasyonu: Bu eğitim projesinde kart bilgisi istenmez ve saklanmaz. “Siparişi Tamamla” ile ödeme başarılı kabul edilir.
          </p>
          <p v-if="payment === 'havale'" class="notice notice--warning co__sim">
            <BaseIcon name="alert" :size="18" /> Havale/EFT simülasyonu: Sipariş sonrası örnek banka bilgileri gösterilir; gerçek bir hesap değildir.
          </p>
        </section>

        <section class="co__section">
          <h2 class="co__h">Varsa Notunuz</h2>
          <BaseTextarea v-model="note" placeholder="Varsa Notunuz..." :rows="3" :maxlength="500" />
        </section>

        <!-- 7. Sipariş özeti -->
        <section class="co__section">
          <h2 class="co__h">
            <button type="button" class="co__toggle" :aria-expanded="showItems" @click="showItems = !showItems">
              Sipariş Özeti ({{ cart.count }} ürün) <BaseIcon :name="showItems ? 'chevron-up' : 'chevron-down'" :size="14" />
            </button>
          </h2>
          <ul v-show="showItems" class="co__items">
            <li v-for="l in cart.lines" :key="l.bookId"><img :src="l.book.coverImage" :alt="l.book.title" width="30" height="48"><span>{{ l.book.title }} <small>× {{ l.quantity }}</small></span><strong>{{ formatPrice(l.book.salePrice * l.quantity) }} TL</strong></li>
          </ul>
          <BaseCheckbox v-model="acceptTerms" class="co__terms">
            <NuxtLink to="/on-bilgilendirme-formu" target="_blank">Ön Bilgilendirme Formu</NuxtLink>’nu ve <NuxtLink to="/mesafeli-satis-sozlesmesi" target="_blank">Mesafeli Satış Sözleşmesi</NuxtLink>’ni okudum, onaylıyorum.
          </BaseCheckbox>
        </section>
      </div>

      <CheckoutSummary
        :email="contact.email"
        :subtotal="subtotal"
        :discount="discount"
        :shipping="shipping"
        :payment-label="paymentLabel"
        :can-submit="canSubmit"
        :submitting="submitting"
        @submit="submit"
      >
        <p v-if="missing.length" class="co__missing">Siparişi tamamlamak için: {{ missing.join(', ') }}.</p>
        <p v-if="serverError" class="co__err" role="alert">{{ serverError }}</p>
      </CheckoutSummary>
    </div>

    <AddressFormModal :open="addressModal.open" :address="addressModal.editing" :save-to-account="auth.isLoggedIn" @close="addressModal.open = false" @saved="onAddressSaved" />
  </div>
</template>

<style scoped>
.co__steps { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; padding: 0; margin: 0 0 24px; font-size: 12px; color: #888; }
.co__steps li { display: flex; align-items: center; gap: 6px; padding: 4px 10px 4px 4px; border-radius: 14px; background: var(--grey-bg); }
.co__steps span { width: 20px; height: 20px; border-radius: 50%; background: #ccc; color: #fff; display: grid; place-items: center; font-size: 11px; font-weight: 700; }
.co__steps li.is-done { color: var(--navy-700); background: var(--navy-100); }
.co__steps li.is-done span { background: var(--navy-700); }
.co__auth { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; }
.co__auth-box { border: 1px solid var(--line); border-radius: 8px; padding: 26px; }
.co__login { display: flex; flex-direction: column; gap: 14px; max-width: 380px; }
.co__link { font-size: 12.5px; color: var(--navy-700); }
.co__grid { display: grid; grid-template-columns: minmax(0, 1fr) 350px; gap: 40px; align-items: start; }
.co__top { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
.co__guest { font-size: 12.5px; color: #555; }
.co__guest button { border: 0; background: none; color: var(--navy-700); text-decoration: underline; }
.co__diff { margin-left: auto; border: 1px dashed var(--orange-500); padding: 6px 10px; color: var(--orange-600); }
.co__section { margin-top: 26px; }
.co__h { font-size: 20px; color: var(--navy-700); font-weight: 400; margin-bottom: 16px; }
.co__addresses { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.co__add { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; min-height: 120px; border: 1px solid var(--line); background: #f5f5f5; border-radius: 6px; font-size: 14px; }
.co__add:hover { border-color: var(--navy-600); }
.co__add--wide { width: 100%; margin-top: 10px; }
.co__loading { padding: 20px; }
.co__note { background: #f0f0f0; font-size: 13px; padding: 8px 12px; text-align: center; }
.co__options { display: grid; grid-template-columns: repeat(2, minmax(0, 240px)); gap: 24px; }
.co__opt { display: flex; flex-direction: column; align-items: center; gap: 12px; border: 1px solid var(--line); border-radius: 4px; padding: 18px 10px; cursor: pointer; }
.co__opt.is-selected { border-color: var(--navy-700); box-shadow: 0 0 0 1px var(--navy-700); }
.co__opt em { font-size: 14px; color: #333; }
.co__carrier { font-weight: 800; font-size: 20px; font-style: italic; letter-spacing: -0.5px; }
.co__carrier--yurtici { color: #1f5fa8; }
.co__carrier--aras { color: #d62b3a; }
.co__payicon { color: #333; }
.co__sim { margin-top: 14px; }
.co__toggle { border: 0; background: none; color: inherit; font-size: inherit; display: inline-flex; align-items: center; gap: 8px; padding: 0; }
.co__items { list-style: none; padding: 0; margin: 0 0 16px; }
.co__items li { display: grid; grid-template-columns: 30px 1fr auto; gap: 10px; align-items: center; padding: 6px 0; border-bottom: 1px solid var(--line); font-size: 13px; }
.co__terms { font-size: 13px; }
.co__terms a { color: var(--navy-700); text-decoration: underline; }
.co__missing { font-size: 12px; color: #8a5300; margin: -6px 0 12px; }
.co__err { color: var(--red-500); font-size: 13px; }
@media (max-width: 1000px) { .co__grid { grid-template-columns: 1fr; } .co__auth { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .co__addresses, .co__options { grid-template-columns: 1fr 1fr; gap: 10px; } }
</style>
