import SectionTitle from './SectionTitle.jsx'

const galeri = [
  { kelas: 'g-wide', alt: 'Relaxing on deck',  image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800' },
  { kelas: 'g-wide', alt: 'Sailing the mast',  image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800' },
  { kelas: 'g-small', alt: 'Couple on a boat', image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=600' },
  { kelas: 'g-small', alt: 'Rope and sea',     image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=600' },
  { kelas: 'g-small', alt: 'Family sailing',   image: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=600' },
]

const guides = [
  { name: 'James Estrada', role: 'Captain',        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500' },
  { name: 'Albert Keys',   role: 'Second Captain', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500' },
  { name: 'Anthony Allen', role: 'Skipper',        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500' },
  { name: 'Micah Click',   role: 'Skipper',        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500' },
]

function HomeTwoGaleri() {
  function bagikan(nama) {
    alert('Profil ' + nama + ' siap dibagikan.')
  }

  return (
    <>
      <section className="h2-explore">
        <div className="home-two-container">
          <span className="h2-eyebrow">Latest Model</span>
          <h2 className="h2-left-title">Explore the beauty of our exhibition.</h2>
          <div className="h2-gallery">
            {galeri.map((g, i) => (
              <div key={i} className={'h2-gallery-item ' + g.kelas}>
                <img src={g.image} alt={g.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-guides">
        <div className="home-two-container">
          <SectionTitle label="Our Team" title="Meet Our Excellent Guides" />
          <div className="row g-4">
            {guides.map((g) => (
              <div className="col-lg-3 col-md-6" key={g.name}>
                <div className="guide-card">
                  <div className="guide-photo">
                    <img src={g.image} alt={g.name} />
                    <button type="button" className="btn-share" onClick={() => bagikan(g.name)} aria-label={'Share ' + g.name}>
                      <i className="bi bi-share-fill"></i>
                    </button>
                  </div>
                  <div className="guide-info">
                    <h6>{g.name}</h6>
                    <small>{g.role}</small>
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

export default HomeTwoGaleri
