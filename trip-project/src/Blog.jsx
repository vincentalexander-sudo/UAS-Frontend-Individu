import PageHeader from './PageHeader.jsx'
import NewsFeed from './NewsFeed.jsx'
import Muncul, { useMuncul } from './Muncul.jsx'

const artikel = [
  { title: 'Top Gorgeous Yachts In The History Of The Boat Sailing', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=700' },
  { title: 'Bahamas announce new yacht charter tax...',              image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=700' },
  { title: 'Superyacht set to join the charter fleet...',            image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=700' },
]

function Blog({ pindah }) {
  const [kartuRef, kartuTampil] = useMuncul(0.25)

  return (
    <>
      <PageHeader variant="blog" title="Our Blog" pindah={pindah} />

      <section className="section-pad">
        <div className="container">
          <div className="row g-4" ref={kartuRef}>
            {artikel.map((a) => (
              <Muncul className="col-lg-4 col-md-6" key={a.title} animasi="rotateIn" aktif={kartuTampil}>
                <article className="bgrid-card">
                  <div className="bgrid-img">
                    <img src={a.image} alt={a.title} />
                  </div>
                  <div className="bgrid-body">
                    <small><i className="bi bi-person me-2"></i>trip</small>
                    <h5>{a.title}</h5>
                    <a href="#" onClick={(e) => pindah(e, 'contact')}>Read More <i className="bi bi-arrow-right"></i></a>
                  </div>
                </article>
              </Muncul>
            ))}
          </div>
        </div>
      </section>

      <NewsFeed putih animasi />
    </>
  )
}

export default Blog