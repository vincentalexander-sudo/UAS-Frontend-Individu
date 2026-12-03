import { useEffect, useRef, useState } from 'react'

export function useMuncul(batas = 0.2) {
  const ref = useRef(null)
  const [tampil, setTampil] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setTampil(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTampil(true)
        observer.disconnect()
      }
    }, { threshold: batas })
    observer.observe(el)
    return () => observer.disconnect()
  }, [batas])

  return [ref, tampil]
}

// Pembungkus animasi masuk (gaya animate.css): fadeInUp, fadeInLeft, fadeInRight, zoomIn.
// - animasi: nama animasi (kosong = tanpa animasi)
// - durasi: lama animasi dalam detik (bawaan 1 detik)
// - delay: jeda dalam detik sebelum animasi mulai
// - aktif: kalau diisi, animasi dipicu dari luar (supaya beberapa elemen muncul barengan)
function Muncul({ animasi, delay = 0, durasi, aktif, className = '', children }) {
  const [ref, tampilSendiri] = useMuncul()

  if (!animasi) return <div className={className}>{children}</div>

  const jalan = aktif === undefined ? tampilSendiri : aktif
  const kelas = [className, 'muncul', 'muncul-' + animasi, jalan ? 'muncul-on' : ''].filter(Boolean).join(' ')

  return (
    <div ref={ref} className={kelas} style={{ animationDelay: delay + 's', ...(durasi ? { animationDuration: durasi + 's' } : {}) }}>
      {children}
    </div>
  )
}

export default Muncul
