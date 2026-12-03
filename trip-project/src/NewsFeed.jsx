import SectionTitle from './SectionTitle.jsx'
import Muncul, { useMuncul } from './Muncul.jsx'

const news = [
  { title: "Explorer yacht unveils exciting itinerary...", image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=500" },
  { title: "Enjoy the view of the shore from a yacht...",  image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=500" },
  { title: "Bahamas announce new yacht charter tax...",    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=500" },
  { title: "Superyacht set to join the charter fleet...",  image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=500" },
]

function NewsFeed({ putih = false, animasi = false }) {
  const [ref, tampil] = useMuncul(0.25)
  const pakai = (nama) => (animasi ? nama : undefined)

  return (
    <section className={'section-pad blog-section' + (putih ? ' bg-putih' : '')} id="blog">
      <div className="container" ref={ref}>
        <Muncul animasi={pakai('rotateIn')} aktif={tampil}>
          <SectionTitle label="Blogs & News" title="Our Latest News Feed" />
        </Muncul>
        <div className="row g-4">
          <Muncul className="col-lg-6" animasi={pakai('fadeInLeft')} aktif={tampil}>
            <div
              className="blog-big"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000')" }}
            >
              <div>
                <small>Boat Trip</small>
                <h4>Top Gorgeous Yachts In The History Of The Boat Sailing</h4>
              </div>
            </div>
          </Muncul>
          <div className="col-lg-6">
            <div className="row g-3">
              {news.map((n) => (
                <Muncul className="col-6" key={n.title} animasi={pakai('fadeInRight')} aktif={tampil}>
                  <div className="blog-card">
                    <img src={n.image} alt={n.title} />
                    <div className="blog-body">
                      <span className="blog-cat">Uncategorized</span>
                      <h6>{n.title}</h6>
                    </div>
                  </div>
              </Muncul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsFeed
