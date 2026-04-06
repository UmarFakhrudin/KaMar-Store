'use client'

import { useState, useCallback } from 'react'
import { CartItem, Product } from '@/types'
import { getProductPrice } from '@/data/products'
import { FREE_SHIPPING_MIN, SHIPPING_COST } from '@/lib/utils'

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = useCallback((product: Product) => {
    const price = getProductPrice(product)
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [
        ...prev,
        { id: product.id, name: product.name, emoji: product.emoji, price, qty: 1 },
      ]
    })
  }, [])

  const removeFromCart = useCallback((id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const changeQty = useCallback((id: number, delta: number) => {
    setCart((prev) => {
      const item = prev.find((i) => i.id === id)
      if (!item) return prev
      if (item.qty + delta <= 0) return prev.filter((i) => i.id !== id)
      return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
    })
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const isInCart = useCallback(
    (id: number) => cart.some((item) => item.id === id),
    [cart]
  )

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shippingCost = subtotal >= FREE_SHIPPING_MIN ? 0 : cart.length > 0 ? SHIPPING_COST : 0
  const total = subtotal + shippingCost
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)

  return {
    cart,
    addToCart,
    removeFromCart,
    changeQty,
    clearCart,
    isInCart,
    subtotal,
    shippingCost,
    total,
    totalItems,
  }
}
