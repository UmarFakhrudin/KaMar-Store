'use client'

import { X } from 'lucide-react'
import { Product } from '@/types'
import { formatRupiah } from '@/lib/utils'
import { getProductPrice } from '@/data/products'

interface WishlistSidebarProps {
  wishlistProducts: Product[]
  onRemove: (id: number) => void
}

export default function WishlistSidebar({ wishlistProducts, onRemove }: WishlistSidebarProps) {
  if (wishlistProducts.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-2xl mb-1.5">💝</p>
        <p className="text-[12px] text-slate-400 font-semibold">Belum ada wishlist</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-0">
      {wishlistProducts.map((p) => (
        <div key={p.id} className="flex items-center gap-2 py-2 border-b border-slate-100 last:border-none">
          <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-[18px] flex-shrink-0">
            {p.emoji}
          </div>
          <p className="flex-1 text-[11px] font-bold text-slate-800 leading-snug min-w-0">
            {p.name.length > 26 ? p.name.slice(0, 26) + '…' : p.name}
          </p>
          <p className="text-[11px] text-indigo-600 font-bold flex-shrink-0">
            Rp {formatRupiah(getProductPrice(p))}
          </p>
          <button
            onClick={() => onRemove(p.id)}
            className="text-slate-300 hover:text-red-400 transition-colors flex-shrink-0"
          >
            <X size={12} />
          </button>
        </div>
      ))}
    </div>
  )
}
