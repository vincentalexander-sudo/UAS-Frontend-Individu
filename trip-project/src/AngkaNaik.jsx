import { useEffect, useState } from 'react'

function AngkaNaik({ nilai, jalan, tunda = 0, durasi = 2000 }) {
  const cocok = /^(\d+)(.*)$/.exec(nilai)
  const target = cocok ? Number(cocok[1]) : 0
  const akhiran = cocok ? cocok[2] : ''
  const [angka, setAngka] = useState(0)

  useEffect(() => {
    if (!jalan || !cocok) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAngka(target)
      return
    }
    let frame
    const timer = setTimeout(() => {
      const mulai = performance.now()
      const langkah = (sekarang) => {
        const t = Math.min((sekarang - mulai) / durasi, 1)
        setAngka(Math.round(target * (1 - Math.pow(1 - t, 3)))) // melambat di akhir
        if (t < 1) frame = requestAnimationFrame(langkah)
      }
      frame = requestAnimationFrame(langkah)
    }, tunda * 1000)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [jalan, target, tunda, durasi]) 

  if (!cocok) return nilai
  return angka + akhiran
}

export default AngkaNaik
