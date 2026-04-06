import { tickerItems } from '@/data/categories'

export default function TickerBanner() {
  const doubled = [...tickerItems, ...tickerItems]
  return (
    <div className="bg-indigo-500 py-2.5 overflow-hidden">
      <div className="animate-ticker flex gap-0 whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 px-8 text-[12px] font-semibold text-white/90">
            <span className="text-white/40 text-base">✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
