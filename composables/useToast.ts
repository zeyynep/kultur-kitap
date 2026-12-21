/** Toast bildirimleri */
export function useToast() {
  const ui = useUiStore()
  return {
    success: (message: string, extra: { actionLabel?: string; actionTo?: string } = {}) => ui.pushToast({ type: 'success', message, ...extra }),
    error: (message: string) => ui.pushToast({ type: 'error', message, timeout: 5000 }),
    info: (message: string, extra: { actionLabel?: string; actionTo?: string; timeout?: number } = {}) => ui.pushToast({ type: 'info', message, ...extra }),
    warning: (message: string) => ui.pushToast({ type: 'warning', message, timeout: 5000 }),
    dismiss: (id: number) => ui.dismissToast(id)
  }
}
