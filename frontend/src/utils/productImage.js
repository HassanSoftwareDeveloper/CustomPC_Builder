const CATEGORY_IMAGES = {
  Processor: "/images/processor.jpg",
  Motherboard: "/images/motherboard.jpg",
  "Graphics card": "/images/graphics-card.jpg",
  Memory: "/images/memory.jpg",
  Storage: "/images/storage.jpg",
  "Power supply": "/images/power-supply.jpg",
};

export function getProductImage(product) {
  return product.image || CATEGORY_IMAGES[product.category] || null;
}
<<<<<<< HEAD

export function getCategoryImage(category) {
  return CATEGORY_IMAGES[category] || null;
}
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
