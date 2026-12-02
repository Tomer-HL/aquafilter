import { Droplet, Phone, Menu, X, Globe } from 'lucide-react'

// Single nav model — one label per real on-page section, shared by the
// desktop bar and the mobile drawer so every link leads somewhere distinct.
const NAV = [
  { key: 'catalog', href: '#tiers' },
  { key: 'whole',   href: '#categories' },
  { key: 'sale',    href: '#main-filter', sale: true },
  { key: 'finder',  href: '#finder' },
  { key: 'about',   href: '#about' },
]

export default function Header({ t, lang, onToggleLang, menuOpen, setMenuOpen }) {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label={t.brand.name}>
            <img className="brand-logo" src="/logo.png" alt={t.brand.name} width="52" height="52" />
            <span className="brand-text">
              <span className="brand-name">{t.brand.name}</span>
              <span className="brand-tag">{t.brand.tagline}</span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Main">
            {NAV.filter(n => t.nav[n.key]).map(n => (
              <a key={n.key} href={n.href} className={n.sale ? 'sale' : undefined}>{t.nav[n.key]}</a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="phone-pill" href="tel:0506830881"><Phone size={17} /><span>{t.header.phone}</span></a>
            <button className="lang-toggle" onClick={onToggleLang} aria-label="Switch language">
              <Globe size={16} /> {lang === 'he' ? 'EN' : 'עב'}
            </button>
            <button className="icon-btn burger" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`drawer-backdrop${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(false)} />
      <aside className={`drawer${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <div className="drawer-head">
          <span className="brand">
            <img className="brand-logo sm" src="/logo.png" alt={t.brand.name} width="42" height="42" />
            <span className="brand-text"><span className="brand-name">{t.brand.name}</span><span className="brand-tag">{t.brand.tagline}</span></span>
          </span>
          <button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={22} /></button>
        </div>
        {NAV.filter(n => t.nav[n.key]).map(n => (
          <a key={n.key} href={n.href} className={n.sale ? 'sale' : undefined} onClick={() => setMenuOpen(false)}>{t.nav[n.key]}</a>
        ))}
        <button className="lang-toggle" style={{ marginTop: 14 }} onClick={onToggleLang}>
          <Globe size={16} /> {t.label === 'עברית' ? 'Switch to English' : 'עבור לעברית'}
        </button>
      </aside>

    </>
  )
}
