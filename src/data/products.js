
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageHead from '../components/PageHead.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products, CATEGORIES } from '../data/products.js'

export default function Products() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()

    return products.filter((p) => {
      const categoryMatch =
        cat === 'All' ||
        (cat === 'Spices' && (
          p.category === 'Spices' ||
          p.category === 'Packet Masala'
        )) ||
        (cat === 'Packet Masala' && p.category === 'Packet Masala')

      const searchMatch =
        !s || [p.english, p.roman, p.urdu]
          .some((t) => t.toLowerCase().includes(s))

      return categoryMatch && searchMatch
    })
  }, [q, cat])

  return (
    <>
      <PageHead title="Products">
        Explore our complete collection of authentic spices and premium packet masalas.
      </PageHead>

      <section className="wrap section">
        <div className="filters">
          <label className="search">
            <Search size={18} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
            />
          </label>

          <div className="chips" role="group" aria-label="Category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`chip ${cat === c ? 'on' : ''}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="muted">
          {list.length} {list.length === 1 ? 'product' : 'products'}
        </p>

        {list.length ? (
          <div className="grid">
            {list.map((p) => (
              <ProductCard
                key={`${p.id}-${cat}`}
                product={p}
                imageType={
                  cat === 'Spices' ? 'spice' :
                  cat === 'Packet Masala' ? 'packet' :
                  p.category === 'Packet Masala' ? 'packet' : 'spice'
                }
              />
            ))}
          </div>
        ) : (
          <p className="empty">
            No products match “{q}”. Try a different spelling or clear the search.
          </p>
        )}
      </section>
    </>
  )
}
