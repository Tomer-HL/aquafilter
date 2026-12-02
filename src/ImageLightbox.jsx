import { X } from 'lucide-react'

// Enlarged product image (level 2) — opened from the details modal
export default function ImageLightbox({ t, zoom, onClose }) {
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={zoom.name} onClick={() => onClose()}>
      <button className="lightbox-close" onClick={() => onClose()} aria-label={t.close}><X size={26} /></button>
      <figure className="lightbox-fig" onClick={e => e.stopPropagation()}>
        <div className="lightbox-frame">
          <span className="model-water" aria-hidden="true" />
          <img src={zoom.img} alt={zoom.name} />
        </div>
        <figcaption>{zoom.name}</figcaption>
      </figure>
    </div>
  )
}
