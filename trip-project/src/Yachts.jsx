import PageHeader from './PageHeader.jsx'
import KartuYacht from './KartuYacht.jsx'

const yachts = [
  { id: 1, name: "Aperahama Yacht",     type: "Luxury",  hargaMin: 10, hargaMax: 300, rating: "4.00",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800" },
  { id: 2, name: "Pershing 2023 Yacht", type: "Speed",   hargaMin: 10, hargaMax: 300, rating: "4.00",
    image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=800" },
  { id: 3, name: "Parahita Yacht",      type: "Sailing", hargaMin: 10, hargaMax: 300, rating: "4.00",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800" },
  { id: 4, name: "Oceanus Elite",       type: "Luxury",  hargaMin: 50, hargaMax: 420, rating: "4.50",
    image: "https://images.unsplash.com/photo-1540946485063-a40da27545f8?q=80&w=800" },
  { id: 5, name: "Swift Breeze",        type: "Speed",   hargaMin: 30, hargaMax: 220, rating: "4.20",
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=800" },
  { id: 6, name: "Serenity Sail",       type: "Sailing", hargaMin: 20, hargaMax: 150, rating: "4.80",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=800" },
]

function Yachts() {
  return (
    <>
      <PageHeader variant="yachts" title="Our Yachts" subtitle="Premium vessels ready for your next charter" />

      <section className="section-pad">
        <div className="container">
          <div className="row">
            {yachts.map((y) => <KartuYacht key={y.id} yacht={y} />)}
          </div>
        </div>
      </section>
    </>
  )
}

export default Yachts
