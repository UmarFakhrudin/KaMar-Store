'use client'

import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { Product, ViewMode } from '@/types'
import { formatRupiah, buildWALink, buildOrderMessage, formatSoldCount } from '@/lib/utils'
import { getDiscountPercent } from '@/data/products'

const WA_ICON = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const CART_ICON = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
)

const CHECK_ICON = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

function BadgeLabel({ badge }: { badge: string }) {
  const cls =
    badge.includes('Promo') ? 'bg-yellow-100 text-yellow-800' :
    badge.includes('Terlaris') ? 'bg-violet-100 text-violet-800' :
    badge === 'Baru' || badge.includes('Baru') ? 'bg-emerald-100 text-emerald-800' :
    'bg-red-100 text-red-800'
  return (
    <span className={`absolute top-2 left-2 text-[9px] font-extrabold px-2 py-0.5 rounded-full ${cls}`}>
      {badge}
    </span>
  )
}

interface ProductCardProps {
  product: Product
  viewMode: ViewMode
  inCart: boolean
  wishlisted: boolean
  onAddToCart: (p: Product) => void
  onToggleWish: (p: Product) => void
}

export default function ProductCard({
  product, viewMode, inCart, wishlisted, onAddToCart, onToggleWish,
}: ProductCardProps) {
  const pct = getDiscountPercent(product)
  const displayPrice = product.discountPrice ?? product.singlePrice ?? 0
  const isList = viewMode === 'list'
  const stockLow = product.stock <= 20 && product.stock < 99
  const soldStr = formatSoldCount(product.sold)

  return (
    <div
      className={`group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-indigo-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 ${
        isList ? 'flex flex-row' : 'flex flex-col'
      }`}
    >
      {/* Image area */}
      <div
        className={`relative overflow-hidden flex-shrink-0 ${
          isList ? 'w-[90px] h-[90px] rounded-l-xl' : 'h-[160px]'
        } ${product.bgClass}`}
      >
        <div
          className={`product-img-hover w-full h-full flex items-center justify-center ${
            isList ? 'text-4xl' : 'text-6xl'
          }`}
        >
          {product.emoji}
        </div>
        {product.badge && <BadgeLabel badge={product.badge} />}
        {pct && !isList && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-md">
            -{pct}%
          </span>
        )}
        <button
          onClick={() => onToggleWish(product)}
          className={`absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white/90 border-none flex items-center justify-center transition-all hover:scale-110 ${
            wishlisted ? 'text-red-500' : 'text-slate-300 hover:text-red-400'
          }`}
        >
          <Heart size={13} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Body */}
      <div className={`flex flex-col ${isList ? 'flex-1 p-3' : 'p-3'}`}>
        <p className="text-[9px] font-bold text-indigo-500 uppercase tracking-wider mb-0.5">
          {product.catLabel}
        </p>
        <p className="text-[13px] font-bold text-slate-900 leading-snug mb-1 line-clamp-2">
          {product.name}
        </p>
        {isList && (
          <p className="text-[11px] text-slate-400 leading-relaxed mb-2 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[1,2,3,4,5].map((s) => (
            <span key={s} className={`text-[10px] ${s <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-slate-200'}`}>★</span>
          ))}
          <span className="text-[9px] text-slate-400 ml-0.5">
            {product.rating} ({product.reviewCount}) · {soldStr} terjual
          </span>
        </div>

        {/* Stock warning */}
        {stockLow && (
          <p className="text-[9px] font-bold text-amber-600 mb-1">
            ⚠ Sisa {product.stock} stok!
          </p>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-2.5 mt-auto">
          {product.discountPrice && product.originalPrice ? (
            <>
              <span className="text-[10px] text-slate-400 line-through">
                Rp {formatRupiah(product.originalPrice)}
              </span>
              <span className="text-[17px] font-extrabold text-slate-900">
                Rp {formatRupiah(product.discountPrice)}
              </span>
            </>
          ) : (
            <span className="text-[17px] font-extrabold text-indigo-600">
              Rp {formatRupiah(displayPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-1.5">
          <a
            href={buildWALink(buildOrderMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-green-500 text-white text-[11px] font-bold hover:bg-green-600 hover:-translate-y-px transition-all"
          >
            {WA_ICON}
            Pesan WA
          </a>
          <button
            onClick={() => onAddToCart(product)}
            className={`flex items-center gap-1 py-2 px-3 rounded-lg border text-[11px] font-bold transition-all hover:-translate-y-px ${
              inCart
                ? 'bg-indigo-50 border-indigo-300 text-indigo-600'
                : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50'
            }`}
          >
            {inCart ? CHECK_ICON : CART_ICON}
            {inCart ? 'Added' : '+Keranjang'}
          </button>
        </div>
      </div>
    </div>
  )
}
