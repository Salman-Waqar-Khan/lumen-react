import Reveal from './Reveal'

function SectionHead({ eyebrow, title, children }) {
  return (
    <Reveal className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="editorial-title section-title">{title}</h2>
      </div>
      {children}
    </Reveal>
  )
}

export default SectionHead
