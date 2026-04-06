'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ToastMessage } from '@/types'

const colors = {
  success: 'bg-green-600',
  info: 'bg-indigo-600',
  error: 'bg-red-600',
}

export default function Toast({ toasts }: { toasts: ToastMessage[] }) {
  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={`${colors[t.type]} text-white text-[12px] font-semibold px-4 py-3 rounded-xl shadow-2xl max-w-[280px] pointer-events-auto`}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
