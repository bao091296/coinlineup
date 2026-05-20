import { COINS } from '@/lib/data'

function CoinRow({ coin }: { coin: typeof COINS[0] }) {
  const isUp = coin.change >= 0
  return (
    <div className="flex items-center justify-between py-2 border-b border-surface-border last:border-0 hover:bg-surface-secondary rounded px-2 -mx-2 transition-colors cursor-pointer">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-brand/10 flex items-center justify-center">
          <span className="text-brand text-xs font-bold" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{coin.symbol[0]}</span>
        </div>
        <div>
          <p className="text-xs font-semibold text-text-primary leading-none" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{coin.symbol}</p>
          <p className="text-xs text-text-muted leading-none mt-0.5">{coin.name}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-xs font-semibold text-text-primary">{coin.price}</p>
        <p className={`text-xs font-semibold ${isUp ? 'text-up' : 'text-down'}`}>
          {isUp ? '+' : ''}{coin.change}%
        </p>
      </div>
    </div>
  )
}

export default function MarketIntelligenceSection() {
  const gainers = COINS.filter(c => c.type === 'gainer')
  const losers = COINS.filter(c => c.type === 'loser')
  const top = COINS.filter(c => c.type === 'top')

  return (
    <section className="bg-surface-secondary border-b border-surface-border py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal mb-5">
          <h2 className="section-title">Market Intelligence</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Top Gainers */}
          <div className="reveal stagger-1 card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-text-primary flex items-center gap-1.5" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                <span className="text-up">▲</span> Top Gainers
              </h3>
              <a href="/markets" className="view-all">View All</a>
            </div>
            {gainers.map((c, i) => <CoinRow key={i} coin={c} />)}
          </div>

          {/* Top Losers */}
          <div className="reveal stagger-2 card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-text-primary flex items-center gap-1.5" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                <span className="text-down">▼</span> Top Losers
              </h3>
              <a href="/markets" className="view-all">View All</a>
            </div>
            {losers.map((c, i) => <CoinRow key={i} coin={c} />)}
          </div>

          {/* Top Coins */}
          <div className="reveal stagger-3 card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-text-primary flex items-center gap-1.5" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                <span>🏆</span> Top Coins
              </h3>
              <a href="/markets" className="view-all">View All</a>
            </div>
            {top.map((c, i) => <CoinRow key={i} coin={c} />)}
          </div>

        </div>
      </div>
    </section>
  )
}
