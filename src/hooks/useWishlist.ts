'use client'

import { useState, useCallback } from 'react'

export function useWishlist() {
  const [wishlist, setWishlist] = useState<number[]>([])

  const toggle = useCallback((id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((wid) => wid !== id) : [...prev, id]
    )
  }, [])

  const isWishlisted = useCallback(
    (id: number) => wishlist.includes(id),
    [wishlist]
  )

  const remove = useCallback((id: number) => {
    setWishlist((prev) => prev.filter((wid) => wid !== id))
  }, [])

  return { wishlist, toggle, isWishlisted, remove, count: wishlist.length }
}
