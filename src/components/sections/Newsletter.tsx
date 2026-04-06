'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'
import { ToastType } from '@/types'

export default function Newsletter({ onNotify }: { onNotify: (msg: string, type?: ToastType) => void }) {
  const [email, setEmail] = useState('')

  const handleSubmit = () => {
    if (!email || !email.includes('@')) {
      onNotify('⚠ Masukkan alamat email yang valid', 'error')
      return
    }
    onNotify('🎉 Berhasil daftar! Cek email untuk diskon 10%', 'success')
    setEmail('')
  }

  return (
    <section className="bg-white py-14 px-4 sm:px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-xl mx-auto">
          <p className="text-4xl mb-3">📬</p>
          <h2 className="text-[22px] font-extrabold text-slate-900 mb-2">
            Dapatkan Info Promo Terbaru
          </h2>
          <p className="text-[13px] text-slate-500 mb-6">
            Daftarkan email kamu dan dapatkan diskon{' '}
            <span className="font-bold text-indigo-500">10%</span>{' '}
            untuk pembelian pertama!
          </p>
          <div className="flex gap-2.5 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="email@kamu.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-[13px] text-slate-800 bg-slate-50 outline-none focus:border-indigo-400 focus:bg-white transition-all placeholder:text-slate-400"
            />
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 text-white text-[13px] font-bold hover:bg-indigo-600 hover:-translate-y-px hover:shadow-lg hover:shadow-indigo-200 transition-all"
            >
              <Send size={13} />
              Daftar
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
