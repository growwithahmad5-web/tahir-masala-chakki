import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Minus, Trash2, MessageCircle } from 'lucide-react'
import PageHead from '../components/PageHead.jsx'
import ProductImage from '../components/ProductImage.jsx'
import { useCart } from '../context/CartContext.jsx'
import { getProduct } from '../data/products.js'
import { CONFIG, waLink } from '../config.js'

export default function Cart() {
  const { items, count, setQty, remove, clear } = useCart()
  const [name, setName] = useState('')
  const rows = items.map((i) => ({ ...i, product: getProduct(i.id) })).filter((r) => r.product)
  const order = (number) => {
    const lines = rows.map((r, n) => `${n + 1}. ${r.product.english}${r.product.urdu ? ` (${r.product.urdu})` : ''} x ${r.qty}`)
    const text = `Assalam o Alaikum, I would like to order from Tahir Masala.\n${name.trim() ? `Name: ${name.trim()}\n` : ''}\nItems:\n${lines.join('\n')}\n\nTotal items: ${count}`
    window.open(waLink(text, number), '_blank', 'noopener')
  }
  return (
    <>
      <PageHead title="Shopping Cart" />
      <section className="wrap section">
        {!rows.length ? (
          <div className="empty"><p>Your cart is empty. Add products to build your order.</p><Link className="btn" to="/products">Browse Products</Link></div>
        ) : (
          <div className="cart">
            <ul className="cart-list">
              {rows.map(({ product: p, qty }) => (
                <li key={p.id}>
                  <Link to={`/products/${p.id}`}><ProductImage product={p} /></Link>
                  <div className="grow"><h3>{p.english}</h3><p className="urdu" lang="ur" dir="rtl">{p.urdu}</p></div>
                  <div className="qty">
                    <button onClick={() => (qty > 1 ? setQty(p.id, qty - 1) : remove(p.id))} aria-label="Decrease quantity"><Minus size={16} /></button>
                    <span>{qty}</span>
                    <button onClick={() => setQty(p.id, qty + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
                  </div>
                  <button className="icon-btn" onClick={() => remove(p.id)} aria-label={`Remove ${p.english}`}><Trash2 size={18} /></button>
                </li>
              ))}
            </ul>
            <aside className="summary">
              <h2>Your order</h2>
              <p>{rows.length} {rows.length === 1 ? 'product' : 'products'}, {count} {count === 1 ? 'item' : 'items'} in total</p>
              <label>Your name (optional)<input value={name} onChange={(e) => setName(e.target.value)} /></label>
              <p className="muted small">Choose a WhatsApp number to send your order to:</p>
              {CONFIG.whatsappNumbers.map((w) => (
                <button key={w.number} className="btn" onClick={() => order(w.number)}><MessageCircle size={16} /> Order on WhatsApp {w.display}</button>
              ))}
              <button className="btn btn-ghost" onClick={clear}>Clear cart</button>
            </aside>
          </div>
        )}
      </section>
    </>
  )
}

