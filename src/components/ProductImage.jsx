import { useState } from 'react'
import { imageFor } from '../data/products.js'

// Product-matched photographs from Wikimedia Commons.
// Packet photos are intentionally kept separate until Tahir Masala's own pack shots are supplied.
const openSpiceFiles = {
  1: 'Red Chili Powder (Lall Mirch) (49695826571).jpg',
  2: 'Red chilli whole dandi cut.JPG',
  3: 'Red Chillies Cutter.JPG',
  4: 'Chilli Sanam 4.JPG',
  5: 'Chillies Colorful.JPG',
  6: 'Coriander whole.jpg',
  7: 'Coriander whole.jpg',
  8: 'Coriander Powder.jpg',
  9: 'Cumin seed whole.JPG',
  10: 'Cuminpowder.JPG',
  11: 'Black pepper whole.JPG',
  12: 'Homemade Pepper powder.JPG',
  13: 'Garam Masala.JPG',
  14: 'Garam Masala 1.jpg',
  15: 'Turmeric powder.jpg',
  16: 'Dried Mango Slices.JPG',
  17: 'Kachri.jpg',
  18: 'Lahori Namak.JPG',
  19: 'Black Salt (kala Namak).jpg',
  20: 'Cardamom Large.JPG',
  21: 'Green Cardamom Pods.jpg',
  22: 'Ajwain.JPG',
  23: 'Cloves whole.JPG',
  24: 'Star aniseed.JPG',
  25: 'Nutmeg whole.JPG',
  26: 'Mace 1.JPG',
  27: 'Long pepper.JPG',
  28: 'Anardana.JPG',
  29: 'Plum dry.JPG',
  30: 'Fennel Seeds.jpg',
  31: 'Ginger dry.JPG',
  32: 'Knoflookpoeder.jpg',
  33: 'Dried Coconut.jpg',
  34: 'Chilli Dandicut plant.JPG',
  35: 'Red Chili Powder (Lall Mirch) (49695826571).jpg',
  36: 'Imli pulp.JPG',
  37: 'Yellow Mustard.JPG',
  38: 'Senf-2.jpg',
  39: 'Fenugreek seed.JPG',
  40: 'Garam masala.jpg',
  41: 'Chaatmasala.jpg',
  42: 'Curry Powder.JPG',
  43: 'Garam Masala new 2008-1.jpg',
  44: 'Indian spices with labels (garam masala components) (49684333301).jpg',
}

export default function ProductImage({ product, large, imageType }) {
  const [failed, setFailed] = useState(false)

  const openFile = openSpiceFiles[product.id]
  const openImageUrl = openFile
    ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(openFile)}?width=900`
    : null

  const imagePath =
    imageType === 'packet'
      ? `/products/packets/${product.id}.jpg`
      : imageType === 'spice' && openImageUrl
        ? openImageUrl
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
