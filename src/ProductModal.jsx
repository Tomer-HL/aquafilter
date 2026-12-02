import { X, Search, ShieldCheck, Wrench, Award, Gift, Check, Phone, Star, Droplets, ShowerHead, Flame, WashingMachine } from 'lucide-react'

// Maps banner-benefit keys → matching Lucide icons (kept semantically close to
// the original banner icons: drop / faucet-pipes / boiler / savings).
const benefitIconMap = { drop: Droplets, pipes: ShowerHead, boiler: Flame, savings: WashingMachine }

// Product details modal (level 1) — full banner information
export default function ProductModal({ t, details, onClose, onZoom }) {
  return (
    <div className="pdetail" role="dialog" aria-modal="true" aria-labelledby="pd-title" onClick={() => onClose()}>
      <div className="pdetail-panel" onClick={e => e.stopPropagation()}>
        <button className="pdetail-close" onClick={() => onClose()} aria-label={t.close}><X size={24} /></button>
        <div className="pdetail-grid">
          <div className="pdetail-media-col">
            <button className="pdetail-media" onClick={() => onZoom(details)} aria-label={t.mainFilters.zoomHint}>
              <span className="model-water" aria-hidden="true" />
              <img src={details.img} alt={details.name} />
              <span className="zoom-hint" aria-hidden="true"><Search size={16} /></span>
            </button>
            <p className="pdetail-hint">{t.mainFilters.zoomHint}</p>
            <p className="pdetail-disclaimer">*{t.mainFilters.disclaimer}</p>
          </div>

          <div className="pdetail-info">
            <h2 id="pd-title">{details.name}</h2>
            {details.model && <span className="pdetail-model">{details.model}</span>}
            <p className="pdetail-desc">{details.bannerDesc}</p>

            <div className="pdetail-tags">
              <span className="ptag ptag-warranty"><ShieldCheck size={15} /> {details.warranty}</span>
              <span className="ptag"><Wrench size={15} /> {t.mainFilters.install}</span>
              {details.origin?.map((o, j) => <span className="ptag ptag-il" key={'o'+j}><Award size={15} /> {o}</span>)}
            </div>

            <div className="pdetail-gift"><Gift size={18} /> <b>{t.mainFilters.giftLabel}</b> {t.mainFilters.gift}</div>

            <h3 className="pdetail-subhead">{t.mainFilters.benefitsHead}</h3>
            <ul className="pdetail-benefits">
              {t.mainFilters.benefits.map((b, j) => {
                const Icon = benefitIconMap[b.icon] || Check
                return <li key={j}><span className="pb-ic"><Icon size={18} /></span> {b.label}</li>
              })}
            </ul>

            <div className="pdetail-certs">
              <span className="pdetail-certs-label">{t.mainFilters.certsLabel}:</span>
              {details.certs.map((c, j) => <span className="pcert" key={j}>{c}</span>)}
            </div>

            <div className="pdetail-actions">
              <a className="btn btn-primary" href="tel:0506830881"><Phone size={16} /> {t.mainFilters.orderCta}</a>
              <a className="btn btn-ghost" href={t.mainFilters.madragUrl} target="_blank" rel="noopener noreferrer"><Star size={16} /> {t.mainFilters.madragLabel}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
