import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import './Gallery.css'

const photos = [
  {
    src: '/images/teburger-hamburguer-01.jpg',
    title: 'Hambúrguer TeBurger',
  },
  {
    src: '/images/teburger-cachorro-quente.jpg',
    title: 'Cachorro-quente TeBurger',
  },
  {
    src: '/images/teburger-hamburguer-02.jpg',
    title: 'Hambúrguer TeBurger',
  },
]

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  return (
    <section className="gallery-section" id="galeria">
      <div className="gallery-container">
        <span className="gallery-label">NOSSOS LANCHES</span>

        <h2>
          Um sabor que dá <span>água na boca.</span>
        </h2>

        <p className="gallery-description">
          Confira alguns dos nossos lanches preparados com muito capricho.
        </p>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              className="gallery-item"
              key={index}
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`Ampliar ${photo.title}`}
            >
              <img src={photo.src} alt={photo.title} />
              <span className="gallery-zoom">
                <ZoomIn size={25} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Fechar imagem"
          >
            <X size={30} />
          </button>

          <img
            src={selectedPhoto.src}
            alt={selectedPhoto.title}
            onClick={(event) => event.stopPropagation()}
          />

          <p>{selectedPhoto.title}</p>
        </div>
      )}
    </section>
  )
}