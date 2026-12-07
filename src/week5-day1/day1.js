
// WEEK 5 - DAY 1
// Arrays & Array Methods
// Kigali Market Data

const products = [
  { id: 1, name: "Avocado", category: "fruit", price: 200, stock: 120, rating: 4.6 },
  { id: 2, name: "Mango", category: "fruit", price: 300, stock: 0, rating: 4.8 },
  { id: 3, name: "Irish potato", category: "vegetable", price: 600, stock: 300, rating: 4.1 },
  { id: 4, name: "Beans", category: "grain", price: 1200, stock: 80, rating: 4.4 },
  { id: 5, name: "Tomato", category: "vegetable", price: 800, stock: 45, rating: 3.9 },
  { id: 6, name: "Banana", category: "fruit", price: 150, stock: 200, rating: 4.2 },
  { id: 7, name: "Rice", category: "grain", price: 1500, stock: 0, rating: 4.0 },
  { id: 8, name: "Cabbage", category: "vegetable", price: 400, stock: 60, rating: 3.7 },
];

// QUESTION 1: Print every product name
console.log("\n1. PRODUCT NAMES");
products.forEach(product => console.log(product.name));

// QUESTION 2: Uppercase names
console.log("\n2. UPPERCASE NAMES");
const uppercaseNames = products.map(product => product.name.toUpperCase());
console.log(uppercaseNames);

// QUESTION 3: All fruits
console.log("\n3. ALL FRUITS");
const fruits = products.filter(product => product.category === "fruit");
console.log(fruits);

// QUESTION 4: Out of stock
console.log("\n4. OUT OF STOCK");
const outOfStock = products.filter(product => product.stock === 0);
console.log(outOfStock);

// QUESTION 5: Find product with ID 5
console.log("\n5. PRODUCT WITH ID 5");
const productFive = products.find(product => product.id === 5);
console.log(productFive);

// QUESTION 6: Index of Beans
console.log("\n6. INDEX OF BEANS");
const beansIndex = products.findIndex(product => product.name === "Beans");
console.log(beansIndex);

// QUESTION 7: Any product over 1400 RWF?
console.log("\n7. PRODUCTS OVER 1400 RWF");
const expensiveProduct = products.some(product => product.price > 1400);
console.log(expensiveProduct);

// QUESTION 8: All ratings above 3.5?
console.log("\n8. ALL RATINGS ABOVE 3.5");
const goodRatings = products.every(product => product.rating > 3.5);
console.log(goodRatings);

// QUESTION 9: Total stock of all products
console.log("\n9. TOTAL STOCK");

const totalStock = products.reduce((sum, product) => {
  return sum + product.stock;
}, 0);

console.log(totalStock);

// QUESTION 10: Total value of stock
console.log("\n10. TOTAL STOCK VALUE");

const totalStockValue = products.reduce((sum, product) => {
  return sum + product.price * product.stock;
}, 0);

console.log(totalStockValue, "RWF");

// QUESTION 11: Average rating rounded to 2 decimals
console.log("\n11. AVERAGE RATING");

const averageRating = products.reduce((sum, product) => {
  return sum + product.rating;
}, 0) / products.length;

console.log(averageRating.toFixed(2));

// QUESTION 12: Sort products by price without changing original array
console.log("\n12. PRODUCTS SORTED BY PRICE");

const sortedByPrice = products.toSorted((a, b) => a.price - b.price);
console.log(sortedByPrice);

// QUESTION 13: Count products by category using reduce
console.log("\n13. PRODUCT COUNT BY CATEGORY");

const countByCategory = products.reduce((counts, product) => {
  counts[product.category] = (counts[product.category] ?? 0) + 1;
  return counts;
}, {});

console.log(countByCategory);

// Modern grouping using Object.groupBy
const groupedByCategory = Object.groupBy(
  products,
  product => product.category
);

console.log(groupedByCategory);

// QUESTION 14: In-stock vegetables sorted alphabetically
console.log("\n14. IN-STOCK VEGETABLES");

const inStockVegetableNames = products
  .filter(product => product.category === "vegetable" && product.stock > 0)
  .toSorted((a, b) => a.name.localeCompare(b.name))
  .map(product => product.name)
  .join(", ");

console.log(inStockVegetableNames);

// QUESTION 15: Apply a 10% discount without changing original prices
console.log("\n15. DISCOUNTED PRICES");

const discountedProducts = products.map(product => ({
  ...product,
  price: Math.round(product.price * 0.9)
}));

console.log(discountedProducts);
console.log("Original first product price:", products[0].price);


// FINAL CHALLENGE: Search products by name
console.log("\nFINAL CHALLENGE: SEARCH PRODUCTS");

const searchProducts = (query) => {
  return products.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );
};

console.log("Search for 'bean':");
console.log(searchProducts("bean"));

console.log("Search for 'RICE':");
console.log(searchProducts("RICE"));

