import { useRef } from 'react'
import SectionTitle from './SectionTitle.jsx'

const fitur = ['Free breakfast', 'Free Champagne', 'Special Treatment', '24/7 Full Support', 'Delicious dinner']

const paket = [
  { nama: 'Basic Package',   harga: 55, aktif: [true, true, true, false, false] },
  { nama: 'Regular Package', harga: 60, aktif: [true, true, true, false, true] },
  { nama: 'Deluxe Package',  harga: 80, aktif: [true, true, true, true, true] },
]

const artikel = [
  { title: 'Superyacht set to join the charter fleet...', image: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=600' },
  { title: 'Explorer yacht unveils exciting itinerary...', image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=600' },
  { title: 'Enjoy the view of the shore from a yacht...', image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=600' },
  { title: "Jungles In Australia: Vermont's Rugged, Retro Ski Mountain", image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=600' },
  { title: 'Top Gorgeous Yachts In The History Of The Boat Sailing', image: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=600' },
  { title: 'Bahamas announce new yacht charter tax...', image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=600' },
]

function HomeTwoHarga({ pindah }) {
  const blogTrack = useRef(null)
  const blogDrag = useRef(null)

  function mulaiGeserBlog(event) {
    if (event.button !== 0) return

    blogDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      isDragging: false,
      suppressClick: false,
    }
  }

  function geserBlog(event) {
    const drag = blogDrag.current
    if (!drag || drag.pointerId !== event.pointerId) return

    const distance = event.clientX - drag.startX
    if (!drag.isDragging && Math.abs(distance) < 6) return

    if (!drag.isDragging) {
      drag.isDragging = true
      drag.suppressClick = true
      event.currentTarget.setPointerCapture(event.pointerId)
      event.currentTarget.classList.add('is-dragging')
    }

    event.currentTarget.scrollLeft = drag.startScrollLeft - distance
    event.preventDefault()
  }

  function selesaiGeserBlog(event) {
    const drag = blogDrag.current
    if (!drag || drag.pointerId !== event.pointerId) return

    if (drag.isDragging && event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    event.currentTarget.classList.remove('is-dragging')
    drag.pointerId = null
    drag.isDragging = false
  }

  function cegahKlikSetelahGeser(event) {
    if (!blogDrag.current || !blogDrag.current.suppressClick) return
    event.preventDefault()
    event.stopPropagation()
    blogDrag.current.suppressClick = false
  }

  return (
    <>
      <section className="h2-pricing">
        <div className="home-two-container">
          <SectionTitle label="Pricing Plan" title="Choose Your Pricing Plan" />
          <div className="row g-3">
            {paket.map((p) => (
              <div className="col-md-4" key={p.nama}>
                <div className="h2-price-card">
                  <h6>{p.nama}</h6>
                  <div className="h2-price">
                    <span className="h2-currency">$</span>
                    <span className="h2-amount">{p.harga}</span>
                    <small>/ Week</small>
                  </div>
                  <hr className="h2-price-line" />
                  <ul>
                    {fitur.map((f, i) => (
                      <li key={f} className={p.aktif[i] ? '' : 'off'}>
                        <i className="bi bi-arrow-right"></i>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#" className="btn btn-outline-cyan btn-sm w-100" onClick={(e) => pindah(e, 'contact')}>Choose Plan</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-blog">
        <div className="home-two-container">
          <div className="h2-blog-heading">
            <div>
              <span className="h2-eyebrow">Latest Blog</span>
              <h2 className="h2-left-title dark">Recent blog &amp; articles</h2>
            </div>
          </div>
          <div
            className="h2-blog-track"
            ref={blogTrack}
            onPointerDown={mulaiGeserBlog}
            onPointerMove={geserBlog}
            onPointerUp={selesaiGeserBlog}
            onPointerCancel={selesaiGeserBlog}
            onClickCapture={cegahKlikSetelahGeser}
            onDragStart={(event) => event.preventDefault()}
          >
            {artikel.map((a) => (
              <article className="h2-blog-card h2-blog-slide" key={a.title}>
                  <img src={a.image} alt={a.title} draggable={false} />
                  <div className="h2-blog-body">
                    <small><i className="bi bi-person"></i> trip</small>
                    <h6>{a.title}</h6>
                    <a href="#" onClick={(e) => pindah(e, 'home', 'blog')}>Read More <i className="bi bi-arrow-right"></i></a>
                  </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeTwoHarga