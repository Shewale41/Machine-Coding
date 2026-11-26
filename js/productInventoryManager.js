const products = [
  { id: 1, name: "Laptop", price: 50000, category: "electronics", stock: 5 },
  { id: 2, name: "Phone", price: 20000, category: "electronics", stock: 0 },
  { id: 3, name: "Chair", price: 5000, category: "furniture", stock: 10 },
  { id: 4, name: "Headphones", price: 2000, category: "electronics", stock: 8 },
  { id: 5, name: "Desk", price: 12000, category: "furniture", stock: 0 }
];

function getAvailableProducts(products) {
  if (!Array.isArray(products)) return [];

  return products.filter(product => product.stock > 0);
}

function getProductsByCategory(products, category) {
  if (!Array.isArray(products)) return [];

  return products.filter(product => product.category === category);
}

function getProductById(products, id) {
  if (!Array.isArray(products)) return undefined;

  return products.find(product => product.id === id);
}

function getTotalInventoryValue(products) {
  if (!Array.isArray(products)) return 0;

  return products.reduce((total, product) => {
    return total + product.price * product.stock;
  }, 0);
}

function searchProducts(products, keyword) {
  if (!Array.isArray(products) || typeof keyword !== "string") return [];

  return products.filter(product =>
    product.name.toLowerCase().includes(keyword.toLowerCase())
  );
}

console.log(getAvailableProducts(products).length); // 3

console.log(getProductsByCategory(products, "electronics").length); // 3

console.log(getProductById(products, 3)); // Chair

console.log(getProductById(products, 99)); // undefined

console.log(getTotalInventoryValue(products)); // 316000

console.log(searchProducts(products, "LAP")); // Laptop