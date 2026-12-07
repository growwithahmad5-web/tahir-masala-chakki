import { useState } from 'react'
import { imageFor } from '../data/products.js'

// Real ingredient and loose-masala photographs hosted on Wikimedia Commons.
// Tahir Masala's own packet photographs will be added separately when supplied.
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
  45: "Garam Masala.JPG",
  46: "Curry Powder.JPG",
  47: "Chaatmasala.jpg",
  48: "Garam Masala 1.jpg",
  49: "Spice box with various blends.jpg",
  50: "Garam Masala.JPG",
  51: "Curry Powder.JPG",
  52: "Chaatmasala.jpg",
  53: "Garam Masala 1.jpg",
  54: "Spice box with various blends.jpg",
  55: "Garam Masala.JPG",
  56: "Curry Powder.JPG",
  57: "Chaatmasala.jpg",
  58: "Garam Masala 1.jpg",
  59: "Spice box with various blends.jpg",
  60: "Garam Masala.JPG",
  61: "Curry Powder.JPG",
  62: "Chaatmasala.jpg",
  63: "Garam Masala 1.jpg",
  64: "Spice box with various blends.jpg",
  65: "Garam Masala.JPG",
  66: "Curry Powder.JPG",
  67: "Chaatmasala.jpg",
  68: "Garam Masala 1.jpg",
  69: "Spice box with various blends.jpg"
}

export default function ProductImage({ product, large, imageType }) {
  const [failed, setFailed] = useState(false)
  const openFile = openSpiceFiles[product.id]
  const openImageUrl = openFile
    ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(openFile)}?width=960`
    : null

  const imagePath =
    imageType === 'packet'
      ? `/products/packets/${product.id}.jpg`
      : imageType === 'spice' && openImageUrl
        ? openImageUrl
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
