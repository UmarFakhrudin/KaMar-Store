import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KaMar Store — Marketplace Produk Digital & Cetak',
  description:
    'Belanja produk digital, cetak, dan desain berkualitas tinggi. Pesan via WhatsApp, cepat & mudah. By KaMar Management System.',
  keywords: ['marketplace', 'digital', 'cetak', 'desain', 'template', 'logo', 'kamar store'],
  authors: [{ name: 'KaMar Management System' }],
  openGraph: {
    title: 'KaMar Store',
    description: 'Marketplace modern produk digital & cetak terbaik',
    type: 'website',
    locale: 'id_ID',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-slate-50 antialiased">{children}</body>
    </html>
  )
}
