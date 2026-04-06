'use client'

import { motion } from 'framer-motion'
import { Download, MessageCircle } from 'lucide-react'
import { quickTabs } from '@/data/categories'
import { buildWALink } from '@/lib/utils'

interface DashboardHeroProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const stats = [
  { label: 'Total Produk', value: '12', sub: '+3 produk baru', up: true, icon: '📦' },
  { label: 'Rating Rata-rata', value: '4.9★', sub: '2.413 ulasan', up: true, icon: '⭐' },
  { label: 'Total Terjual', value: '4.2K+', sub: '+18% bulan ini', up: true, icon: '🛒' },
  { label: 'Harga Mulai', value: '18rb', sub: 's/d Rp 499.000', up: false, icon: '💰' },
]

export default function DashboardHero({ activeTab, onTabChange }: DashboardHeroProps) {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 pt-8 pb-0">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">

        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-dot" />
              <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-widest">
                Dashboard Toko · Live
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Semua Produk KaMar Store
            </h1>
            <p className="text-[13px] text-slate-500 mt-1">
              12 produk aktif · Terakhir diperbarui hari ini
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex gap-2 flex-wrap"
          >
            <a
              href={buildWALink('Halo, saya ingin info katalog lengkap KaMar Store')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-[9px] bg-white/10 border border-white/15 text-white text-[12px] font-bold hover:bg-white/18 transition-all"
            >
              <Download size={13} />
              Unduh Katalog
            </a>
            <a
              href={buildWALink('Halo KaMar Store! Saya tertarik dengan produk kalian')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-[9px] bg-indigo-500 text-white text-[12px] font-bold hover:bg-indigo-400 hover:-translate-y-px hover:shadow-lg hover:shadow-indigo-500/40 transition-all"
            >
              <MessageCircle size={13} />
              Hubungi Kami
            </a>
          </motion.div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
              className="relative bg-white/7 border border-white/10 rounded-xl px-4 py-4 overflow-hidden hover:bg-white/11 hover:-translate-y-0.5 transition-all cursor-default"
            >
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
                {s.label}
              </p>
              <p className="text-[22px] font-extrabold text-white mb-1">{s.value}</p>
              <p className={`text-[11px] font-medium ${s.up ? 'text-green-400' : 'text-slate-500'}`}>
                {s.up ? '↑ ' : ''}{s.sub}
              </p>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-3xl opacity-20 pointer-events-none">
                {s.icon}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Quick filter tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-0 scrollbar-none">
          {quickTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-t-[10px] text-[12px] font-bold border-b-[3px] whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-indigo-600 border-indigo-500'
                  : 'bg-white/8 text-slate-400 border-transparent hover:bg-white/14 hover:text-white'
              }`}
            >
              {tab.icon && <span className="mr-1">{tab.icon}</span>}
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
