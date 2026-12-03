import Muncul, { useMuncul } from './Muncul.jsx'

function CtaSection({ pindah }) {
  const [ref, tampil] = useMuncul(0.3)

  return (
    <section className="cta-section">
      <div className="container" ref={ref}>
        <Muncul animasi="zoomIn" aktif={tampil}>
          <h2>Interested in Chartering Your Yacht?</h2>
        </Muncul>
        <Muncul animasi="fadeInLeft" delay={0.9} aktif={tampil}>
          <p>If you're already an Oyster yacht owner and considering offering for please, contact making the most of this valuable opportunity.</p>
        </Muncul>
        <Muncul animasi="rotateIn" delay={1.8} aktif={tampil}>
          <a href="#" className="btn btn-outline-cyan" onClick={(e) => pindah(e, 'contact')}>Contact Manager</a>
        </Muncul>
      </div>
    </section>
  )
}

export default CtaSection
