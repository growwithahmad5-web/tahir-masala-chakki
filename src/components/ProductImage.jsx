
import { useState } from 'react'
import { imageFor } from '../data/products.js'

export default function ProductImage({ product, large, imageType }) {
  const [failed, setFailed] = useState(false)

  const imagePath =
    imageType === 'packet'
      ? `/products/packets/${product.id}.jpg`
      : imageType === 'spice'
        ? `/products/open/${product.id}.jpg`
        : imageFor(product)

  return (
    <div className={`pimg ${large ? 'large' : ''}`}>
      {failed ? (
        <span className="pimg-fallback urdu" lang="ur" dir="rtl">
          {product.urdu}
        </span>
      ) : (
        <img
          src={imagePath}
          alt={`${product.english} - Tahir Masala`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
