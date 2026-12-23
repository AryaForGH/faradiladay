import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function PhotoLightbox({ photos, index, onClose, onNavigate }) {
  const photo = photos[index]

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onNavigate((index + photos.length - 1) % photos.length)
      if (event.key === 'ArrowRight') onNavigate((index + 1) % photos.length)
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.classList.add('modal-open')
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [index, onClose, onNavigate, photos.length])

  const move = (offset) => onNavigate((index + offset + photos.length) % photos.length)

  return (
    <div className="lightbox-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="lightbox-content" role="dialog" aria-modal="true" aria-label="Photo viewer">
        <button className="lightbox-close" onClick={onClose} aria-label="Close photo"><X size={20} /></button>
        <button className="lightbox-arrow lightbox-prev" onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft size={24} /></button>
        <figure className="lightbox-photo">
          {photo.image ? <img src={photo.image} alt={photo.caption || `Memory ${index + 1}`} /> : (
            <div className="lightbox-placeholder"><span>♡</span><strong>A little memory goes here</strong><code>{photo.file}</code></div>
          )}
          <figcaption>{photo.caption} <span>· &nbsp;{String(index + 1).padStart(2, '0')} / 15</span></figcaption>
        </figure>
        <button className="lightbox-arrow lightbox-next" onClick={() => move(1)} aria-label="Next photo"><ChevronRight size={24} /></button>
      </div>
    </div>
  )
}
