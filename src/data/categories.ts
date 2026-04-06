import { Category, QuickTab, Testimonial, TrustItem } from '@/types'

export const categories: Category[] = [
  { id: 'semua', label: 'Semua', emoji: '🛍️', bgColor: '#EEF2FF', count: 12 },
  { id: 'digital', label: 'Digital', emoji: '💻', bgColor: '#DBEAFE', count: 5 },
  { id: 'cetak', label: 'Cetak', emoji: '🖨️', bgColor: '#D1FAE5', count: 4 },
  { id: 'desain', label: 'Desain', emoji: '🎨', bgColor: '#FCE7F3', count: 3 },
  { id: 'aksesori', label: 'Aksesori', emoji: '🏷️', bgColor: '#FEF3C7', count: 2 },
  { id: 'bundling', label: 'Bundling', emoji: '📦', bgColor: '#CCFBF1', count: 3 },
]

export const quickTabs: QuickTab[] = [
  { id: 'semua', label: 'Semua Produk', icon: '🛍️' },
  { id: 'digital', label: 'Digital', icon: '💻' },
  { id: 'cetak', label: 'Cetak', icon: '🖨️' },
  { id: 'desain', label: 'Desain', icon: '🎨' },
  { id: 'aksesori', label: 'Aksesori', icon: '🏷️' },
  { id: 'bundling', label: 'Bundling', icon: '📦' },
  { id: 'flash', label: 'Flash Sale', icon: '⚡' },
  { id: 'terlaris', label: 'Terlaris', icon: '🔥' },
  { id: 'baru', label: 'Produk Baru', icon: '✨' },
]

export const testimonials: Testimonial[] = [
  {
    name: 'Rina Septiani',
    location: 'Bandung',
    rating: 5,
    text: 'Produknya keren banget! Template IG-nya langsung kepake buat bisnis aku. Responnya cepet, recommended!',
    date: '2 hari lalu',
    avatarBg: '#EEF2FF',
    avatarColor: '#4F46E5',
  },
  {
    name: 'Budi Santoso',
    location: 'Jakarta',
    rating: 5,
    text: 'Cetak brosurnya rapi dan warnanya bagus. Harga lebih murah dari tempat lain. Pasti balik lagi!',
    date: '1 minggu lalu',
    avatarBg: '#D1FAE5',
    avatarColor: '#059669',
  },
  {
    name: 'Dewi Rahayu',
    location: 'Surabaya',
    rating: 5,
    text: 'Paket branding UMKM-nya worth it banget! Logonya keren, desainernya sabar melayani revisi. 5 bintang!',
    date: '3 hari lalu',
    avatarBg: '#FCE7F3',
    avatarColor: '#DB2777',
  },
  {
    name: 'Ahmad Fauzi',
    location: 'Yogyakarta',
    rating: 4,
    text: 'Preset Lightroom-nya bagus-bagus. Foto produkku jadi lebih profesional. Pengiriman file juga cepat.',
    date: '5 hari lalu',
    avatarBg: '#FEF3C7',
    avatarColor: '#D97706',
  },
  {
    name: 'Sari Wulandari',
    location: 'Medan',
    rating: 5,
    text: 'Edit video reels-nya keren! Kontenku langsung viral setelah pakai jasa ini. Terima kasih KaMar Store!',
    date: '1 hari lalu',
    avatarBg: '#DBEAFE',
    avatarColor: '#2563EB',
  },
  {
    name: 'Riko Pratama',
    location: 'Makassar',
    rating: 5,
    text: 'Kartu namanya bagus, laminasinya halus. Sudah order 3 kali, tidak pernah kecewa. Highly recommended!',
    date: '4 hari lalu',
    avatarBg: '#CCFBF1',
    avatarColor: '#0F766E',
  },
]

export const trustItems: TrustItem[] = [
  {
    emoji: '✅',
    bgColor: '#D1FAE5',
    title: '100% Produk Original',
    description: 'Semua produk dijamin original dan berkualitas tinggi, tidak ada tiruan.',
  },
  {
    emoji: '⚡',
    bgColor: '#FEF3C7',
    title: 'Pengiriman Super Cepat',
    description: 'File digital dikirim dalam hitungan menit. Produk fisik 1–2 hari kerja.',
  },
  {
    emoji: '🔄',
    bgColor: '#EEF2FF',
    title: 'Revisi Tidak Terbatas',
    description: 'Tidak puas? Kami siap revisi hingga kamu benar-benar senang.',
  },
  {
    emoji: '🔒',
    bgColor: '#FCE7F3',
    title: 'Transaksi Aman',
    description: 'Pembayaran aman via transfer bank, e-wallet, dan QRIS tersedia.',
  },
  {
    emoji: '💬',
    bgColor: '#DBEAFE',
    title: 'Support 24 Jam',
    description: 'Tim kami siap membantu kamu kapan saja via WhatsApp.',
  },
  {
    emoji: '🎁',
    bgColor: '#CCFBF1',
    title: 'Bonus & Promo Rutin',
    description: 'Dapatkan bonus menarik dan promo eksklusif setiap minggu.',
  },
]

export const tickerItems = [
  '⚡ Flash Sale hingga 50%',
  '📦 Bundling UMKM mulai Rp 399.000',
  '🎁 Gratis ongkir order di atas Rp 200.000',
  '⭐ 4.9 rating dari 2.400+ pelanggan',
  '📱 Template Instagram premium mulai Rp 18.000',
  '🖨️ Cetak brosur kualitas premium',
  '💬 Support WhatsApp 24 jam',
  '🎨 Desain logo profesional mulai Rp 250.000',
]
