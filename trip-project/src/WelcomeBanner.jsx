function WelcomeBanner({ pindah }) {
  return (
    <section className="welcome-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 offset-lg-5">
            <div className="welcome-card">
              <h3>Welcome!</h3>
              <p>
                We charter professionally crewed, luxury yachts throughout the Caribbean
                from the British Virgin Islands (BVI) to the Grenadines!
              </p>
              <a href="#" className="btn btn-fill-cyan" onClick={(e) => pindah(e, 'yachts')}>View Special Offers</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WelcomeBanner
