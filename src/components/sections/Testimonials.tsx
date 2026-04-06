'use client'

import { motion } from 'framer-motion'
import { testimonials } from '@/data/categories'
import { getInitials } from '@/lib/utils'

const ratingData = [
  [5, 78], [4, 15], [3, 5], [2, 1], [1, 1],
]

export default function Testimonials() {
  return (
    <section className="py-14 px-4 sm:px-6 bg-slate-50">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-[20px] font-extrabold text-slate-900">
            Ulasan <span className="text-indigo-500">Pelanggan</span>
          </h2>
          <span className="text-[12px] text-indigo-500 font-semibold cursor-pointer hover:text-indigo-700">
            Lihat semua →
          </span>
        </div>

        {/* Summary bar */}
        <div className="bg-gradient-to-br from-indigo-950 to-violet-900 rounded-xl p-5 flex flex-col sm:flex-row items-center gap-6 mb-6">
          <div className="text-center px-6 sm:border-r border-white/10 flex-shrink-0">
            <p className="text-[42px] font-extrabold text-white leading-none">4.9</p>
            <div className="flex justify-center gap-0.5 my-1.5">
              {[1,2,3,4,5].map((s) => (
                <span key={s} className="text-yellow-300 text-base">★</span>
              ))}
            </div>
            <p className="text-[11px] text-slate-500">dari 2.413 ulasan</p>
          </div>
          <div className="flex-1 w-full">
            {ratingData.map(([star, pct]) => (
              <div key={star} className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] text-slate-400 w-3">{star}</span>
                <span className="text-yellow-300 text-[11px]">★</span>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-300 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 w-7">{pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50 transition-all"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-extrabold flex-shrink-0"
                  style={{ background: t.avatarBg, color: t.avatarColor }}
                >
                  {getInitials(t.name)}
                </div>
                <div>
                  <p className="text-[13px] font-bold text-slate-900">{t.name}</p>
                  <p className="text-[11px] text-slate-400">{t.location} · {t.date}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-2">
                {[1,2,3,4,5].map((s) => (
                  <span key={s} className={`text-[12px] ${s <= t.rating ? 'text-yellow-400' : 'text-slate-200'}`}>
                    ★
                  </span>
                ))}
              </div>
              <p className="text-[12px] text-slate-600 leading-relaxed italic">
                &ldquo;{t.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
