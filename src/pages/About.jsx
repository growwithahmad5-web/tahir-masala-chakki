import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import Editable from '../components/Editable.jsx'
import { CONTENT } from '../content.js'
import ProductImage from '../components/ProductImage.jsx'
import { products } from '../data/products.js'

export default function About() {
  const a = CONTENT.about
  return (
    <>
      <PageHead title="About Us" />
      <div className="wrap prose">
        <section><h2>Tahir Masala</h2><p>{CONTENT.intro}</p><Editable text={a.introduction} /></section>
        <section><h2>What we offer</h2>
          <p>{products.filter((p) => p.category === 'Spices').length} whole and ground spices and {products.filter((p) => p.category === 'Packet Masala').length} ready masalas.</p>
          <Link className="btn btn-ghost" to="/products">Browse products</Link></section>
        <section><h2>Our philosophy</h2><Editable text={a.philosophy} /></section>
        <section><h2>Quality and customer commitment</h2><Editable text={a.commitment} /></section>
        <section>
          <div className="about-imgs">{[1, 13, 41, 50].map((id) => <ProductImage key={id} product={products.find((p) => p.id === id)} />)}</div>
          <p className="muted small">Illustrated product visuals.</p>
        </section>
      </div>
    </>
  )
}

