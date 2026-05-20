import ImageThumb from '@/components/ui/ImageThumb'

const learningPaths = [
  { title: 'Start Here: Crypto Basics', steps: 5, level: 'Beginner' },
  { title: 'Trading Basics',             steps: 8, level: 'Beginner' },
  { title: 'DeFi Fundamentals',          steps: 6, level: 'Intermediate' },
]
const quickAnswers = [
  { q: 'What is Ethereum?', href: '/guides/what-is-ethereum' },
  { q: 'What is DeFi?',     href: '/guides/what-is-defi' },
  { q: 'What is NFT?',      href: '/guides/what-is-nft' },
  { q: 'What is Staking?',  href: '/guides/what-is-staking' },
  { q: 'What is Web3?',     href: '/guides/what-is-web3' },
]
const trust = ['Tested by our team', 'Fact-checked', 'Regularly updated', 'Trusted by 50K+ readers']

export default function GuidesHubSection() {
  return (
    <section className="bg-surface border-b border-surface-border py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal section-header">
          <div>
            <h2 className="section-title">Guides Learning Hub</h2>
            <p className="text-xs text-text-muted mt-1">Your complete learning path to master crypto</p>
          </div>
          <a href="/guides" className="view-all">View All</a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px_240px] gap-6">

          {/* Featured guide */}
          <div className="reveal">
            <div className="card group flex flex-col overflow-hidden h-full">
              <a href="/guides/what-is-bitcoin-guide">
                <ImageThumb category="guides" alt="What is Bitcoin?" seed="what-is-bitcoin-guide" />
              </a>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="tag-guides">Featured Guide</span>
                  <span className="text-xs text-text-muted">Beginner · 12 min read</span>
                </div>
                <h3 className="font-bold text-text-primary group-hover:text-brand text-lg leading-snug mb-2 transition-colors"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  What is Bitcoin? A Beginner&apos;s Guide to BTC
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  Everything you need to know about Bitcoin, how it works, and why it matters.
                </p>
                <div className="meta mb-4">CoinLineup Research Team · 12 min read · Beginner · Updated Apr 19, 2025</div>
                <a href="/guides/what-is-bitcoin-guide"
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark transition-colors">
                  Read Guide
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7h8M7 4l4 3-4 3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Learning paths */}
          <div className="reveal stagger-2">
            <h3 className="text-sm font-bold text-text-primary mb-1" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Learning Paths
            </h3>
            <p className="text-xs text-text-muted mb-4">Step-by-step courses to build your knowledge</p>
            <div className="flex flex-col gap-3">
              {learningPaths.map((p, i) => (
                <a key={i} href="/guides"
                  className="card-sm p-4 flex items-center gap-3 group hover:border-brand/40">
                  <div className="w-9 h-9 rounded-lg bg-green-50 dark:bg-green-950/40 flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" fill="none" stroke="#16A34A" strokeWidth="2">
                      <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-text-primary group-hover:text-brand transition-colors leading-snug"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{p.title}</p>
                    <p className="text-xs text-text-muted mt-0.5">{p.steps} lessons · {p.level}</p>
                  </div>
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted flex-shrink-0">
                    <path d="M3 6h6M7 4l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick answers + trust */}
          <div className="reveal stagger-3 flex flex-col gap-4">
            <div className="card p-4">
              <h3 className="text-sm font-bold text-text-primary mb-1" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>Quick Answers</h3>
              <p className="text-xs text-text-muted mb-3">Crypto explained in 60 seconds</p>
              <ul className="flex flex-col divide-y divide-surface-border">
                {quickAnswers.map((qa, i) => (
                  <li key={i}>
                    <a href={qa.href} className="flex items-center justify-between py-2 text-xs font-medium text-text-secondary hover:text-brand transition-colors group">
                      <span>{qa.q}</span>
                      <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted group-hover:text-brand flex-shrink-0">
                        <path d="M2 5h6M6 3l2 2-2 2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-4 bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800">
              <p className="text-xs font-bold text-green-800 dark:text-green-300 mb-2"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}>Trusted & Reviewed</p>
              <ul className="flex flex-col gap-1.5">
                {trust.map((t, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-green-700 dark:text-green-400">
                    <span className="text-green-500">✓</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
