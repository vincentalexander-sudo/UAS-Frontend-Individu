import { useState, useEffect, useRef } from 'react'
import HomeTwoDestinasi from './HomeTwoDestinasi.jsx'
import HomeTwoLayanan from './HomeTwoLayanan.jsx'
import HomeTwoGaleri from './HomeTwoGaleri.jsx'
import HomeTwoHarga from './HomeTwoHarga.jsx'
import Muncul from './Muncul.jsx'

const ukuranPerahu = ['10 - 20 Meters', '20 - 40 Meters', '40+ Meters']
const heroImages = [
  'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=2000',
  'https://images.pexels.com/photos/5370920/pexels-photo-5370920.jpeg?auto=compress&cs=tinysrgb&w=2000',
]

function BookingCard({ pindah, animasi, delay }) {
  const [pilihan, setPilihan] = useState('')
  const [pesan, setPesan] = useState({ teks: '', ok: false })

  function mulaiBooking(e) {
    if (pilihan === '') {
      setPesan({ teks: 'Please choose the boat meters first.', ok: false })
    } else {
      setPesan({ teks: 'Booking started for ' + pilihan + '.', ok: true })
      pindah(e, 'yachts')
    }
  }

  return (
    <Muncul className="home-two-booking-card" animasi={animasi} delay={delay}>
      <h3>Book For Activities</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">Activity</th>
              <th scope="col">Booking</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <select
                  className="form-select"
                  value={pilihan}
                  onChange={(e) => { setPilihan(e.target.value); setPesan({ teks: '', ok: false }) }}
                  aria-label="Choose boat meters"
                >
                  <option value="">Boat Meters</option>
                  {ukuranPerahu.map((ukuran) => <option key={ukuran} value={ukuran}>{ukuran}</option>)}
                </select>
              </td>
              <td>
                <button type="button" className="btn btn-fill-cyan" onClick={mulaiBooking}>
                  Start Booking
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {pesan.teks !== '' && (
        <p className={'mt-2 mb-0 small ' + (pesan.ok ? 'text-success' : 'text-danger')} role="status">{pesan.teks}</p>
      )}
    </Muncul>
  )
}

function HomeTwo({ pindah }) {
  const [activeSlide, setActiveSlide] = useState(0)

  function playVideo() {
    alert('Yacht video will be available soon.')
  }

  const geser = useRef(null) 

  function showSlide(index) {
    setActiveSlide((index + heroImages.length) % heroImages.length)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setActiveSlide((sekarang) => (sekarang + 1) % heroImages.length)
    }, 5000)
    return () => clearTimeout(timer)
  }, [activeSlide])

  function mulaiGeser(e) {
    if (e.target.closest('button, a')) return // jangan ganggu klik tombol
    geser.current = { x: e.clientX, y: e.clientY }
  }

  function selesaiGeser(e) {
    const awal = geser.current
    geser.current = null
    if (!awal) return
    const dx = e.clientX - awal.x
    const dy = e.clientY - awal.y
    // geser ke kiri -> slide berikutnya, geser ke kanan -> slide sebelumnya
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      showSlide(dx < 0 ? activeSlide + 1 : activeSlide - 1)
    }
  }

  return (
    <main className="home-two">
      <section
        className="home-two-hero"
        onPointerDown={mulaiGeser}
        onPointerUp={selesaiGeser}
        onPointerCancel={() => { geser.current = null }}
      >
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={'home-two-hero-slide' + (index === activeSlide ? ' active' : '')}
            style={{ backgroundImage: "url('" + image + "')" }}
          ></div>
        ))}
        <div className="home-two-hero-content">
          <h1>Boats and Yacht Rental</h1>
          <p>Enjoy the perfect service and luxury yacht charters from start to finish.</p>
          <div className="home-two-hero-actions">
            <a href="#" className="btn btn-hero" onClick={(e) => pindah(e, 'yachts')}>Discover More</a>
            <button type="button" className="home-two-play" onClick={playVideo} aria-label="Play yacht video">
              <i className="bi bi-play-fill"></i>
            </button>
          </div>
        </div>
        <button type="button" className="hero-arrow hero-prev" onClick={() => showSlide(activeSlide - 1)} aria-label="Previous slide">
          <i className="bi bi-chevron-left"></i>
        </button>
        <button type="button" className="hero-arrow hero-next" onClick={() => showSlide(activeSlide + 1)} aria-label="Next slide">
          <i className="bi bi-chevron-right"></i>
        </button>
      </section>

      <section className="home-two-intro">
        <div className="home-two-container">
          <Muncul className="home-two-intro-main" animasi="fadeInUp">
            <img
              src="https://images.pexels.com/photos/27582809/pexels-photo-27582809.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="A guest relaxing aboard a sailing yacht"
            />
            <div>
              <span className="home-two-eyebrow">Who We Are</span>
              <h2>Welcome to Sailing! Best Water Sports Agency in Thailand.</h2>
              <button type="button" className="home-two-intro-play" onClick={playVideo}>
                <span>Play</span>
              </button>
            </div>
            <p>Yachts are places of entertainment, discovery and relaxation. Enjoy an unforgettable adventure on the water with a carefully selected yacht and crew.</p>
            <a href="#" className="home-two-more" onClick={(e) => pindah(e, 'yachts')}>
              More About Us <i className="bi bi-arrow-right"></i>
            </a>
          </Muncul>
          <BookingCard pindah={pindah} animasi="fadeInUp" delay={0.2} />
        </div>
      </section>

      <section className="home-two-activities">
        <div className="home-two-container">
          <div className="row g-3">
            {[1, 2, 3].map((n) => (
              <div className="col-md-4" key={n}>
                <BookingCard pindah={pindah} animasi="fadeInUp" delay={0.15 * n} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeTwoDestinasi pindah={pindah} />
      <HomeTwoLayanan pindah={pindah} />
      <HomeTwoGaleri />
      <HomeTwoHarga pindah={pindah} />
    </main>
  )
}

export default HomeTwo
