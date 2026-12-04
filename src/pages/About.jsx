import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead.jsx'
import Editable from '../components/Editable.jsx'
import { CONTENT } from '../content.js'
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
        <section className="photo-slot placeholder">[Add a professional photo of the shop or products: save it as /public/about.jpg and reference it here.]</section>
      </div>
    </>
  )
}
