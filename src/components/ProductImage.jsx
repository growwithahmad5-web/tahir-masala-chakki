import { useEffect, useState } from 'react'
import { imageFor } from '../data/products.js'
import { productImageSrc } from '../data/productImages.js'

export default function ProductImage({ product, large, imageType }) {
  const [useLocalFallback, setUseLocalFallback] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setUseLocalFallback(false)
    setFailed(false)
  }, [product.id, imageType])

  // Loose-spice products 1–44 use their exact named photo files.
  // Packet products 45–69 keep their existing packet image path unchanged.
  const isLooseSpice = product.id >= 1 && product.id <= 44
  const looseSpicePhoto = isLooseSpice
    ? productImageSrc(product.english, product.id)
    : undefined

  const preferredImage =
    imageType === 'packet'
      ? `/products/packets/${product.id}.jpg`
      : isLooseSpice
        ? (looseSpicePhoto || imageFor(product))
        : imageFor(product)

  const imagePath = useLocalFallback ? imageFor(product) : preferredImage

  return (
    <div className={`pimg ${large ? 'large' : ''}`}>
      {failed ? (
        <div className="pimg-fallback product-img--placeholder" role="img" aria-label={`${product.english} - Tahir Masala`}>
          <span>Tahir Masala</span>
          <small>{product.english}</small>
        </div>
      ) : (
        <img
          src={imagePath}
          alt={`${product.english} - Tahir Masala`}
          loading="lazy"
          onError={() => {
            if (!useLocalFallback && preferredImage !== imageFor(product)) {
              setUseLocalFallback(true)
            } else {
              setFailed(true)
            }
          }}
        />
      )}
    </div>
  )
}
