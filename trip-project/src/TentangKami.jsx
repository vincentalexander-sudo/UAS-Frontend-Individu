import Muncul from './Muncul.jsx'

function TentangKami({ pindah }) {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center g-5">
          <Muncul className="col-lg-6" animasi="fadeInLeft">
            <div className="about-photo">
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000"
                alt="Welcome to Trip"
              />
            </div>
          </Muncul>

          <Muncul className="col-lg-6" animasi="fadeInRight">
            <span className="label-script">About Us</span>
            <h2 className="section-title about-title">Welcome to Trip</h2>
            <p className="about-text">
              Discover beautiful destinations and find the right yacht for your next trip.
              Our team is here to make every charter easy and memorable.
            </p>

            <div className="about-item">
              <h5><i className="bi bi-arrow-right-circle-fill"></i>Exciting Places</h5>
              <p>Explore remarkable coastlines and memorable destinations around the world.</p>
            </div>
            <div className="about-item">
              <h5><i className="bi bi-arrow-right-circle-fill"></i>Different Yachts</h5>
              <p>Choose from different yachts to find the right fit for your journey.</p>
            </div>

            <a href="#" className="btn btn-fill-cyan mt-2" onClick={(e) => pindah(e, 'yachts')}>
              View More <i className="bi bi-arrow-right ms-1"></i>
            </a>
          </Muncul>
        </div>
      </div>
    </section>
  )
}

export default TentangKami
