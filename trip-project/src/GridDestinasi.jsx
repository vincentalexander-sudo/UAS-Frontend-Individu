import Muncul from './Muncul.jsx'

const arahMasuk = {
  'Switzerland': 'fadeInLeft', 'Thailand': 'fadeInLeft', 'Singapore': 'fadeInLeft',
  'United Kingdom': 'fadeInUp', 'Dubai Desert': 'fadeInUp',
  'Bangladesh': 'fadeInRight', 'Middle East': 'fadeInRight',
}

const destinations = [
  { name: "Switzerland",    kelas: "dest-switzerland", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000" },
  { name: "United Kingdom", kelas: "dest-uk",          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800" },
  { name: "Bangladesh",     kelas: "dest-bangladesh",  image: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?q=80&w=800" },
  { name: "Middle East",    kelas: "dest-middleeast",  image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800" },
  { name: "Thailand",       kelas: "dest-thailand",    image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=600" },
  { name: "Singapore",      kelas: "dest-singapore",   image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=600" },
  { name: "Dubai Desert",   kelas: "dest-dubai",       image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=600" },
]

function GridDestinasi({ aktif }) {
  const beranimasi = aktif !== undefined
  return (
    <div className="dest-grid">
      {destinations.map((d) => (
        <Muncul key={d.name} className={'dest-item ' + d.kelas} animasi={beranimasi ? arahMasuk[d.name] : undefined} aktif={aktif}>
          <img src={d.image} alt={d.name} />
          <span className="dest-name">{d.name}</span>
        </Muncul>
      ))}
    </div>
  )
}

export default GridDestinasi
