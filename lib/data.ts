export type Article = {
  slug: string
  category: 'news' | 'guides' | 'markets' | 'projects' | 'sponsored'
  tag: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  breaking?: boolean
  featured?: boolean
}

export type Coin = {
  symbol: string
  name: string
  price: string
  change: number
  type: 'gainer' | 'loser' | 'top'
}

export const ARTICLES: Article[] = [
  // NEWS
  { slug: 'fednow-xrp-fed-threatens', category: 'news', tag: 'News', title: 'FedNow vs XRP: Why the Fed Threatens XRP\'s Payment Use Case', excerpt: 'The Federal Reserve\'s FedNow system is accelerating, raising serious questions about XRP\'s long-term utility in domestic payments.', author: 'Yuki Matsuda', date: 'Apr 20, 2025', readTime: '10 min', breaking: true, featured: true },
  { slug: 'hyperbridge-exploit-dot', category: 'news', tag: 'News', title: 'Hyperbridge Exploit Mints 1B Fake DOT on Ethereum, Nets $237K', excerpt: 'A critical vulnerability in the Hyperbridge protocol allowed attackers to mint billions of fake Polkadot tokens on Ethereum.', author: 'Editorial Team', date: 'Apr 20, 2025', readTime: '5 min' },
  { slug: 'ondo-sec-relief-ethereum', category: 'news', tag: 'News', title: 'Ondo SEC Relief for Tokenized Securities on Ethereum', excerpt: 'Ondo Finance receives regulatory clarity from the SEC, paving the way for tokenized securities on public blockchains.', author: 'Sarah Chen', date: 'Apr 19, 2025', readTime: '6 min' },
  { slug: 'ethereum-l2-tvl-all-time-high', category: 'news', tag: 'News', title: 'Ethereum Layer 2 TVL Hits All-Time High', excerpt: 'Total value locked across Ethereum Layer 2 networks surpassed $50B this week, marking a new milestone for the scaling ecosystem.', author: 'Marcus Reid', date: 'Apr 19, 2025', readTime: '4 min' },
  { slug: 'bitcoin-70k-etf-inflows', category: 'news', tag: 'News', title: 'Bitcoin Price Eyes $70K as ETF Inflows Continue', excerpt: 'Strong institutional inflows into spot Bitcoin ETFs are fueling renewed optimism for a push above $70,000.', author: 'Yuki Matsuda', date: 'Apr 19, 2025', readTime: '4 min' },
  { slug: 'solana-key-resistance', category: 'news', tag: 'News', title: 'Solana Breaks Key Resistance — What\'s Next?', excerpt: 'SOL has cleared a critical technical level, with analysts eyeing further upside if momentum holds.', author: 'Editorial Team', date: 'Apr 18, 2025', readTime: '5 min' },

  // GUIDES
  { slug: 'what-is-bitcoin-guide', category: 'guides', tag: 'Guide', title: 'What is Bitcoin? A Beginner\'s Guide to BTC', excerpt: 'Everything you need to know about Bitcoin, how it works, and why it matters for the future of money.', author: 'CoinLineup Research', date: 'Apr 19, 2025', readTime: '12 min', featured: true },
  { slug: 'how-to-stake-ethereum', category: 'guides', tag: 'Guide', title: 'How to Stake Ethereum: A Beginner\'s Guide', excerpt: 'Step-by-step guide to staking ETH and earning passive income through Ethereum\'s proof-of-stake network.', author: 'CoinLineup Research', date: 'Apr 17, 2025', readTime: '8 min' },
  { slug: 'what-is-defi', category: 'guides', tag: 'Guide', title: 'What is DeFi? The Ultimate Beginner Guide', excerpt: 'Decentralized finance explained — from lending protocols to DEXes, everything you need to know.', author: 'CoinLineup Research', date: 'Apr 15, 2025', readTime: '10 min' },
  { slug: 'crypto-wallet-guide', category: 'guides', tag: 'Guide', title: 'Best Crypto Wallets in 2025: Hardware vs Software', excerpt: 'A comprehensive comparison of the best crypto wallets to secure your digital assets in 2025.', author: 'CoinLineup Research', date: 'Apr 14, 2025', readTime: '9 min' },

  // MARKETS
  { slug: 'bitcoin-price-analysis-70k', category: 'markets', tag: 'Markets', title: 'Bitcoin Price Analysis: BTC Eyes Breakout Above $70K', excerpt: 'Technical analysis points to a potential breakout as BTC consolidates near key resistance levels.', author: 'Marcus Reid', date: 'Apr 20, 2025', readTime: '7 min', featured: true },
  { slug: 'ethereum-price-eth-support', category: 'markets', tag: 'Markets', title: 'Ethereum Price Analysis: ETH Holds Key Support', excerpt: 'ETH is holding critical support at $3,200 despite broader market volatility — here is what to watch.', author: 'Marcus Reid', date: 'Apr 19, 2025', readTime: '5 min' },
  { slug: 'xrp-price-prediction', category: 'markets', tag: 'Markets', title: 'XRP Price Prediction: Key Targets and Levels', excerpt: 'XRP shows bullish structure with analysts targeting $0.75 as the next key resistance zone.', author: 'Sarah Chen', date: 'Apr 19, 2025', readTime: '6 min' },
  { slug: 'altcoin-market-cap-rebounds', category: 'markets', tag: 'Markets', title: 'Altcoin Market Cap Rebounds Above $1.2T', excerpt: 'The total altcoin market cap has recovered sharply, signaling renewed risk appetite across the sector.', author: 'Marcus Reid', date: 'Apr 18, 2025', readTime: '4 min' },

  // PROJECTS
  { slug: 'top-10-crypto-projects-2025', category: 'projects', tag: 'Projects', title: 'Top 10 Promising Crypto Projects to Watch in 2025', excerpt: 'Our editorial team\'s picks for the most promising blockchain projects with strong fundamentals this year.', author: 'CoinLineup Research', date: 'Apr 20, 2025', readTime: '11 min', featured: true },
  { slug: 'solaxy-solana-l2-review', category: 'projects', tag: 'Review', title: 'Review: Solaxy — The Next Solana L2?', excerpt: 'An in-depth look at Solaxy, the first layer-2 solution built on top of the Solana network.', author: 'Editorial Team', date: 'Apr 18, 2025', readTime: '8 min' },
  { slug: 'new-projects-to-watch', category: 'projects', tag: 'Projects', title: 'New Projects to Watch This Week', excerpt: 'Our curated list of emerging blockchain projects showing strong traction and community growth this week.', author: 'CoinLineup Research', date: 'Apr 17, 2025', readTime: '6 min' },
  { slug: 'ethena-ena-deep-dive', category: 'projects', tag: 'Deep Dive', title: 'Deep Dive: Ethena (ENA) Explained', excerpt: 'How Ethena\'s synthetic dollar protocol works and what makes it different from other stablecoin projects.', author: 'CoinLineup Research', date: 'Apr 16, 2025', readTime: '10 min' },

  // SPONSORED
  { slug: 'okx-crypto-journey', category: 'sponsored', tag: 'Sponsored', title: 'Start Your Crypto Journey with OKX', excerpt: 'Trade 300+ cryptocurrencies with industry-leading security and low fees on OKX.', author: 'OKX', date: 'Apr 20, 2025', readTime: '3 min', featured: true },
  { slug: 'nexo-passive-income', category: 'sponsored', tag: 'Sponsored', title: 'Earn Passive Income with Nexo', excerpt: 'Earn up to 16% APY on your crypto assets with Nexo\'s industry-leading interest accounts.', author: 'Nexo', date: 'Apr 19, 2025', readTime: '3 min' },
  { slug: 'ledger-secure-assets', category: 'sponsored', tag: 'Sponsored', title: 'Secure Your Assets with Ledger Wallet', excerpt: 'The world\'s most trusted hardware wallet. Keep your crypto safe from hackers and online threats.', author: 'Ledger', date: 'Apr 18, 2025', readTime: '3 min' },
]

