'use client'

import { Search, ShoppingBag, Heart, MessageCircle } from 'lucide-react'
import { buildWALink } from '@/lib/utils'

interface NavbarProps {
  searchQuery: string
  onSearchChange: (q: string) => void
  cartCount: number
  wishCount: number
}

export default function Navbar({ searchQuery, onSearchChange, cartCount, wishCount }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white/93 backdrop-blur-lg border-b border-slate-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">

        {/* Brand */}
        <a href="#" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-extrabold text-base">
            K
          </div>
          <span className="text-[15px] font-extrabold text-slate-900 hidden sm:block">
            KaMar <span className="text-indigo-500">Store</span>
          </span>
        </a>

        {/* Search */}
        <div className="flex-1 max-w-xs flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-[7px] focus-within:border-indigo-400 focus-within:bg-white transition-all">
          <Search size={13} className="text-slate-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Cari produk..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-transparent text-[13px] text-slate-800 outline-none w-full placeholder:text-slate-400"
          />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 ml-auto">

          {/* Nav links - desktop */}
          <div className="hidden md:flex items-center gap-1">
            {['Beranda', 'Produk', 'Tentang'].map((link) => (
              <a
                key={link}
                href="#"
                className="px-3 py-2 rounded-lg text-[13px] font-medium text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Wishlist */}
          <button className="relative w-9 h-9 rounded-[9px] flex items-center justify-center bg-slate-50 border border-slate-200 text-slate-500 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-all">
            <Heart size={15} />
            {wishCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center border-2 border-white">
                {wishCount > 9 ? '9+' : wishCount}
              </span>
            )}
          </button>

          {/* Cart */}
          <button className="relative w-9 h-9 rounded-[9px] flex items-center justify-center bg-slate-50 border border-slate-200 text-slate-500 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-all">
            <ShoppingBag size={15} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center border-2 border-white">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>

          {/* WA CTA */}
          <a
            href={buildWALink('Halo KaMar Store, saya ingin bertanya!')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-[9px] bg-indigo-500 text-white text-[12px] font-bold hover:bg-indigo-600 hover:-translate-y-px hover:shadow-lg hover:shadow-indigo-200 transition-all"
          >
            <MessageCircle size={13} />
            Tanya Admin
          </a>
        </div>
      </div>
    </nav>
  )
}
