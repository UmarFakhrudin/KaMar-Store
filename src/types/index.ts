export interface Product {
  id: number
  name: string
  cat: string
  catLabel: string
  emoji: string
  bgClass: string
  originalPrice: number | null
  discountPrice: number | null
  singlePrice?: number
  badge: string | null
  rating: number
  reviewCount: number
  stock: number
  sold: number
  isNew: boolean
  description: string
}

export interface CartItem {
  id: number
  name: string
  emoji: string
  price: number
  qty: number
}

export interface Category {
  id: string
  label: string
  emoji: string
  bgColor: string
  count: number
}

export interface QuickTab {
  id: string
  label: string
  icon?: string
}

export interface Testimonial {
  name: string
  location: string
  rating: number
  text: string
  date: string
  avatarBg: string
  avatarColor: string
}

export interface TrustItem {
  emoji: string
  bgColor: string
  title: string
  description: string
}

export type ViewMode = 'g4' | 'g3' | 'list'
export type SortOption = '' | 'pa' | 'pd' | 'rt' | 'sl' | 'dc'
export type ToastType = 'success' | 'info' | 'error'

export interface ToastMessage {
  id: string
  message: string
  type: ToastType
}
