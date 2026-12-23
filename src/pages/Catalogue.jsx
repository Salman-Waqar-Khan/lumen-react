import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { collections } from '../data/products'

function Catalogue() {
  return (
    <>
      <PageHero eyebrow="Catalogue" title="Forty pieces," accent="one language">
        Each collection is small by design. Pieces marked bespoke can be
        commissioned in alternate timbers, stones and weaves.
      </PageHero>

      {collections.map((collection) => (
        <div
          key={collection.id}
          id={collection.id}
          className={collection.className}
        >
          <div className="container">
            <Reveal className="cat-head">
              <h2 className="editorial-title">{collection.title}</h2>
              <span className="cat-count">{collection.count}</span>
            </Reveal>
            <div className="product-grid">
              {collection.products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default Catalogue
