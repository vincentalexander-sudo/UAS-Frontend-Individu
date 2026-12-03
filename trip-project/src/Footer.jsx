const galleryImages = [
  "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=300",
  "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=300",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=300",
  "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=300",
]

const socials = ['facebook', 'pinterest', 'instagram', 'linkedin']

function Footer({ pindah }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <a className="navbar-brand" href="#" onClick={(e) => pindah(e, 'home')}>
              <img className="logo-img" src="/logo-putih.png" alt="TripZap" />
            </a>
            <p>Lorem ipsum dolor sit amet, consec tetur elit eiusmod tempor incididunt labore dolore magna aliqua elits</p>
            {socials.map((s) => (
              <a key={s} href="#" className="social-circle" onClick={(e) => e.preventDefault()}>
                <i className={'bi bi-' + s}></i>
              </a>
            ))}
          </div>

          <div className="col-lg-2 col-6">
            <h5>Quicklinks</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" onClick={(e) => pindah(e, 'home')}>Home</a></li>
              <li className="mb-2"><a href="#" onClick={(e) => pindah(e, 'yachts')}>Yacht Rent</a></li>
              <li className="mb-2"><a href="#" onClick={(e) => pindah(e, 'destinations')}>Destination</a></li>
              <li className="mb-2"><a href="#" onClick={(e) => pindah(e, 'home')}>Pages</a></li>
              <li className="mb-2"><a href="#" onClick={(e) => pindah(e, 'blog')}>Blog</a></li>
              <li className="mb-2"><a href="#" onClick={(e) => pindah(e, 'contact')}>Contact</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-6">
            <h5>Get In Touch</h5>
            <ul className="list-unstyled footer-contact">
              <li><i className="bi bi-geo-alt-fill"></i><span><strong>Location:</strong><br />2976 Sunrise Avenue, Las Vegas</span></li>
              <li><i className="bi bi-envelope-fill"></i><span><strong>Email:</strong><br />example@mail.com</span></li>
              <li><i className="bi bi-telephone-fill"></i><span><strong>Phone:</strong><br />+9 91230 456 789</span></li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h5>Gallery</h5>
            <div className="gallery-grid">
              {galleryImages.map((src, i) => (
                <img key={src} src={src} alt={'Gallery ' + (i + 1)} />
              ))}
            </div>
          </div>
        </div>

        {/* Copyright: baris tersendiri, hanya satu kolom selebar penuh */}
        <div className="row g-0">
          <div className="col-12 footer-bottom text-start">
            Boat Trip &copy;2026. Boat All Rights Reserved By Dream IT
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
