// Exact image filenames supplied for loose-spice products 1–44.
// Add the matching JPG files to src/assets/products/ using these names.
export const SPICE_PHOTO_FILES = {
  1: "red-chilli-powder.jpg",
  2: "whole-red-chilli.jpg",
  3: "crushed-red-chilli.jpg",
  4: "marwari-red-chilli.jpg",
  5: "mild-red-chilli.jpg",
  6: "whole-coriander.jpg",
  7: "crushed-coriander.jpg",
  8: "coriander-powder.jpg",
  9: "whole-cumin.jpg",
  10: "cumin-powder.jpg",
  11: "whole-black-pepper.jpg",
  12: "black-pepper-powder.jpg",
  13: "whole-garam-masala.jpg",
  14: "garam-masala-powder.jpg",
  15: "turmeric.jpg",
  16: "sour-powder.jpg",
  17: "dried-wild-melon-kachri-powder.jpg",
  18: "lahori-salt.jpg",
  19: "black-salt.jpg",
  20: "black-large-cardamom.jpg",
  21: "green-small-cardamom.jpg",
  22: "carom-seeds.jpg",
  23: "cloves.jpg",
  24: "star-anise.jpg",
  25: "nutmeg.jpg",
  26: "mace-javitri.jpg",
  27: "long-pepper.jpg",
  28: "dried-pomegranate-seeds.jpg",
  29: "dried-plum.jpg",
  30: "fennel-seeds.jpg",
  31: "dry-ginger.jpg",
  32: "garlic-powder.jpg",
  33: "dry-coconut.jpg",
  34: "whole-dhakni-chilli.jpg",
  35: "dhakni-chilli-powder.jpg",
  36: "tamarind.jpg",
  37: "whole-mustard-seeds.jpg",
  38: "mustard-powder.jpg",
  39: "fenugreek-seeds.jpg",
  40: "dahi-bhalla-masala.jpg",
  41: "chaat-masala.jpg",
  42: "finger-chips-fries-masala.jpg",
  43: "pickle-masala.jpg",
  44: "pakora-mix-masala.jpg",
};

const files = import.meta.glob("../assets/products/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});

const byFilename = {};
Object.entries(files).forEach(([path, url]) => {
  byFilename[path.split("/").pop().toLowerCase()] = url;
});

// Only products 1–44 resolve through this photo manifest.
// Returns undefined until the actual matching photo is added.
export const productImageSrc = (nameEn, productId) => {
  const filename = SPICE_PHOTO_FILES[Number(productId)];
  if (filename) return byFilename[filename.toLowerCase()];
  return undefined;
};
