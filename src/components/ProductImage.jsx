import { useEffect, useState } from 'react'
import { imageFor } from '../data/products.js'

// Ingredient photographs are attempted first for the Spice Powder view.
// If an external photo or a packet-specific file is unavailable, use the
// product's existing local image in /public/products/<id>.jpg.
const directBowlImages = {
  1: 'https://images.unsplash.com/photo-1547332226-395d746d139a?auto=format&fit=crop&fm=jpg&q=85&w=1200',
  8: 'https://spicefix.com/cdn/shop/files/Corianderpowderwhitebowl_1024x1024%402x.jpg?v=1742564498',
  10: 'https://spicefix.com/cdn/shop/files/Cuminpowderwhitebowl_2048x.jpg?v=1741710863',
  14: 'https://spicelinks.in/products/images/Garam-mashala-powder.png',
  15: 'https://spicefix.com/cdn/shop/files/Turmericpowderwhitebowl_300x300.jpg?v=1741711097',
}

const openSpiceFiles = {
  1: "Red Chili Powder (Lall Mirch) (49695826571).jpg",
  2: "Red chilli whole dandi cut.JPG",
  3: "Red Chillies Cutter.JPG",
  4: "Chilli Sanam 4.JPG",
  5: "Chillies Colorful.JPG",
  6: "Coriander whole.jpg",
  7: "Coriander whole.jpg",
  8: "Coriander Powder.jpg",
  9: "Cumin seed whole.JPG",
  10: "Cuminpowder.JPG",
  11: "Black pepper whole.JPG",
  12: "Homemade Pepper powder.JPG",
  13: "Garam Masala.JPG",
  14: "Garam Masala 1.jpg",
  15: "Kunyit Bubuk.jpg",
  16: "Dried Mango Slices.JPG",
  17: "Kachri.jpg",
  18: "Lahori Namak.JPG",
  19: "Black Salt (kala Namak).jpg",
  20: "Cardamom Large.JPG",
  21: "Green Cardamom Pods.jpg",
  22: "Ajwain.JPG",
  23: "Cloves whole.JPG",
  24: "Star aniseed.JPG",
  25: "Nutmeg whole.JPG",
  26: "Mace 1.JPG",
  27: "Long pepper.JPG",
  28: "Anardana.JPG",
  29: "Plum dry.JPG",
  30: "Fennel Seeds - Kolkata 2011-11-15 7057.JPG",
  31: "Ginger dry.JPG",
  32: "Knoflookpoeder.jpg",
  33: "Dried Coconut.jpg",
  34: "Chilli Dandicut plant.JPG",
  35: "Red Chili Powder (Lall Mirch) (49695826571).jpg",
  36: "Imli pulp.JPG",
  37: "Yellow Mustard.JPG",
  38: "Senf-2.jpg",
  39: "Fenugreek seed.JPG",
  40: "Garam Masala.JPG",
  41: "Chaatmasala.jpg",
  42: "Curry Powder.JPG",
  43: "Garam Masala 1.jpg",
  44: "Spice box with various blends.jpg",
}

export default function ProductImage({ product, large, imageType }) {
  const [useLocalFallback, setUseLocalFallback] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setUseLocalFallback(false)
    setFailed(false)
  }, [product.id, imageType])

  const openFile = openSpiceFiles[product.id]
  const openImageUrl = openFile
    ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(openFile)}?width=960`
    : null

  const preferredImage =
    imageType === 'packet'
      ? `/products/packets/${product.id}.jpg`
      : imageType === 'spice' && directBowlImages[product.id]
        ? directBowlImages[product.id]
        : imageType === 'spice' && openImageUrl
          ? openImageUrl
          : imageFor(product)

  const imagePath = useLocalFallback ? imageFor(product) : preferredImage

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
