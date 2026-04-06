'use client'

import { useState, useMemo } from 'react'
import { LayoutGrid, List, Columns2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from '@/components/ui/ProductCard'
import { products, getProductPrice } from '@/data/products'
import { Product, ViewMode, SortOption, CartItem } from '@/types'

interface ProductGridProps {
  activeTab: string
  searchQuery: string
  cart: CartItem[]
  wishlist: number[]
  onAddToCart: (product: Product) => void
  onToggleWish: (product: Product) => void
  isInCart: (id: number) => boolean
  isWishlisted: (id: number) => boolean
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: '', label: 'Urutkan' },
  { value: 'pa', label: 'Harga Terendah' },
  { value: 'pd', label: 'Harga Tertinggi' },
  { value: 'rt', label: 'Rating Terbaik' },
  { value: 'sl', label: 'Terlaris' },
  { value: 'dc', label: 'Diskon Terbesar' },
]

export default function ProductGrid({
  activeTab,
  searchQuery,
  onAddToCart,
  onToggleWish,
  isInCart,
  isWishlisted,
}: ProductGridProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('g4')
  const [sortBy, setSortBy] = useState<SortOption>('')

  const filtered = useMemo(() => {
    let list = [...products]

    // Tab filter
    if (activeTab === 'digital') list = list.filter((p) => p.cat === 'digital')
    else if (activeTab === 'cetak') list = list.filter((p) => p.cat === 'cetak')
    else if (activeTab === 'desain') list = list.filter((p) => p.cat === 'desain')
    else if (activeTab === 'aksesori') list = list.filter((p) => p.cat === 'aksesori')
    else if (activeTab === 'bundling') list = list.filter((p) => p.cat === 'bundling')
    else if (activeTab === 'flash') list = list.filter((p) => p.discountPrice && p.originalPrice)
    else if (activeTab === 'terlaris') list = [...list].sort((a, b) => b.sold - a.sold)
    else if (activeTab === 'baru') list = list.filter((p) => p.isNew)

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.catLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    // Sort
    if (sortBy === 'pa') list = [...list].sort((a, b) => getProductPrice(a) - getProductPrice(b))
    else if (sortBy === 'pd') list = [...list].sort((a, b) => getProductPrice(b) - getProductPrice(a))
    else if (sortBy === 'rt') list = [...list].sort((a, b) => b.rating - a.rating)
    else if (sortBy === 'sl') list = [...list].sort((a, b) => b.sold - a.sold)
    else if (sortBy === 'dc') {
      list = [...list].sort((a, b) => {
        const da = a.originalPrice && a.discountPrice ? Math.round((1 - a.discountPrice / a.originalPrice) * 100) : 0
        const db = b.originalPrice && b.discountPrice ? Math.round((1 - b.discountPrice / b.originalPrice) * 100) : 0
        return db - da
      })
    }

    return list
  }, [activeTab, searchQuery, sortBy])

  const gridClass = {
    g4: 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4',
    g3: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3',
    list: 'grid-cols-1',
  }[viewMode]

  const ViewBtn = ({ mode, icon }: { mode: ViewMode; icon: React.ReactNode }) => (
    <button
      onClick={() => setViewMode(mode)}
      className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
        viewMode === mode
          ? 'bg-indigo-50 border-indigo-300 text-indigo-600'
          : 'bg-white border-slate-200 text-slate-400 hover:border-indigo-300 hover:text-indigo-500'
      }`}
    >
      {icon}
    </button>
  )

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-extrabold text-slate-900">Semua Produk</span>
          <span className="bg-indigo-50 text-indigo-600 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
            {filtered.length} produk
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ViewBtn mode="g4" icon={<LayoutGrid size={13} />} />
          <ViewBtn mode="g3" icon={<Columns2 size={13} />} />
          <ViewBtn mode="list" icon={<List size={13} />} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-8 px-3 rounded-lg border border-slate-200 text-[12px] text-slate-600 bg-white outline-none cursor-pointer hover:border-indigo-300 transition-colors"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-4xl mb-3">😔</p>
          <p className="text-[14px] font-semibold">Produk tidak ditemukan.</p>
          <p className="text-[12px] mt-1">Coba kata kunci atau filter lain.</p>
        </div>
      ) : (
        <motion.div layout className={`grid gap-3.5 ${gridClass}`}>
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <ProductCard
                  product={product}
                  viewMode={viewMode}
                  inCart={isInCart(product.id)}
                  wishlisted={isWishlisted(product.id)}
                  onAddToCart={onAddToCart}
                  onToggleWish={onToggleWish}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
