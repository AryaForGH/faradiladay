import { useMemo, useState } from 'react'
import { Camera, Heart } from 'lucide-react'
import birthdayContent from '../data/birthdayContent.js'
import PhotoLightbox from './PhotoLightbox.jsx'

const photoAssets = import.meta.glob('../assets/photos/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export default function PhotoGallery() {
  const [activePhoto, setActivePhoto] = useState(null)
  const photos = useMemo(() => Array.from({ length: 14 }, (_, index) => {
    const number = String(index + 1).padStart(2, '0')
    const file = `photo-${number}.jpeg`
    const image = Object.entries(photoAssets).find(([path]) => path.endsWith(`/${file}`))?.[1]
    return { file, image, caption: birthdayContent.photoCaptions[index] }
  }), [])

  return (
    <section className="memories-section section-wrap" id="memories">
      <div className="section-heading reveal">
        <span className="section-eyebrow"><span /> LITTLE PIECES OF US <span /></span>
        <h2>Our <em>Memories</em></h2>
        <p>Fourteen little glimpses of the most beautiful girl in my world.</p>
      </div>
      <div className="scrapbook reveal">
        {photos.map((photo, index) => (
          <button className={`polaroid polaroid-${index + 1}${photo.image ? '' : ' polaroid-empty'}`} key={photo.file} onClick={() => setActivePhoto(index)} aria-label={`Open photo ${index + 1}: ${photo.caption}`}>
            <span className="polaroid-image">
              {photo.image ? (
                <img src={photo.image} alt={photo.caption || `Memory ${index + 1}`} loading="lazy" />
              ) : (
                <span className="photo-placeholder">
                  <Camera size={24} />
                  <span>your memory<br /><code>{photo.file}</code></span>
                  <Heart size={12} fill="currentColor" />
                </span>
              )}
            </span>
            <span className="polaroid-caption">{photo.caption || `A memory to keep #${index + 1}`}</span>
            <span className="polaroid-tape" />
          </button>
        ))}
      </div>
      <p className="gallery-note"><Heart size={12} fill="currentColor" /> Your memories, in their own little gallery</p>
      {activePhoto !== null && <PhotoLightbox photos={photos} index={activePhoto} onClose={() => setActivePhoto(null)} onNavigate={setActivePhoto} />}
    </section>
  )
}
