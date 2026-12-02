import { useState, useEffect } from 'react'
import {
  Droplet, Droplets, Filter, ShieldCheck, Award, Wrench, Sparkles, Search, Phone, Check, Flame, WashingMachine, ShowerHead, ArrowRight, ArrowLeft,
} from 'lucide-react'
import { content } from './i18n.js'
import { WhatsAppIcon } from './icons.jsx'
import Questionnaire from './Questionnaire.jsx'
import Accessibility from './Accessibility.jsx'
import ModelsCoverflow from './ModelsCoverflow.jsx'
import VideoSection from './VideoSection.jsx'
import MicronRuler from './MicronRuler.jsx'
import HeroStudio from './HeroStudio.jsx'
import GlassTitle from './GlassTitle.jsx'
import Reviews from './Reviews.jsx'
import TrustStats from './TrustStats.jsx'
import { waLink, PHONE } from './contact.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ProductModal from './ProductModal.jsx'
import ImageLightbox from './ImageLightbox.jsx'
import LegalModal from './LegalModal.jsx'
import './App.css'


const tierIcons = [Droplets, Filter, Droplet, ShieldCheck, Filter]
const featureIcons = [Sparkles, Award, Wrench, ShieldCheck]
const catIcons = [Droplets, Filter, ShieldCheck, Sparkles]
// Main-filter benefit cards: clean water · faucets & pipes · boiler · appliances
const benefitIcons = [Droplets, ShowerHead, Flame, WashingMachine]

