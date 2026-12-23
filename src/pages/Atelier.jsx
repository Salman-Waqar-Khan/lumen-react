import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'

const provenance = [
  {
    material: 'Oak & Ash',
    text: 'Certified forests in Jämtland, Sweden. Felled in winter, milled within 40 km, air-dried on site for three years.',
  },
  {
    material: 'Wool',
    text: 'Two family-run Gotland flocks. Sheared, sorted and spun on the island; never bleached, never dyed.',
  },
  {
    material: 'Basalt & Travertine',
    text: 'Quarried in the Eifel region and Tivoli. Offcuts return to the quarry for aggregate, not landfill.',
  },
  {
    material: 'Brass',
    text: 'Minimum 85% recycled content, cast in a fourth-generation Copenhagen foundry twelve minutes from our bench.',
  },
]

const awards = [
  {
    year: '2025',
    title: 'Nordic Design Prize / Furniture',
    text: 'Awarded for the Basalt Table series and its single-stone cantilever base.',
  },
  {
    year: '2024',
    title: 'Wallpaper* Design Awards / Shortlist',
    text: 'Meridian Lamp shortlisted in the Best Domestic Lighting category.',
  },
  {
    year: '2022',
    title: 'Danish Craft Council / Gold Mark',
    text: 'Studio-wide recognition for joinery standards and repairable construction.',
  },
  {
    year: '2019',
    title: 'Monocle / Top 25 Ateliers',
    text: 'Featured for the forty-commission ceiling and lifetime refinishing programme.',
  },
]

function Atelier() {
  return (
    <>
      <PageHero
        eyebrow="The Atelier"
        title="Where restraint is"
        accent="a craft"
      >
        Founded in Copenhagen in 1980. Eleven makers, one workshop, forty
        commissions a year. Nothing leaves the bench unsigned.
      </PageHero>

      <div className="atelier-block" id="at-philosophy">
        <div className="container split">
          <Reveal className="split-content">
            <span className="eyebrow">Design Philosophy</span>
            <h2 className="editorial-title">Subtract until it holds</h2>
            <p className="lede">
              Every LUMEN {'//'} 80 piece begins as an over-drawn sketch. The
              work of the studio is removal: taking away line after line until
              only the structure that carries weight, light and use remains.
            </p>
            <p className="lede">
              We do not follow seasons. A chair drawn in 1984 still sits in the
              current catalogue because nothing about sitting has changed.
            </p>
          </Reveal>
          <Reveal className="frame">
            <img
              src="/images/lumen-ph.jpg"
              alt="Pencil drawings of chair profiles pinned to a white wall"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>

      <div className="band band-slice" id="at-provenance">
        <div className="container">
          <SectionHead
            eyebrow="Material Provenance"
            title="Every plank has an address"
          />
          <Reveal as="ul" className="provenance-list">
            {provenance.map((item) => (
              <li key={item.material}>
                <strong>{item.material}</strong>
                <span>{item.text}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="atelier-block" id="at-woodcraft">
        <div className="container split">
          <Reveal className="frame">
            <img
              src="/images/lumen-wood.jpg"
              alt="A maker hand-planing a pale oak board"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="split-content">
            <span className="eyebrow">Sustainable Woodcraft</span>
            <h2 className="editorial-title">Joinery instead of hardware</h2>
            <p className="lede">
              Our frames are cut with wedged tenons and dovetails, not screws
              and brackets. A piece that is joined can be re-joined; a piece
              that is glued and bolted usually cannot.
            </p>
            <p className="lede">
              Every commission includes a lifetime refinishing service. We would
              rather restore a thirty-year-old table than sell a new one to the
              same address.
            </p>
            <Link to="/inquire" className="text-link">
              Commission a piece
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="atelier-block" id="at-press">
        <div className="container">
          <SectionHead eyebrow="Press &amp; Awards" title="Quiet work, noted" />
          <div className="awards-grid">
            {awards.map((award) => (
              <Reveal key={award.title} className="award-cell">
                <span className="award-year">{award.year}</span>
                <h3>{award.title}</h3>
                <p>{award.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Atelier
