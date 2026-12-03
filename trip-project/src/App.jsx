import { useState } from 'react'
import './App.css'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Home from './Home.jsx'
import HomeTwo from './HomeTwo.jsx'
import Yachts from './Yachts.jsx'
import Destinations from './Destinations.jsx'
import DestinationDetails from './DestinationDetails.jsx'
import Blog from './Blog.jsx'
import Contact from './Contact.jsx'
import CtaSection from './CtaSection.jsx'
import ScrollChat from './ScrollChat.jsx'

function App() {
  const [halaman, setHalaman] = useState('home')

  function pindah(e, tujuanHalaman, idTujuan) {
    e.preventDefault()
    setHalaman(tujuanHalaman)
    setTimeout(function () {
      const elemen = idTujuan ? document.getElementById(idTujuan) : null
      if (elemen) {
        elemen.scrollIntoView()
      } else {
        window.scrollTo(0, 0)
      }
    }, 0)
  }

  let isi
  if (halaman === 'home-two') {
    isi = <HomeTwo pindah={pindah} />
  } else if (halaman === 'yachts') {
    isi = <Yachts />
  } else if (halaman === 'destinations') {
    isi = <Destinations pindah={pindah} />
  } else if (halaman === 'destination-details') {
    isi = <DestinationDetails pindah={pindah} />
  } else if (halaman === 'blog') {
    isi = <Blog pindah={pindah} />
  } else if (halaman === 'contact') {
    isi = <Contact pindah={pindah} />
  } else {
    isi = <Home pindah={pindah} />
  }

  const tampilkanCta = halaman === 'home'

  return (
    <>
      <Navbar halaman={halaman} pindah={pindah} />
      {isi}
      {tampilkanCta && <CtaSection pindah={pindah} />}
      <Footer pindah={pindah} />
      <ScrollChat />
    </>
  )
}

export default App