export default function App() {
  const [lang, setLang] = useState('he')
  const [menuOpen, setMenuOpen] = useState(false)
  const [annIdx, setAnnIdx] = useState(0)
  const [details, setDetails] = useState(null)  // product-details modal (level 1)
  const [zoom, setZoom] = useState(null)         // enlarged image lightbox (level 2)
  const [legal, setLegal] = useState(null)       // 'privacy' | 'a11y' | null
  // Mobile (≤760px) shows the 3D coverflow carousel; wider screens keep the grid
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)')
    const on = () => setIsMobile(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const t = content[lang]
  const rtl = t.dir === 'rtl'
  const Arrow = rtl ? ArrowLeft : ArrowRight

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
  }, [lang, t.dir])

  useEffect(() => {
    const id = setInterval(() => setAnnIdx(i => (i + 1) % t.announcements.length), 4000)
    return () => clearInterval(id)
  }, [t.announcements.length])

  // Modals: lock scroll while either layer is open; Escape closes the topmost
  // layer first (enlarged image, then the details modal).
  useEffect(() => {
    if (!details && !zoom && !legal) return
    const onKey = e => {
      if (e.key !== 'Escape') return
      if (zoom) setZoom(null)
      else if (details) setDetails(null)
      else setLegal(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [details, zoom, legal])

  const toggleLang = () => setLang(l => (l === 'he' ? 'en' : 'he'))

  return (
    <>
      {/* Announcement */}
      <div className="topbar">
        <div className="container">
          <Droplet size={15} />
          <span>{t.announcements[annIdx]}</span>
        </div>
      </div>

      <Header t={t} lang={lang} onToggleLang={toggleLang} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <GlassTitle text={t.hero.title} />
              <p className="lead">{t.hero.subtitle}</p>
              <div className="hero-cta">
                <a className="btn btn-primary" href="#finder">{t.hero.ctaPrimary} <Arrow size={18} /></a>
                <a className="btn btn-ghost" href="#tiers">{t.hero.ctaSecondary}</a>
              </div>
            </div>
            <HeroStudio src="/products/hero-slofos.webp" alt={t.hero.imageAlt} />
          </div>
        </section>

        {/* Micron ruler strip — "50µ is finer than a hair" */}
        <MicronRuler copy={t.ruler} />

        {/* Trust numbers — right under the ruler */}
        <TrustStats lang={lang} stats={[[t.hero.stat1, t.hero.stat1l, true], [t.hero.stat2, t.hero.stat2l, true], [t.hero.stat3, t.hero.stat3l, false]]} />

        {/* Explainer video — click-to-play only, subtitles via WebVTT */}
        <VideoSection lang={lang} copy={t.video} mobile={isMobile} />

        {/* Recommended systems — our actual implemented products (single source: mainFilters) */}
        <section className="section" id="tiers">
          <div className="container">
            <div className="section-head">
              <h2>{t.tiersHead.title}</h2>
              <p>{t.tiersHead.sub}</p>
            </div>
            {isMobile ? (
              <ModelsCoverflow
                items={t.mainFilters.items}
                rtl={rtl}
                onOpen={setDetails}
                hint={t.mainFilters.swipeHint.replace('{n}', t.mainFilters.items.length)}
                labels={{ region: t.mainFilters.carouselLabel, prev: t.mainFilters.prevLabel, next: t.mainFilters.nextLabel, details: t.mainFilters.detailsCta }}
              />
            ) : (
            <div className="models-grid">
              {t.mainFilters.items.map((m, i) => (
                <article className="model-card" key={i}>
                  <button className="model-media" onClick={() => setDetails(m)} aria-label={`${t.mainFilters.detailsCta}: ${m.name}`}>
                    <span className="model-water" aria-hidden="true" />
                    <span className="model-warranty"><ShieldCheck size={14} /> {m.warranty}</span>
                    <img src={m.img} alt={m.name} loading="lazy" />
                    <span className="zoom-hint" aria-hidden="true"><Search size={16} /></span>
                  </button>
                  <div className="model-body">
                    <h3>{m.name}</h3>
                    <p className="model-desc">{m.desc}</p>
                    <div className="model-chips">
                      {m.chips.map((c, j) => (
                        <span className="model-chip" key={j}><Check size={13} /> {c}</span>
                      ))}
                    </div>
                    <div className="model-actions">
                      <button className="btn btn-ghost" onClick={() => setDetails(m)}>{t.mainFilters.detailsCta}</button>
                      <a className="btn btn-primary" href="tel:0506830881"><Phone size={16} /> {t.mainFilters.orderCta}</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            )}
          </div>
        </section>

        {/* Combined Main Filter spotlight */}
        <section className="section main-filter" id="main-filter" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <h2>{t.mainFilter.title}</h2>
              <p>{t.mainFilter.sub}</p>
            </div>
            <div className="mf-specs">
              {t.mainFilter.specs.map((s, i) => (
                <span className="mf-chip" key={i}><Check size={15} /> {s}</span>
              ))}
              <span className="mf-chip gift"><Sparkles size={15} /> {t.mainFilter.gift}</span>
            </div>
            <div className="features-grid benefits-grid">
              {t.mainFilter.benefits.map((b, i) => {
                const Icon = benefitIcons[i]
                return (
                  <div className="feature benefit" key={i}>
                    <div className="fi"><Icon size={28} strokeWidth={2} aria-hidden="true" /></div>
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </div>
                )
              })}
            </div>
            <div className="mf-cta">
              <a className="btn btn-primary" href="tel:0506830881"><Phone size={18} /> {t.mainFilter.cta}</a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head">
              <h2>{t.featuresHead.title}</h2>
            </div>
            <div className="features-grid benefits-grid">
              {t.features.map((f, i) => {
                const Icon = featureIcons[i]
                return (
                  <div className="feature benefit" key={i}>
                    <div className="fi"><Icon size={28} strokeWidth={2} aria-hidden="true" /></div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Customer reviews — real Midrag reviews, verbatim (src/midragReviews.js) */}
        <Reviews lang={lang} copy={t.reviews} />

        {/* Categories */}
        <section className="section cats" id="categories">
          <div className="container">
            <div className="section-head">
              <h2>{t.catHead.title}</h2>
            </div>
            <div className="cats-grid">
              {t.categories.map((c, i) => {
                const Icon = catIcons[i]
                return (
                  <article className="cat" key={i}>
                    <div className="cat-icon"><Icon size={28} /></div>
                    <div>
                      <h3>{c.name}</h3>
                      <p>{c.desc}</p>
                      <a className="cat-link" href="#tiers">{c.link} <Arrow size={16} /></a>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Smart questionnaire — weighted recommendation engine (id=finder for nav) */}
        <div id="finder">
          <Questionnaire lang={lang} items={t.mainFilters.items} onDetails={setDetails} waUrl={waLink(t.waMessage)} waLink={waLink} phone={PHONE} />
        </div>

        {/* About */}
        <section className="section about" id="about" style={{ paddingTop: 0 }}>
          <div className="container about-grid">
            <div className="about-media">
              <img className="about-logo" src="/logo.png" alt={t.brand.name} />
              <span className="since">{t.about.badge}</span>
            </div>
            <div>
              <h2>{t.about.title}</h2>
              <p>{t.about.body}</p>
              <a className="btn btn-primary" href="#top">{t.about.cta} <Arrow size={18} /></a>
            </div>
          </div>
        </section>

        {/* Brands */}
        <section className="brands">
          <div className="container">
            <h3>{t.brandsHead.title}</h3>
            <div className="brand-row">
              {t.brandsList.map(b => <span className="brand-chip" key={b}>{b}</span>)}
            </div>
          </div>
        </section>
      </main>

      <Footer t={t} lang={lang} onLegal={setLegal} />

      {details && <ProductModal t={t} details={details} onClose={() => setDetails(null)} onZoom={setZoom} />}

      {zoom && <ImageLightbox t={t} zoom={zoom} onClose={() => setZoom(null)} />}

      {legal && <LegalModal t={t} lang={lang} legal={legal} onClose={() => setLegal(null)} />}

      {/* Floating WhatsApp button (opens chat in a new tab) */}
      <a className="wa-fab" href={waLink(t.waMessage)} target="_blank" rel="noopener noreferrer" aria-label={t.waLabel}>
        <WhatsAppIcon size={30} />
      </a>

      {/* Accessibility widget (IS 5568) */}
      <Accessibility lang={lang} onStatement={() => setLegal('a11y')} />
    </>
  )
}
