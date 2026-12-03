import PageHeader from './PageHeader.jsx'
import SectionTitle from './SectionTitle.jsx'
import { kapal } from './HomeTwoLayanan.jsx'

function DestinationDetails({ pindah }) {
  return (
    <>
      <PageHeader variant="details" title="Destinations Details" pindah={pindah} />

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
                    <p>12 Guests . 6 Beds . 2 Cabins . 1 Bathroom</p>
                    <div className="h2-boat-bottom">
                      <strong>${k.harga} / week</strong>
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

export default DestinationDetails
