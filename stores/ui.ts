import { defineStore } from 'pinia'
import type { ToastMessage } from '~/types/ui'

interface ConfirmState {
  open: boolean
  title: string
  message: string
  confirmText: string
  danger: boolean
  resolve: ((v: boolean) => void) | null
}

/** Arayüz durumu: çekmeceler, modallar, bildirimler, onay penceresi */
export const useUiStore = defineStore('ui', {
  state: () => ({
    categoryDrawerOpen: false,
    loginModalOpen: false,
    loginModalReason: '' as string,
    miniCartOpen: false,
    lightboxSrc: null as string | null,
    lightboxAlt: '',
    toasts: [] as ToastMessage[],
    confirm: { open: false, title: '', message: '', confirmText: 'Onayla', danger: false, resolve: null } as ConfirmState,
    nextToastId: 1
  }),
  actions: {
    openLogin(reason = '') {
      this.loginModalReason = reason
      this.loginModalOpen = true
    },
    closeLogin() {
      this.loginModalOpen = false
      this.loginModalReason = ''
    },
    toggleDrawer(v?: boolean) {
      this.categoryDrawerOpen = v ?? !this.categoryDrawerOpen
    },
    openLightbox(src: string, alt: string) {
      this.lightboxSrc = src
      this.lightboxAlt = alt
    },
    closeLightbox() {
      this.lightboxSrc = null
    },
    pushToast(t: Omit<ToastMessage, 'id' | 'timeout'> & { timeout?: number }) {
      const id = this.nextToastId++
      const toast: ToastMessage = { id, timeout: t.timeout ?? 3500, ...t }
      this.toasts.push(toast)
      if (import.meta.client && toast.timeout > 0) setTimeout(() => this.dismissToast(id), toast.timeout)
      return id
    },
    dismissToast(id: number) {
      this.toasts = this.toasts.filter((t) => t.id !== id)
    },
    /** Promise döndüren onay penceresi: `if (await ui.ask({...}))` */
    ask(opts: { title: string; message: string; confirmText?: string; danger?: boolean }): Promise<boolean> {
      return new Promise((resolve) => {
        this.confirm = { open: true, title: opts.title, message: opts.message, confirmText: opts.confirmText ?? 'Onayla', danger: opts.danger ?? false, resolve }
      })
    },
    answer(v: boolean) {
      this.confirm.resolve?.(v)
      this.confirm = { ...this.confirm, open: false, resolve: null }
    }
  }
})
