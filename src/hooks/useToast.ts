'use client'

import { useState, useCallback } from 'react'
import { ToastMessage, ToastType } from '@/types'

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const notify = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 2800)
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return { toasts, notify, dismiss }
}
