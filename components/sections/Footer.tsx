const sections = [
  {
    title: 'Explore',
    links: [
      { label: 'News', href: '/news' },
      { label: 'Markets', href: '/markets' },
      { label: 'Guides', href: '/guides' },
      { label: 'Projects', href: '/projects' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Newsletter', href: '/newsletter' },
      { label: 'Twitter (X)', href: 'https://x.com/coinlineup' },
      { label: 'Discord', href: '#' },
    ],
  },
]

const socialLinks = [
  { label: 'Twitter (X)', href: 'https://x.com/coinlineup' },
  { label: 'Discord', href: '#' },
  { label: 'YouTube', href: 'https://www.youtube.com/@coinlineup' },
  { label: 'Instagram', href: 'https://www.instagram.com/coinlineup/' },
  { label: 'Pinterest', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0D1117] text-gray-400 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="font-bold text-white text-lg" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>CoinLineup</span>
            </div>
            <p className="text-sm leading-relaxed mb-5 max-w-xs">
              Your go-to source for crypto news, guides, and market insights.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="text-xs text-gray-500 hover:text-white transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {sections.map(sec => (
            <div key={sec.title}>
              <p className="text-xs font-bold text-white uppercase tracking-widest mb-4"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{sec.title}</p>
              <ul className="flex flex-col gap-2.5">
                {sec.links.map(l => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">© 2025 CoinLineup. All rights reserved.</p>
          <p className="text-xs text-gray-500">Made with ❤️ for the crypto community</p>
        </div>
      </div>
    </footer>
  )
}
