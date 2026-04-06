'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import TickerBanner from '@/components/sections/TickerBanner'
import DashboardHero from '@/components/sections/DashboardHero'
import ProductGrid from '@/components/sections/ProductGrid'
import Sidebar from '@/components/sections/Sidebar'
import TrustBadges from '@/components/sections/TrustBadges'
import Testimonials from '@/components/sections/Testimonials'
import Newsletter from '@/components/sections/Newsletter'
import Toast from '@/components/ui/Toast'
import { useCart } from '@/hooks/useCart'
import { useWishlist } from '@/hooks/useWishlist'
import { useToast } from '@/hooks/useToast'
import { Product } from '@/types'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('semua')

  const { cart, addToCart, removeFromCart, changeQty, clearCart, isInCart, subtotal, shippingCost, total, totalItems } = useCart()
  const { wishlist, toggle: toggleWish, isWishlisted, remove: removeWish, count: wishCount } = useWishlist()
  const { toasts, notify } = useToast()

  const handleAddToCart = (product: Product) => {
    const alreadyIn = isInCart(product.id)
    addToCart(product)
    notify(alreadyIn ? `🛒 Qty +1: ${product.name.slice(0, 24)}…` : '🛒 Ditambahkan ke keranjang!', 'success')
  }

  const handleToggleWish = (product: Product) => {
    const wasWishlisted = isWishlisted(product.id)
    toggleWish(product.id)
    notify(wasWishlisted ? 'Dihapus dari wishlist' : '✨ Ditambahkan ke wishlist!', wasWishlisted ? 'error' : 'info')
  }

  const handleRemoveCart = (id: number) => {
    removeFromCart(id)
    notify('Item dihapus dari keranjang', 'error')
  }

  const handleClearCart = () => {
    clearCart()
    notify('Keranjang dikosongkan', 'error')
  }

  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalItems}
        wishCount={wishCount}
      />

      <DashboardHero activeTab={activeTab} onTabChange={setActiveTab} />

      <TickerBanner />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex gap-6 items-start">
          {/* Products */}
          <div className="flex-1 min-w-0">
            <ProductGrid
              activeTab={activeTab}
              searchQuery={searchQuery}
              cart={cart}
              wishlist={wishlist}
              onAddToCart={handleAddToCart}
              onToggleWish={handleToggleWish}
              isInCart={isInCart}
              isWishlisted={isWishlisted}
            />
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block w-[300px] flex-shrink-0">
            <Sidebar
              cart={cart}
              wishlist={wishlist}
              subtotal={subtotal}
              shippingCost={shippingCost}
              total={total}
              onChangeQty={changeQty}
              onRemoveCart={handleRemoveCart}
              onClearCart={handleClearCart}
              onRemoveWish={removeWish}
              onNotify={notify}
            />
          </div>
        </div>
      </main>

      <TrustBadges />
      <Testimonials />
      <Newsletter onNotify={notify} />
      <Footer />

      <Toast toasts={toasts} />
    </>
  )
}
