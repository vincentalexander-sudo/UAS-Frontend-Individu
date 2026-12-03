import PageHeader from './PageHeader.jsx'
import SectionTitle from './SectionTitle.jsx'
import GridDestinasi from './GridDestinasi.jsx'

function Destinations({ pindah }) {
  return (
    <>
      <PageHeader variant="dest" title="Popular Destinations" subtitle="Sail to the world's most breathtaking waters" />
      <section className="section-pad">
        <div className="container">
          <SectionTitle label="Places To Go" title="The Perfect Destinations" />
          <GridDestinasi />
          <div className="text-center mt-5">
            <a href="#" className="btn btn-outline-cyan" onClick={(e) => pindah(e, 'destinations')}>All Destinations</a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Destinations
