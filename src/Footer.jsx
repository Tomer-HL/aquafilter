import { useState } from 'react'
import { Phone, MapPin, Clock, Mail, Facebook, Instagram } from 'lucide-react'
import { LEGAL } from './legal.js'
import { WhatsAppIcon } from './icons.jsx'
import { waLink } from './contact.js'

export default function Footer({ t, lang, onLegal }) {
  const [nlEmail, setNlEmail] = useState('')
  const [nlDone, setNlDone] = useState(false)
  return (
    <footer className="footer">
      <div className="container">
        <div className="newsletter">
          <h3>{t.footer.newsletter}</h3>
          <form onSubmit={e => { e.preventDefault(); setNlDone(true); setNlEmail('') }}>
            <label className="sr-only" htmlFor="nl-email">{t.footer.emailPh}</label>
            <input
              id="nl-email" type="email" placeholder={t.footer.emailPh}
              value={nlEmail}
              onChange={e => { setNlEmail(e.target.value); if (nlDone) setNlDone(false) }}
              required autoComplete="email"
            />
            <button className="btn" type="submit">{t.footer.subscribe}</button>
          </form>
          <p className="newsletter-msg" role="status" aria-live="polite">
            {nlDone ? t.footer.subscribed : ''}
          </p>
        </div>

        <div className="foot-grid">
          <div className="foot-brand">
            <span className="brand">
              <img className="brand-logo sm" src="/logo.png" alt={t.brand.name} width="44" height="44" />
              <span className="brand-text"><span className="brand-name">{t.brand.name}</span><span className="brand-tag">{t.brand.tagline}</span></span>
            </span>
            <p>{t.footer.tagline}</p>
            <div className="foot-social">
              <a href="#top" aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#top" aria-label="Instagram"><Instagram size={18} /></a>
              <a className="foot-wa" href={waLink(t.waMessage)} target="_blank" rel="noopener noreferrer"
                 aria-label={t.waLabel}><WhatsAppIcon size={18} /></a>
            </div>
          </div>
          <div className="foot-col">
            <h4>{t.footer.colShop}</h4>
            <ul>{t.footer.shopLinks.map(l => <li key={l}><a href="#tiers">{l}</a></li>)}</ul>
          </div>
          <div className="foot-col">
            <h4>{t.footer.colInfo}</h4>
            <ul>{t.footer.infoLinks.map(l => <li key={l}><a href="#about">{l}</a></li>)}</ul>
          </div>
          <div className="foot-col foot-contact">
            <h4>{t.footer.colContact}</h4>
            <a className="line" href="tel:0506830881"><Phone size={16} /> {t.header.phone}</a>
            <div className="line"><MapPin size={16} /> {t.footer.address}</div>
            <div className="line"><Clock size={16} /> {t.footer.hours}</div>
            <div className="line"><Mail size={16} /> info@am-filters.co.il</div>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} {t.brand.name} · {t.footer.rights}</span>
          <span className="foot-legal">
            <button className="foot-legal-link" onClick={() => onLegal('privacy')}>{LEGAL[lang].privacyTitle}</button>
            <span aria-hidden="true">·</span>
            <button className="foot-legal-link" onClick={() => onLegal('a11y')}>{LEGAL[lang].a11yTitle}</button>
          </span>
        </div>
      </div>
    </footer>
  )
}
