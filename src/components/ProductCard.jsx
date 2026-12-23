import { Link } from 'react-router-dom'
import Reveal from './Reveal'

function ProductCard({ product }) {
  const { name, detail, price, image, alt, to } = product

  const content = (
    <>
      <div className="frame">
        <img src={image} alt={alt} loading="lazy" />
      </div>
      <div className="product-info">
        <div>
          <h3 className="product-name">{name}</h3>
          <p className="product-cat">{detail}</p>
        </div>
        <span className="product-price">{price}</span>
      </div>
    </>
  )

  return (
    <Reveal as="article" className="product-card">
      {to ? (
        <Link to={to} className="card-link">
          {content}
        </Link>
      ) : (
        content
      )}
    </Reveal>
  )
}

export default ProductCard
