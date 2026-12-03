import { useState } from 'react'
import Muncul from './Muncul.jsx'

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=2070",
    title: "Our Premier Boats",
  },
  {
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=2070",
    title: "Boats and Yacht Rentals",
  },
]

function HeroSlider({ pindah }) {
  const [aktif, setAktif] = useState(0)

  function tampilkan(nomor) {
    if (nomor < 0) {
      setAktif(heroSlides.length - 1)
    } else if (nomor >= heroSlides.length) {
      setAktif(0)
    } else {
      setAktif(nomor)
    }
  }

  return (
    <section className="hero">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.image}
          className={'hero-slide' + (i === aktif ? ' active' : '')}
          style={{ backgroundImage: "url('" + slide.image + "')" }}
        ></div>
      ))}

      <button type="button" className="hero-arrow hero-prev" onClick={() => tampilkan(aktif - 1)} aria-label="Previous slide">
        <i className="bi bi-chevron-left"></i>
      </button>
      <button type="button" className="hero-arrow hero-next" onClick={() => tampilkan(aktif + 1)} aria-label="Next slide">
        <i className="bi bi-chevron-right"></i>
      </button>

      <div className="hero-content">
        <Muncul className="container" animasi="fadeInUp" delay={0.7}>
          <h1 key={heroSlides[aktif].title}>{heroSlides[aktif].title}</h1>
          <p>Enjoy the perfect service and luxury</p>
          <a href="#" className="btn btn-hero" onClick={(e) => pindah(e, 'yachts')}>Discover More</a>
        </Muncul>
      </div>

    </section>
  )
}

export default HeroSlider
