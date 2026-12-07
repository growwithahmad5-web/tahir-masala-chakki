
import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import ProductImage from './ProductImage.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product, imageType }) {
  const { add } = useCart()

  return (
    <article className="card">
      <Link to={`/products/${product.id}`} aria-label={product.english}>
        <ProductImage product={product} imageType={imageType} />
      </Link>

      <div className="card-body">
        <h3>{product.english}</h3>
        <p className="urdu" lang="ur" dir="rtl">{product.urdu}</p>

        <div className="card-actions">
          <Link className="btn btn-ghost" to={`/products/${product.id}`}>
            View Details
          </Link>

          <button className="btn" onClick={() => add(product.id)}>
            <ShoppingBag size={16} /> Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
