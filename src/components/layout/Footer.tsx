import { MessageCircle, Instagram } from 'lucide-react'
import { buildWALink } from '@/lib/utils'

const footerLinks = {
  Menu: ['Beranda', 'Produk', 'Tentang Kami', 'Blog'],
  Kategori: ['Produk Digital', 'Jasa Cetak', 'Desain Grafis', 'Paket Bundling'],
  Bantuan: ['Cara Pesan', 'FAQ', 'Kebijakan Privasi', 'Hubungi Kami'],
}

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-12 pb-6">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-white/10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-extrabold text-lg mb-3">
              K
            </div>
            <p className="text-[16px] font-extrabold text-white mb-2">KaMar Store</p>
            <p className="text-[12px] text-slate-500 leading-relaxed max-w-[240px]">
              Platform marketplace modern untuk produk digital, cetak, dan desain berkualitas tinggi.
            </p>
            <a
              href={buildWALink('Halo KaMar Store!')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-[12px] text-green-400 font-semibold hover:text-green-300 transition-colors"
            >
              <MessageCircle size={13} />
              +62 896-7666-8137
            </a>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[12px] text-slate-500 hover:text-indigo-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6">
          <p className="text-[12px] text-slate-500 text-center sm:text-left">
            © 2025{' '}
            <span className="text-indigo-400 font-semibold">KaMar Store</span>
            {' '}— By{' '}
            <span className="text-indigo-400 font-semibold">KaMar Management System</span>
          </p>

          <div className="flex gap-2">
            {[
              { icon: <MessageCircle size={13} />, href: buildWALink('Halo KaMar Store!'), label: 'WhatsApp' },
              { icon: <Instagram size={13} />, href: '#', label: 'Instagram' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:bg-indigo-500 hover:border-indigo-500 hover:text-white transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
