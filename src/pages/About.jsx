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
          <p>
            Our journey began in 1972. Our ancestors migrated from Delhi, bringing
            with them the authentic flavours, traditional recipes, and rich
            culinary heritage of Delhi. Today, we proudly carry that legacy
            forward through our authentic Delhi-style recipes. Our masala
            ingredients are freshly ground in a clean and hygienic environment
            to preserve their natural aroma, flavour, and quality.
          </p>
          <h2>Mission</h2>
          <p>
            Our goal is to deliver our customers pure, authentic Delhi-style
            flavour and make your everyday food delicious and flavourful.
          </p>
          <div className="about-imgs">{[1, 13, 41, 50].map((id) => <ProductImage key={id} product={products.find((p) => p.id === id)} />)}</div>
          <p className="muted small">Illustrated product visuals.</p>
        </section>
      </div>
    </>
  )
}
