import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const WA_NUMBER = '6289676668137'
export const STORE_NAME = 'KaMar Store'
export const FREE_SHIPPING_MIN = 200000
export const SHIPPING_COST = 15000

export function formatRupiah(amount: number): string {
  return amount.toLocaleString('id-ID')
}

export function buildWALink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
}

export function buildOrderMessage(productName: string): string {
  return `Halo, saya mau pesan ${productName} dari ${STORE_NAME}`
}

export function buildCheckoutMessage(
  items: { name: string; qty: number; price: number }[],
  total: number
): string {
  const lines = items
    .map((i) => `• ${i.name} (×${i.qty}) → Rp ${formatRupiah(i.price * i.qty)}`)
    .join('\n')
  return `Halo ${STORE_NAME}! Saya ingin checkout:\n\n${lines}\n\nSubtotal: Rp ${formatRupiah(total)}\n\nMohon konfirmasi. Terima kasih!`
}

export function formatSoldCount(sold: number): string {
  return sold > 999 ? `${(sold / 1000).toFixed(1)}rb` : String(sold)
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}
