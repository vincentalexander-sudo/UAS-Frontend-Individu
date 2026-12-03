import { useRef } from 'react'

function Navbar({ halaman, pindah }) {
  const togglerRef = useRef(null)
  const menuRef = useRef(null)

  function pergi(e, tujuanHalaman, idTujuan) {
    if (menuRef.current && menuRef.current.classList.contains('show') && togglerRef.current) {
      togglerRef.current.click()
    }
    pindah(e, tujuanHalaman, idTujuan)
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-tripzap sticky-top">
      <div className="container-xxl">
        <a className="navbar-brand" href="#" onClick={(e) => pergi(e, 'home')}>
          <img className="logo-img" src="/logo.png" alt="TripZap" />
        </a>
        <button className="navbar-toggler" type="button" ref={togglerRef} aria-label="Toggle navigation" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav" ref={menuRef}>
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item dropdown">
              <a className={'nav-link dropdown-toggle' + (halaman === 'home' || halaman === 'home-two' ? ' active' : '')} href="#" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}>Home</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#" onClick={(e) => pergi(e, 'home')}>Home</a></li>
                <li><a className="dropdown-item" href="#" onClick={(e) => pergi(e, 'home-two')}>Home Two</a></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a className={'nav-link dropdown-toggle' + (halaman === 'yachts' ? ' active' : '')} href="#" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}>Yesht Rent</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#" onClick={(e) => pergi(e, 'yachts')}>Our Yachts</a></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a className={'nav-link dropdown-toggle' + (halaman === 'destinations' || halaman === 'destination-details' ? ' active' : '')} href="#" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}>Destinations</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#" onClick={(e) => pergi(e, 'destinations')}>Popular Destinations</a></li>
                <li><a className="dropdown-item" href="#" onClick={(e) => pergi(e, 'destination-details')}>Destinations Details</a></li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a className={'nav-link dropdown-toggle' + (halaman === 'blog' ? ' active' : '')} href="#" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}>Blog</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#" onClick={(e) => pergi(e, 'blog')}>Blog Grid</a></li>
              </ul>
            </li>
            <li className="nav-item">
              <a className={'nav-link' + (halaman === 'contact' ? ' active' : '')} href="#" onClick={(e) => pergi(e, 'contact')}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
