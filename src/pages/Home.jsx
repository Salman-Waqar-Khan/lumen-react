import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { featuredProducts } from '../data/products'

const materials = [
  {
    num: 'i.',
    name: 'Nordic Oak',
    text: 'Slow-grown, quarter-sawn, air-dried for three winters before a single cut is made.',
  },
  {
    num: 'ii.',
    name: 'Undyed Wool',
    text: "Sourced from two Gotland flocks. The colour is the sheep's, not a factory's.",
  },
  {
    num: 'iii.',
    name: 'Honed Basalt',
    text: 'Volcanic stone finished to a matte touch that reads as warm rather than cold.',
  },
  {
    num: 'iv.',
    name: 'Patinated Brass',
    text: 'Left unlacquered on purpose. Every fingerprint becomes part of the record.',
  },
]

function Hero() {
  return (
    <div className="hero">
      <div className="container hero-grid">
        <Reveal>
          <span className="eyebrow">Copenhagen / Est. 1980</span>
          <h1 className="editorial-title hero-title">
            Light, held
            <br />
            in <em>quiet</em> form.
          </h1>
          <p className="lede hero-copy">
            LUMEN {'//'} 80 is a Scandinavian atelier for furniture and spatial
            design. Each piece is drawn once, prototyped by hand, and built to
            outlast the room it enters.
          </p>
          <div className="hero-actions">
            <Link to="/catalogue" className="btn btn-solid">
              View Catalogue
            </Link>
            <Link to="/atelier" className="btn">
              The Atelier
            </Link>
          </div>
        </Reveal>

        <Reveal className="hero-visual">
          <span className="hero-meta">
            Series N&deg;14 &middot; Oak / Wool / Brass
          </span>
          <div className="frame hero-img-main">
            <img
              src="/images/lumen-hero.jpg"
              alt="A minimalist oak lounge chair in a bright white studio"
            />
          </div>
          <div className="frame hero-img-detail">
            <img
              src="/images/lumen-detail.jpg"
              alt="Close detail of joinery in pale oak"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />

      <div className="band band-quote band-violet">
        <Reveal className="container">
          <span className="quote-mark">&ldquo;</span>
          <p className="editorial-title big-quote">
            A room should hold its silence the way a shelf holds weight:{' '}
            <span className="editorial-italic text-violet">
              without announcing the effort.
            </span>
          </p>
          <p className="quote-attr">
            Astrid Lindqvist &middot; Founding Director
          </p>
        </Reveal>
      </div>

      <div className="band band-featured">
        <div className="container">
          <SectionHead eyebrow="Featured Works" title="The current edit">
            <Link to="/catalogue" className="text-link">
              Full catalogue
            </Link>
          </SectionHead>
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <SectionHead
            eyebrow="Material Honesty"
            title="Four materials, no substitutes"
          />
          <Reveal className="materials-grid">
            {materials.map((material) => (
              <div key={material.name} className="material-cell">
                <span className="material-num">{material.num}</span>
                <h3>{material.name}</h3>
                <p>{material.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="section section-tight">
        <div className="container split">
          <Reveal className="frame">
            <img
              src="/images/lumen-atelier.jpg"
              alt="The LUMEN // 80 workshop with benches and hand tools"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="split-content">
            <span className="eyebrow">Inside the Atelier</span>
            <h2 className="editorial-title">
              Built by eleven hands, signed by one
            </h2>
            <p className="lede">
              Our Copenhagen workshop keeps a deliberate ceiling of forty
              commissions per year. Every piece carries the mark of the lead
              maker who saw it from rough plank to final oiling.
            </p>
            <p className="lede">
              Visits are by appointment, and we encourage them. Furniture should
              be met in person before it is chosen.
            </p>
            <Link to="/atelier" className="text-link">
              Read our philosophy
            </Link>
          </Reveal>
        </div>
      </div>
    </>
  )
}

export default Home
