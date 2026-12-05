import { useState } from 'react'
import { imageFor } from '../data/products.js'

// Shows the product photo from /public/products/<id>.jpg; until it is added, a tile with the product's own Urdu name.
export default function ProductImage({ product, large }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`pimg ${large ? 'large' : ''}`}>
      {failed ? (
        <span className="pimg-fallback urdu" lang="ur" dir="rtl">{product.urdu}</span>
      ) : (
        <img src={imageFor(product)} alt={`Illustration of ${product.english}`} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  )
}

