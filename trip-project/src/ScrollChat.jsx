import { useState, useRef } from 'react'

function ScrollChat() {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [pesan, setPesan] = useState('')
  const [terkirim, setTerkirim] = useState(false)
  const tutupRef = useRef(null)

  function keAtas() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function kirimPesan(e) {
    e.preventDefault()
    setTerkirim(true)
    setNama('')
    setEmail('')
    setPesan('')

    setTimeout(function () {
      if (tutupRef.current) tutupRef.current.click()
      setTerkirim(false)
    }, 1500)
  }

  return (
    <>
      {/* Tombol chat (membuka modal Bootstrap lewat data-bs-*) */}
      <button
        type="button"
        className="tombol-chat"
        title="Kirim Pesan"
        data-bs-toggle="modal"
        data-bs-target="#modalChat"
      >
        <i className="bi bi-chat-square-text-fill"></i>
      </button>

      {/* Tombol scroll ke atas */}
      <div className="scrollAtasBawah">
        <button id="tombolAtas" className="tombol-scroll" title="Ke Atas" onClick={keAtas}>
          &#9650;
        </button>
      </div>

      {/* Modal Bootstrap */}
      <div className="modal fade" id="modalChat" tabIndex="-1" aria-labelledby="modalChatLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <form onSubmit={kirimPesan}>
              <div className="modal-header">
                <h5 className="modal-title chat-judul" id="modalChatLabel">Silahkan berikan pesan disini!</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" ref={tutupRef}></button>
              </div>

              <div className="modal-body">
                {terkirim && (
                  <div className="alert alert-success py-2">Pesan berhasil dikirim. Terima kasih!</div>
                )}
                <div className="mb-3">
                  <label htmlFor="chatNama" className="form-label">Nama</label>
                  <input
                    type="text"
                    className="form-control"
                    id="chatNama"
                    placeholder="Masukkan nama Anda"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="chatEmail" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="chatEmail"
                    placeholder="nama@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="chatPesan" className="form-label">Isi Pesan</label>
                  <textarea
                    className="form-control"
                    id="chatPesan"
                    rows="4"
                    placeholder="Tuliskan pesan Anda di sini..."
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    required
                  ></textarea>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                <button type="submit" className="btn btn-primary">kirim pesan</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default ScrollChat
