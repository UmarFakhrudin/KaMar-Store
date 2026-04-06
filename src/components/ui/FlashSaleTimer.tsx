'use client'

import { useState, useEffect } from 'react'
import { Zap } from 'lucide-react'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function FlashSaleTimer() {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 })

  useEffect(() => {
    const calc = () => {
      const now = new Date()
      const end = new Date()
      end.setHours(23, 59, 59, 0)
      const diff = Math.max(0, end.getTime() - now.getTime())
      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="bg-gradient-to-br from-red-900 to-red-800 rounded-xl p-4 text-center">
      <h4 className="flex items-center justify-center gap-1.5 text-[13px] font-extrabold text-white mb-3">
        <Zap size={13} className="text-yellow-300" />
        Flash Sale Berakhir
      </h4>
      <div className="flex gap-2 justify-center">
        {[
          { n: pad(timeLeft.h), l: 'JAM' },
          { n: pad(timeLeft.m), l: 'MIN' },
          { n: pad(timeLeft.s), l: 'DET' },
        ].map(({ n, l }) => (
          <div key={l} className="bg-black/25 rounded-lg px-3 py-2 min-w-[50px] text-center">
            <p className="text-[20px] font-extrabold text-white leading-none">{n}</p>
            <p className="text-[9px] text-red-300 uppercase mt-1">{l}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
