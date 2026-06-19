import { products } from '../data/products'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

export default function FeaturedCollection() {
  return (
    <section id="featured" style={{ background: 'var(--ivory)', padding: '110px 0' }}>
      <div className="container">
        <Reveal>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 20,
              marginBottom: 52,
            }}
          >
            <div>
              <p className="eyebrow" style={{ marginBottom: 12 }}>
                Fan Favourites
              </p>
              <h2 className="section-heading">The Featured Collection</h2>
            </div>
            <a href="#" className="btn btn-ghost">
              View All Products
            </a>
          </div>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: 26,
          }}
        >
          {products.map((p, i) => (
            <Reveal key={p.id} delay={Math.min(i * 0.06, 0.3)}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
