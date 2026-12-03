import SectionTitle from './SectionTitle.jsx'
import Muncul, { useMuncul } from './Muncul.jsx'

const alasan = [
  { icon: 'bi-compass',        title: 'Skippered charter' },
  { icon: 'bi-life-preserver', title: 'Skippered charter' },
  { icon: 'bi-hourglass-split', title: 'Super easy booking' },
  { icon: 'bi-basket',         title: 'Whole crew included' },
  { icon: 'bi-water',          title: 'Cabin cruiser' },
  { icon: 'bi-tools',          title: 'Skippered Charter' },
  { icon: 'bi-bicycle',        title: 'Boat Sailing' },
  { icon: 'bi-star',           title: '5 Star Hotels' },
  { icon: 'bi-calendar-event', title: 'Event Planning' },
]

const animasiAlasan = [
  { animasi: 'fadeInLeft',  durasi: 2 },   { animasi: 'fadeInDown', durasi: 1 }, { animasi: 'fadeInRight', durasi: 2 },
  { animasi: 'fadeInLeft',  durasi: 1.4 }, { animasi: 'fadeInUp',   durasi: 1 }, { animasi: 'fadeInRight', durasi: 1.4 },
  { animasi: 'fadeInLeft',  durasi: 0.8 }, { animasi: 'fadeInUp',   durasi: 1 }, { animasi: 'fadeInRight', durasi: 0.8 },
]

export const kapal = [
  { name: 'Boats De La Presquile', lokasi: 'Central Croatia', harga: 7500, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=500' },
  { name: 'Aquavita Boats',        lokasi: 'New York USA',    harga: 8500, image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=500' },
  { name: 'Axioma Boats',          lokasi: 'Central Croatia', harga: 7200, image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=500' },
  { name: 'Alphas Yacht',          lokasi: 'New York USA',    harga: 7600, image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=500' },
  { name: 'Turners Yacht',         lokasi: 'Central Croatia', harga: 6400, image: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=500' },
  { name: 'Bali Seagull',          lokasi: 'New York USA',    harga: 7100, image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=500' },
]

function HomeTwoLayanan({ pindah }) {
  const [whyRef, whyTampil] = useMuncul(0.2)

  function pesan(nama) {
    alert('Booking request sent for "' + nama + '".\nOur team will confirm availability shortly.')
  }

  return (
    <>
      <section className="h2-why" ref={whyRef}>
        <div className="home-two-container">
          <Muncul animasi="fadeInDown" aktif={whyTampil}>
            <SectionTitle label="What We Do" title="Why Choose Us" />
          </Muncul>
          <div className="row g-3">
            {alasan.map((a, i) => (
              <Muncul className="col-lg-4 col-md-6" key={i} animasi={animasiAlasan[i].animasi} durasi={animasiAlasan[i].durasi} aktif={whyTampil}>
                <div className="h2-why-card">
                  <span className="h2-why-icon"><i className={'bi ' + a.icon}></i></span>
                  <div>
                    <h6>{a.title}</h6>
                    <p>Perfectly simple &amp; easy to book in our hour, when our crew is ready.</p>
                  </div>
                </div>
              </Muncul>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-season">
        <div className="home-two-container">
          <SectionTitle label="Book Today" title="Yacht & Boats For All Seasons" />
          <div className="row g-4">
            {kapal.map((k) => (
              <div className="col-lg-6" key={k.name}>
                <div className="h2-boat-card">
                  <img src={k.image} alt={k.name} />
                  <div className="h2-boat-body">
                    <div className="h2-boat-top">
                      <span className="h2-boat-loc">{k.lokasi}</span>
                      <span className="h2-boat-rate"><i className="bi bi-star-fill"></i> 4.5/5</span>
                    </div>
                    <h6>{k.name}</h6>
                    <p>12 Guests · 6 Beds · 2 Cabins · 1 Bathroom</p>
                    <div className="h2-boat-bottom">
                      <strong>${k.harga} / week</strong>
                      <button type="button" className="btn-book" onClick={() => pesan(k.name)}>Book Now</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeTwoLayanan
