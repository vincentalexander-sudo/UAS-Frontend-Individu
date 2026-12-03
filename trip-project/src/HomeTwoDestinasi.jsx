import { useState, useEffect, useRef } from 'react'
import SectionTitle from './SectionTitle.jsx'
import GridDestinasi from './GridDestinasi.jsx'
import Muncul, { useMuncul } from './Muncul.jsx'

const reviews = [
  { name: 'Maydul Islam',  info: 'Nov 2022, Charter Sailboat', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300',
    text: "Thanks to Trip's booking team and their attitude during our charter week, we had an amazing time exploring the Saronic Islands." },
  { name: 'Mariya Soniya', info: 'Nov 2022, Charter Sailboat', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300',
    text: "Thanks to Trip's booking team and their attitude during our charter week, we had an amazing time exploring the Saronic Islands." },
]

function HomeTwoDestinasi({ pindah }) {
  const [destRef, destTampil] = useMuncul(0.25)
  const [testiRef, testiTampil] = useMuncul(0.25)

  const [awal, setAwal] = useState(0)         
  const [arah, setArah] = useState('kiri')  
  const [masukSelesai, setMasukSelesai] = useState(false) 
  const titikAwal = useRef(null)

  const n = reviews.length
  const urutan = reviews.map((_, i) => reviews[(awal + i) % n])

  function geserKiri() {
    setArah('kiri')
    setAwal((a) => (a + 1) % n) 
  }

  function geserKanan() {
    setArah('kanan')
    setAwal((a) => (a - 1 + n) % n)
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setArah('kiri')
      setAwal((a) => (a + 1) % n)
    }, 5000)
    return () => clearTimeout(timer)
  }, [awal, n])

  useEffect(() => {
    if (!testiTampil) return
    const timer = setTimeout(() => setMasukSelesai(true), 1500)
    return () => clearTimeout(timer)
  }, [testiTampil])

  function mulai(e) {
    titikAwal.current = { x: e.clientX, y: e.clientY }
  }

  function selesai(e) {
    const a = titikAwal.current
    titikAwal.current = null
    if (!a) return
    const dx = e.clientX - a.x
    const dy = e.clientY - a.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) geserKiri()
      else geserKanan()
    }
  }

  return (
    <>
      <section className="h2-dest" ref={destRef}>
        <div className="home-two-container">
          <Muncul animasi="fadeInRight" aktif={destTampil}>
            <SectionTitle label="Places To Go" title="The Perfect Destinations" />
          </Muncul>
          <GridDestinasi aktif={destTampil} />
          <Muncul className="text-center mt-5" animasi="zoomIn" delay={1} aktif={destTampil}>
            <a href="#" className="btn btn-outline-cyan" onClick={(e) => pindah(e, 'destinations')}>All Destinations</a>
          </Muncul>
        </div>
      </section>

      <section className="h2-testi" ref={testiRef}>
        <div className="home-two-container">
          <Muncul animasi="fadeInUp" delay={0.4} aktif={testiTampil}>
            <SectionTitle label="Testimonial" title="What Are Customer Says?" />
          </Muncul>
          <div
            className="row g-3 testi-geser"
            onPointerDown={mulai}
            onPointerUp={selesai}
            onPointerCancel={() => { titikAwal.current = null }}
          >
            {urutan.map((r) => (
              <div className={'col-md-6 testi-item testi-dari-' + arah} key={r.name + awal}>
                <div className="h2-testi-card">
                  <div className="h2-testi-person">
                    {/* foto zoom cepat sekali (0,3 detik), lalu judul menyusul */}
                    <Muncul animasi={masukSelesai ? undefined : 'zoomIn'} durasi={0.3} aktif={testiTampil}>
                      <img src={r.image} alt={r.name} draggable={false} />
                    </Muncul>
                    <span className="h2-stars">★★★★★</span>
                  </div>
                  <div>
                    <p>“{r.text}”</p>
                    <h6>{r.name}</h6>
                    <small>{r.info}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="h2-dots">
            {reviews.map((r, i) => (
              <button
                key={r.name}
                type="button"
                className={i === awal ? 'active' : ''}
                onClick={() => { setArah(i > awal ? 'kiri' : 'kanan'); setAwal(i) }}
                aria-label={'Show testimonial from ' + r.name}
              ></button>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeTwoDestinasi
