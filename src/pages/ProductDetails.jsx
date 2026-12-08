import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Plus, Minus, ShoppingBag } from 'lucide-react'
import ProductImage from '../components/ProductImage.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { getProduct, products } from '../data/products.js'
import { packetRecipes } from '../data/packetRecipes.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const product = getProduct(id)
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  if (!product) return <div className="wrap empty"><h1>Product not found</h1><Link className="btn" to="/products">Back to Products</Link></div>
  const related = products.filter((p) => p.category === product.category && p.id !== product.id)
    .sort((a, b) => Math.abs(a.id - product.id) - Math.abs(b.id - product.id)).slice(0, 4)
  const onAdd = () => { add(product.id, qty); setAdded(true); setTimeout(() => setAdded(false), 1800) }
  return (
    <>
      <section className="wrap section detail">
        <div>
          <ProductImage product={product} large imageType={product.category === 'Packet Masala' ? 'packet' : 'spice'} />
        </div>
        <div>
          <Link to="/products" className="muted">← All products</Link>
          <h1>{product.english}</h1>
          <p className="urdu big" lang="ur" dir="rtl">{product.urdu}</p>
          <p className="muted">{product.roman}</p>
          {product.description
            ? <p>{product.description}</p>
            : <p className="placeholder">[Product description to be added.]</p>}
          <p className="muted small">For pack sizes and availability, message us on WhatsApp.</p>
          <dl className="info">
            <dt>Category</dt><dd>{product.category}</dd>
            <dt>Urdu name</dt><dd lang="ur" dir="rtl" className="urdu">{product.urdu}</dd>
            <dt>Roman Urdu</dt><dd>{product.roman}</dd>
          </dl>
          <div className="row">
            <div className="qty" aria-label="Quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <button className="btn" onClick={onAdd}><ShoppingBag size={16} /> {added ? 'Added to cart' : 'Add to Cart'}</button>
          </div>
        </div>
      </section>
      {product.category === 'Packet Masala' && packetRecipes[product.id] && (
        <section className="wrap section">
          <div style={{ background: '#fffaf7', border: '1px solid #ead8d1', borderRadius: 18, padding: 'clamp(18px, 3vw, 30px)' }}>
            <p className="muted small" style={{ letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Tahir Masala Kitchen</p>
            <h2 style={{ marginTop: 0 }}>Recipe: {packetRecipes[product.id].title}</h2>
            <p>{packetRecipes[product.id].intro}</p>
            <h3>Ingredients</h3>
            <p>{packetRecipes[product.id].ingredients}</p>
            <h3>How to make</h3>
            <p>{packetRecipes[product.id].method}</p>
            <p className="muted small" style={{ marginBottom: 0 }}>Tip: Adjust salt, water and spice level to taste. Follow the packet directions where they differ.</p>
          </div>
        </section>
      )}
      <section className="wrap section">
        <h2>Related products</h2>
        <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} imageType={p.category === 'Packet Masala' ? 'packet' : 'spice'} />)}</div>
      </section>
    </>
  )
}

