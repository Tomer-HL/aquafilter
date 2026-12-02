import { X } from 'lucide-react'
import { LEGAL } from './legal.js'

// Legal modal — privacy policy / accessibility statement
export default function LegalModal({ t, lang, legal, onClose }) {
  const L = LEGAL[lang]
  const isPriv = legal === 'privacy'
  const title = isPriv ? L.privacyTitle : L.a11yTitle
  const updated = isPriv ? L.privacyUpdated : L.a11yUpdated
  const sections = isPriv ? L.privacy : L.a11y
  return (
    <div className="legal" role="dialog" aria-modal="true" aria-labelledby="legal-title" onClick={() => onClose()}>
      <div className="legal-panel" onClick={e => e.stopPropagation()}>
        <button className="pdetail-close" onClick={() => onClose()} aria-label={t.close}><X size={24} /></button>
        <h2 id="legal-title">{title}</h2>
        <p className="legal-updated">{updated}</p>
        {sections.map((sec, i) => (
          <section className="legal-sec" key={i}>
            <h3>{sec.h}</h3>
            {sec.p.map((para, j) => <p key={j}>{para}</p>)}
          </section>
        ))}
      </div>
    </div>
  )
}
