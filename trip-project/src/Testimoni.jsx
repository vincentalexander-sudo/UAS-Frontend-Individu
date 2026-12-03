import { useEffect, useRef, useState } from 'react'
import SectionTitle from './SectionTitle.jsx'
import Muncul from './Muncul.jsx'

function Testimoni({ daftar }) {
  const [awal, setAwal] = useState(0)       
  const [arah, setArah] = useState('kiri')   
  const titikAwal = useRef(null)

  const n = daftar.length
  const urutan = daftar.map((_, i) => daftar[(awal + i) % n])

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
    <section className="testi-section">
      <div className="container">
        <Muncul animasi="fadeInLeft">
          <SectionTitle label="Testimonials" title="The Best Days Are Spent" />
        </Muncul>
        <div
          className="row g-4 text-center testi-geser"
          onPointerDown={mulai}
          onPointerUp={selesai}
          onPointerCancel={() => { titikAwal.current = null }}
        >
          {urutan.map((t) => (
            <div className={'col-md-4 testi-item testi-dari-' + arah} key={t.name + awal}>
              <p className="testi-text">Your appreciation means the world to us, and we’re delighted that you enjoyed your charter</p>
              <img className="testi-avatar" src={t.image} alt={t.name} draggable={false} />
              <h6 className="mt-2 mb-0">{t.name}</h6>
              <small>Charter Guest</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimoni
