import PageHead from '../components/PageHead.jsx'
import ProductImage from '../components/ProductImage.jsx'
import { products } from '../data/products.js'

export default function About() {
  return (
    <>
      <PageHead title="About Us" />
      <div className="wrap prose">
        <section>
          <h2>Journey</h2>
          <h2>Mission</h2>
          <div className="about-imgs">{[1, 13, 41, 50].map((id) => <ProductImage key={id} product={products.find((p) => p.id === id)} />)}</div>
          <p className="muted small">Illustrated product visuals.</p>
        </section>
      </div>
    </>
  )
}