export const COINS: Coin[] = [
  // Top gainers
  { symbol: 'TAO', name: 'Bittensor', price: '$428.50', change: 18.4, type: 'gainer' },
  { symbol: 'TRUMP', name: 'Official Trump', price: '$12.30', change: 14.2, type: 'gainer' },
  { symbol: 'CARDS', name: 'Collector Crypt', price: '$0.042', change: 11.8, type: 'gainer' },
  { symbol: 'OM', name: 'MANTRA', price: '$3.85', change: 9.6, type: 'gainer' },
  { symbol: 'SYN', name: 'Syndicate', price: '$0.18', change: 7.3, type: 'gainer' },
  // Top losers
  { symbol: 'AXEL', name: 'AXEL', price: '$0.0031', change: -12.4, type: 'loser' },
  { symbol: 'WBR', name: 'WhiteBridge', price: '$0.0089', change: -9.8, type: 'loser' },
  { symbol: 'INIT', name: 'Initia', price: '$1.24', change: -8.2, type: 'loser' },
  { symbol: 'TLOS', name: 'Telos Network', price: '$0.072', change: -7.6, type: 'loser' },
  { symbol: 'FUN', name: 'FUNToken', price: '$0.0041', change: -6.1, type: 'loser' },
  // Top coins
  { symbol: 'BTC', name: 'Bitcoin', price: '$68,420', change: 2.4, type: 'top' },
  { symbol: 'ETH', name: 'Ethereum', price: '$3,255', change: 1.8, type: 'top' },
  { symbol: 'USDT', name: 'Tether', price: '$1.00', change: 0.0, type: 'top' },
  { symbol: 'XRP', name: 'XRP', price: '$0.54', change: 3.2, type: 'top' },
  { symbol: 'BNB', name: 'BNB', price: '$598', change: 1.1, type: 'top' },
]

export const TICKER_ITEMS = [
  { symbol: 'BTC', price: '$68,420', change: '+2.4%', up: true },
  { symbol: 'ETH', price: '$3,255', change: '+1.8%', up: true },
  { symbol: 'SOL', price: '$161', change: '+2.3%', up: true },
  { symbol: 'XRP', price: '$0.54', change: '+3.2%', up: true },
  { symbol: 'BNB', price: '$598', change: '+1.1%', up: true },
  { symbol: 'ADA', price: '$0.57', change: '-0.8%', up: false },
  { symbol: 'AVAX', price: '$35.2', change: '+4.1%', up: true },
  { symbol: 'DOGE', price: '$0.152', change: '-1.2%', up: false },
  { symbol: 'DOT', price: '$7.84', change: '+0.9%', up: true },
  { symbol: 'MATIC', price: '$0.89', change: '+2.7%', up: true },
]

export function getByCategory(cat: Article['category']) {
  return ARTICLES.filter(a => a.category === cat)
}
export function getArticle(slug: string) {
  return ARTICLES.find(a => a.slug === slug)
}
export function getFeatured(cat: Article['category']) {
  return ARTICLES.find(a => a.category === cat && a.featured)
}
