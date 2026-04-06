'use client'

import { motion } from 'framer-motion'
import { trustItems } from '@/data/categories'

export default function TrustBadges() {
  return (
    <section className="bg-white py-14 px-4 sm:px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-[20px] font-extrabold text-slate-900">
            Mengapa <span className="text-indigo-500">KaMar Store?</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-start gap-3.5 p-5 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-50 transition-all cursor-default"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: item.bgColor }}
              >
                {item.emoji}
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-900 mb-1">{item.title}</p>
                <p className="text-[12px] text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
