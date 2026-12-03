import { useState, useRef, useEffect } from 'react'
import Muncul from './Muncul.jsx'

const durasiSewa = ['Half Day (4 jam)', 'Full Day (8 jam)', 'Sunset Cruise (3 jam)', 'Overnight (2 hari)']

function PencarianKapal({ pindah }) {
  const [jemput, setJemput] = useState('')
  const [durasi, setDurasi] = useState('')
  const [jenis, setJenis] = useState('')
  const [pesanError, setPesanError] = useState('')
  const [dropdownDurasi, setDropdownDurasi] = useState(false)
  const dropdownRef = useRef(null)

  // Tutup dropdown Rental Duration kalau pengguna mengklik di luar dropdown
  useEffect(() => {
    function klikLuar(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownDurasi(false)
      }
    }
    document.addEventListener('click', klikLuar)
    return () => document.removeEventListener('click', klikLuar)
  }, [])

  const today = new Date()
  const tanggalHariIni = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  function cari(e) {
    e.preventDefault()

    if (!jemput) {
      setPesanError('Please choose a pick-up date.')
      return
    }
    if (jemput < tanggalHariIni) {
      setPesanError('Pick-up date cannot be in the past.')
      return
    }
    if (!durasi) {
      setPesanError('Please select a rental duration.')
      return
    }

    setPesanError('')
    pindah(e, 'yachts')
  }

  function pilihDurasi(d) {
    setDurasi(d)
    setDropdownDurasi(false)
    setPesanError('')
  }

  return (
    <Muncul className="search-wrap" animasi="fadeInUp">
      <div className="container">
        <form className="search-card" onSubmit={cari}>
          <div className="search-field">
            <label htmlFor="tglJemput">Pick - Up Date</label>
            <input
              type="date"
              id="tglJemput"
              className="form-control"
              value={jemput}
              min={tanggalHariIni}
              onChange={(e) => {
                setJemput(e.target.value)
                setPesanError('')
              }}
              required
            />
          </div>
          <div className="search-field">
            <label htmlFor="durasiSewa">Rental Duration</label>
            <div className="dropdown" ref={dropdownRef}>
              <button
                type="button"
                id="durasiSewa"
                className="btn dropdown-toggle search-dropdown-btn"
                aria-expanded={dropdownDurasi}
                onClick={() => setDropdownDurasi((buka) => !buka)}
                aria-invalid={pesanError.includes('duration') ? 'true' : 'false'}
              >
                {durasi || 'Select Duration'}
              </button>
              <ul className={'dropdown-menu w-100' + (dropdownDurasi ? ' show' : '')} aria-labelledby="durasiSewa">
                {durasiSewa.map((d) => (
                  <li key={d}>
                    <button type="button" className={'dropdown-item' + (durasi === d ? ' active' : '')} onClick={() => pilihDurasi(d)}>
                      {d}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="search-field">
            <label htmlFor="jenisKapal">Select Make</label>
            <select id="jenisKapal" className="form-select" value={jenis} onChange={(e) => setJenis(e.target.value)}>
              <option value="">All Makes</option>
              <option value="Boat">Boat</option>
              <option value="Ship">Ship</option>
              <option value="Boat Speed">Boat Speed</option>
            </select>
          </div>
          <button type="submit" className="btn-search">Search</button>
        </form>
        {pesanError && (
          <div className="search-error" role="alert">
            {pesanError}
          </div>
        )}
      </div>
    </Muncul>
  )
}

export default PencarianKapal