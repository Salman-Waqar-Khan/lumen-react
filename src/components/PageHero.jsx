import Reveal from './Reveal'

function PageHero({ eyebrow, title, accent, children }) {
  return (
    <div className="page-hero">
      <Reveal className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="editorial-title page-hero-title">
          {title} <span className="editorial-italic text-violet">{accent}</span>
        </h1>
        <p className="lede">{children}</p>
      </Reveal>
    </div>
  )
}

export default PageHero
