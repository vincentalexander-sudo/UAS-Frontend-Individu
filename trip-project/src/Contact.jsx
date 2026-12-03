import { useState } from 'react'
import PageHeader from './PageHeader.jsx'
import SectionTitle from './SectionTitle.jsx'

const formKosong = { nama: '', email: '', subjek: '', pesan: '' }

function Contact({ pindah }) {
  const [form, setForm] = useState(formKosong)

  function ubah(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function kirim(e) {
    e.preventDefault() 

    if (form.nama.trim() === '' || form.email.trim() === '' || form.subjek.trim() === '' || form.pesan.trim() === '') {
      alert('Please complete all fields.')
    } else {
      alert('Thank you, ' + form.nama.trim() + '! Your message has been received.')
      setForm(formKosong)
    }
  }

  return (
    <>
      <PageHeader variant="contact" title="Contact Us" pindah={pindah} />

      <section className="section-pad">
        <div className="container">
          <SectionTitle label="Contact" title="Send Your Message" />
          <div className="row g-4 justify-content-center">
            <div className="col-lg-6 col-xl-5">
              <h3 className="cf-judul">Contact form</h3>
              <form onSubmit={kirim}>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <input type="text" name="nama" className="form-control cf-input" placeholder="Name" aria-label="Name" value={form.nama} onChange={ubah} />
                  </div>
                  <div className="col-sm-6">
                    <input type="email" name="email" className="form-control cf-input" placeholder="Email" aria-label="Email" value={form.email} onChange={ubah} />
                  </div>
                  <div className="col-12">
                    <input type="text" name="subjek" className="form-control cf-input" placeholder="Subject" aria-label="Subject" value={form.subjek} onChange={ubah} />
                  </div>
                  <div className="col-12">
                    <textarea name="pesan" className="form-control cf-input" rows="4" placeholder="Message" aria-label="Message" value={form.pesan} onChange={ubah}></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="cf-kirim">Submit Message</button>
                  </div>
                </div>
              </form>
            </div>

            <div className="col-lg-6 col-xl-5">
              <iframe
                className="cf-peta"
                title="Our location"
                src="https://maps.google.com/maps?q=London%20Eye&z=11&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
