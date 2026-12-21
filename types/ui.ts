/** Arayüze özgü tipler */

export type IconName =
  | 'search' | 'user' | 'basket' | 'menu' | 'close' | 'heart' | 'heart-filled' | 'chevron-left' | 'chevron-right'
  | 'chevron-down' | 'chevron-up' | 'arrow-right' | 'arrow-up' | 'arrow-down' | 'home' | 'trash' | 'plus' | 'minus'
  | 'check' | 'eye' | 'eye-off' | 'lock' | 'copy' | 'sliders' | 'truck' | 'gift' | 'question' | 'facebook' | 'x'
  | 'linkedin' | 'instagram' | 'youtube' | 'spotify' | 'phone' | 'mail' | 'map-pin' | 'book' | 'info' | 'alert'
  | 'edit' | 'logout' | 'box' | 'star' | 'tag' | 'grid' | 'users' | 'file' | 'house-plus' | 'card' | 'bank' | 'double-right'

export type ButtonVariant = 'primary' | 'navy' | 'grey' | 'outline' | 'ghost' | 'danger' | 'link'

export interface ToastMessage {
  id: number
  type: 'success' | 'error' | 'info' | 'warning'
  message: string
  actionLabel?: string
  actionTo?: string
  timeout: number
}

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface BreadcrumbItem {
  label: string
  to?: string
}
