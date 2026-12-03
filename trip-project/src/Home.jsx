import HeroSlider from './HeroSlider.jsx'
import SectionTitle from './SectionTitle.jsx'
import KartuYacht from './KartuYacht.jsx'
import GridDestinasi from './GridDestinasi.jsx'
import PencarianKapal from './PencarianKapal.jsx'
import TentangKami from './TentangKami.jsx'
import WelcomeBanner from './WelcomeBanner.jsx'
import NewsFeed from './NewsFeed.jsx'
import Muncul, { useMuncul } from './Muncul.jsx'
import AngkaNaik from './AngkaNaik.jsx'
import Testimoni from './Testimoni.jsx'

const arahKartu = ['fadeInLeft', 'fadeInUp', 'fadeInRight']
const arahStat = ['fadeInDown', 'fadeInUp', 'fadeInUp', 'fadeInRight']
const animasiGuide = [
  { animasi: 'fadeInUp', durasi: 2.2 },
  { animasi: 'fadeInUp', durasi: 1.6 },
  { animasi: 'fadeInUp', durasi: 1 },
  { animasi: 'fadeInRight', durasi: 1 },
]

const yachts = [
  { id: 1, name: "Aperahama Yacht",     type: "Luxury",  hargaMin: 10, hargaMax: 300, rating: "4.00",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800" },
  { id: 2, name: "Pershing 2023 Yacht", type: "Speed",   hargaMin: 10, hargaMax: 300, rating: "4.00",
    image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=800" },
  { id: 3, name: "Parahita Yacht",      type: "Sailing", hargaMin: 10, hargaMax: 300, rating: "4.00",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800" },
]

const guides = [
  { name: "James Estrada", role: "Captain",        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500" },
  { name: "Albert Keys",   role: "Second Captain", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500" },
  { name: "Anthony Allen", role: "Skipper",        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500" },
  { name: "Micah Click",   role: "Skipper",        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500" },
]

const testimonials = [
  { name: "Eliza Marsh",  image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" },
  { name: "Robert Wills", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" },
  { name: "Daniel Lane",  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200" },
]

const features = [
  { icon: "bi-gear",           title: "Charter Guide" },
  { icon: "bi-tv",             title: "TV And Music" },
  { icon: "bi-bar-chart-fill", title: "Yacht Service" },
  { icon: "bi-wifi",           title: "Free Wifi" },
  { icon: "bi-calendar-event", title: "Event Planing" },
  { icon: "bi-globe",          title: "Unbiased global" },
]

const stats = [
  { value: "914K +", label: "Yachts to See" },
  { value: "124K +", label: "Charter Destination" },
  { value: "75K +",  label: "Year In Business" },
  { value: "85K +",  label: "Yachts Sold" },
]

const LOREM = 'Vestibulum eu quam nec neque pellentesje efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.'

function Home({ pindah }) {
  const [fleetRef, fleetTampil] = useMuncul(0.3)
  const [destRef, destTampil] = useMuncul(0.25)
  const [statRef, statTampil] = useMuncul(0.4)
  const [fiturRef, fiturTampil] = useMuncul(0.2)
  const [guideRef, guideTampil] = useMuncul(0.25)

  function putarVideo() {
    alert('Video Trip akan diputar di sini.')
  }

  function bagikan(nama) {
    alert('Profil ' + nama + ' siap dibagikan.')
  }

  return (
    <>
      <HeroSlider pindah={pindah} />
      <PencarianKapal pindah={pindah} />
      <TentangKami pindah={pindah} />
      <WelcomeBanner pindah={pindah} />

      {/* Fleet of Luxury Boats */}
      <section className="section-pad">
        <div className="container" ref={fleetRef}>
          <Muncul animasi="zoomIn" aktif={fleetTampil}>
            <SectionTitle label="Our Best Yachts" title="Fleet of Luxury Boats" />
          </Muncul>
          <div className="row">
            {yachts.map((y, i) => <KartuYacht key={y.id} yacht={y} animasi={arahKartu[i]} aktif={fleetTampil} />)}
          </div>
          <Muncul className="text-center mt-3" animasi="fadeInLeft" delay={1} aktif={fleetTampil}>
            <a href="#" className="btn btn-outline-cyan" onClick={(e) => pindah(e, 'yachts')}>View All Yachts</a>
          </Muncul>
        </div>
      </section>

      {/* What We Offer */}
      <section className="offer-section">
        <div className="container">
          <div className="row">
            <Muncul className="col-lg-4 offset-lg-3" animasi="fadeInUp">
              <span className="label-script">Explore</span>
              <h2 className="section-title mb-5">What We Offer</h2>
              <div className="row g-3 mb-5">
                <div className="col-4">
                  <div className="offer-circle"><i className="bi bi-water"></i></div>
                  <div className="offer-item">Yacht</div>
                </div>
                <div className="col-4">
                  <div className="offer-circle"><i className="bi bi-compass"></i></div>
                  <div className="offer-item">Yacht Charters</div>
                </div>
                <div className="col-4">
                  <div className="offer-circle"><i className="bi bi-shuffle"></i></div>
                  <div className="offer-item">Management</div>
                </div>
              </div>
              <a href="#" className="btn btn-fill-cyan" onClick={(e) => pindah(e, 'yachts')}>Learn More</a>
            </Muncul>
          </div>
        </div>
      </section>

      {/* The Perfect Destinations */}
      <section className="section-pad">
        <div className="container" ref={destRef}>
          <Muncul animasi="fadeInRight" aktif={destTampil}>
            <SectionTitle label="Places To Go" title="The Perfect Destinations" />
          </Muncul>
          <GridDestinasi aktif={destTampil} />
          {/* tombol muncul setelah semua kotak selesai masuk */}
          <Muncul className="text-center mt-5" animasi="zoomIn" delay={1} aktif={destTampil}>
            <a href="#" className="btn btn-outline-cyan" onClick={(e) => pindah(e, 'destinations')}>All Destinations</a>
          </Muncul>
        </div>
      </section>

      {/* Video + Statistik */}
      <section className="video-section">
        <Muncul animasi="zoomIn">
          <button className="btn-play" onClick={putarVideo}>Play</button>
        </Muncul>
      </section>

      <section className="stats-band">
        <div className="container">
          <div className="row g-3" ref={statRef}>
            {stats.map((s, i) => (
              <Muncul className="col-6 col-md-3" key={s.label} animasi={arahStat[i]} delay={0.4} aktif={statTampil}>
                <div className="stat-item"><h3><AngkaNaik nilai={s.value} jalan={statTampil} tunda={0.4} /></h3><small>{s.label}</small></div>
              </Muncul>
            ))}
          </div>
        </div>
      </section>

      {/* Our Way to Success */}
      <section className="section-pad">
        <div className="container" ref={fiturRef}>
          <Muncul animasi="fadeInUp" aktif={fiturTampil}>
            <SectionTitle label="Basic Features" title="Our Way to Success" />
          </Muncul>
          <div className="row g-4">
            {features.map((f, i) => (
              <Muncul className="col-lg-4 col-md-6" key={f.title} animasi="fadeInUp" delay={0.15 * (i + 1)} aktif={fiturTampil}>
                <div className="feature-card">
                  <i className={'bi ' + f.icon}></i>
                  <h5>{f.title}</h5>
                  <p>{LOREM}</p>
                </div>
              </Muncul>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimoni daftar={testimonials} />

      {/* Meet Our Excellent Guides */}
      <section className="section-pad">
        <div className="container" ref={guideRef}>
          <SectionTitle label="Our Team" title="Meet Our Excellent Guides" />
          <div className="row g-4">
            {guides.map((g, i) => (
              <Muncul className="col-lg-3 col-md-6" key={g.name} animasi={animasiGuide[i].animasi} durasi={animasiGuide[i].durasi} aktif={guideTampil}>
                <div className="guide-card">
                  <div className="guide-photo">
                    <img src={g.image} alt={g.name} />
                    <button type="button" className="btn-share" aria-label={'Share ' + g.name} onClick={() => bagikan(g.name)}>
                      <i className="bi bi-share-fill"></i>
                    </button>
                  </div>
                  <div className="guide-info">
                    <h6>{g.name}</h6>
                    <small>{g.role}</small>
                  </div>
                </div>
              </Muncul>
            ))}
          </div>
        </div>
      </section>

      {/* Blogs & News */}
      <NewsFeed animasi />
    </>
  )
}

export default Home
