'use client'

import { CartItem } from '@/types'
import { products } from '@/data/products'
import CartSidebar from '@/components/ui/CartSidebar'
import WishlistSidebar from '@/components/ui/WishlistSidebar'
import FlashSaleTimer from '@/components/ui/FlashSaleTimer'
import { MessageCircle, Copy } from 'lucide-react'
import { buildWALink, formatRupiah } from '@/lib/utils'
import { ToastType } from '@/types'

interface SidebarProps {
  cart: CartItem[]
  wishlist: number[]
  subtotal: number
  shippingCost: number
  total: number
  onChangeQty: (id: number, delta: number) => void
  onRemoveCart: (id: number) => void
  onClearCart: () => void
  onRemoveWish: (id: number) => void
  onNotify: (msg: string, type?: ToastType) => void
}

const storeStats = [
  { label: 'Stok Tersedia', value: '10 produk', color: 'text-green-600' },
  { label: 'Stok Terbatas', value: '2 produk', color: 'text-amber-600' },
  { label: 'Sedang Promo', value: '7 produk', color: 'text-red-500' },
  { label: 'Produk Baru', value: '3 produk', color: 'text-indigo-600' },
  { label: 'Total Terjual', value: '4.272 item', color: 'text-slate-800' },
  { label: 'Rating Toko', value: '⭐ 4.9 / 5.0', color: 'text-amber-600' },
]

export default function Sidebar({
  cart, wishlist, subtotal, shippingCost, total,
  onChangeQty, onRemoveCart, onClearCart, onRemoveWish, onNotify,
}: SidebarProps) {
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id))

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('KAMAR15').catch(() => {})
    onNotify('📋 Kode KAMAR15 berhasil disalin!', 'info')
  }

  return (
    <div className="flex flex-col gap-4">

      {/* Flash Sale Timer */}
      <FlashSaleTimer />

      {/* Cart */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-extrabold text-slate-900">🛒 Keranjang</h3>
          {cart.length > 0 && (
            <button
              onClick={onClearCart}
              className="text-[11px] text-red-400 font-semibold hover:text-red-600 transition-colors"
            >
              Kosongkan
            </button>
          )}
        </div>
        <CartSidebar
          cart={cart}
          subtotal={subtotal}
          shippingCost={shippingCost}
          total={total}
          onChangeQty={onChangeQty}
          onRemoveCart={onRemoveCart}
        />
      </div>

      {/* Promo Code */}
      <div className="bg-gradient-to-br from-indigo-950 to-violet-900 rounded-xl p-4 text-center">
        <h4 className="text-[13px] font-extrabold text-white mb-1.5">🎉 Kode Promo Eksklusif</h4>
        <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
          Hemat ekstra 15% untuk semua produk digital!
        </p>
        <div className="bg-white/10 border border-indigo-400/30 border-dashed rounded-lg py-2 px-4 text-[18px] font-extrabold text-indigo-300 tracking-[4px] mb-3">
          KAMAR15
        </div>
        <button
          onClick={handleCopyCode}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-indigo-500 text-white text-[12px] font-bold hover:bg-indigo-400 transition-colors"
        >
          <Copy size={12} />
          Salin Kode Promo
        </button>
      </div>

      {/* Wishlist */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-extrabold text-slate-900">❤ Wishlist</h3>
          <span className="text-[11px] text-slate-400 font-medium">{wishlist.length} item</span>
        </div>
        <WishlistSidebar
          wishlistProducts={wishlistProducts}
          onRemove={onRemoveWish}
        />
      </div>

      {/* Store Stats */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <h3 className="text-[13px] font-extrabold text-slate-900 mb-3">📊 Statistik Toko</h3>
        <div className="flex flex-col gap-2.5">
          {storeStats.map((stat) => (
            <div key={stat.label} className="flex items-center justify-between">
              <span className="text-[12px] text-slate-500">{stat.label}</span>
              <span className={`text-[12px] font-bold ${stat.color}`}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <h3 className="text-[13px] font-extrabold text-slate-900 mb-2">📞 Hubungi Kami</h3>
        <p className="text-[12px] text-slate-500 leading-relaxed mb-3">
          Butuh bantuan atau mau custom order? Tim kami siap 24 jam!
        </p>
        <a
          href={buildWALink('Halo KaMar Store! Saya butuh bantuan')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-green-500 text-white text-[12px] font-bold hover:bg-green-600 hover:-translate-y-px hover:shadow-md hover:shadow-green-200 transition-all"
        >
          <MessageCircle size={13} />
          Chat WhatsApp Sekarang
        </a>
      </div>
    </div>
  )
}
