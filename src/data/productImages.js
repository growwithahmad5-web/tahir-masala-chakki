// Product photographs live in src/assets/products and are named from the English product name.
// Example: "Red Chilli Powder" -> red-chilli-powder.jpg
export const slugify = (name) =>
  String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const files = import.meta.glob("../assets/products/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  import: "default",
});

const bySlug = {};
Object.entries(files).forEach(([path, url]) => {
  const base = path.split("/").pop().replace(/\.[^.]+$/, "");
  bySlug[slugify(base)] = url;
});

// Returns undefined when the matching photo has not been added yet.
export const productImageSrc = (nameEn) => bySlug[slugify(nameEn)];
