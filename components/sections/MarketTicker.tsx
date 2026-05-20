import { TICKER_ITEMS } from '@/lib/data'

export default function MarketTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="bg-[#0D1117] border-b border-gray-800 h-8 flex items-center overflow-hidden">
      {/* Live label */}
      <div className="flex-shrink-0 flex items-center gap-1.5 px-4 border-r border-gray-700 h-full bg-brand">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        <span className="text-white font-mono text-xs font-semibold uppercase tracking-wide">Live</span>
      </div>
      {/* Ticker */}
      <div className="ticker-wrap flex-1">
        <div className="ticker-inner">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-5">
              <span className="font-mono text-xs font-semibold text-gray-300">{item.symbol}</span>
              <span className="font-mono text-xs text-white">{item.price}</span>
              <span className={`font-mono text-xs font-semibold ${item.up ? 'text-green-400' : 'text-red-400'}`}>{item.change}</span>
              <span className="text-gray-700">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
