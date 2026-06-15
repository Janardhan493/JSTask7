//Task 12: Product Inventory Filter//
const products = [
    { name: "Wireless Mouse", price: 1200, category: "Electronics" },
    { name: "Gaming Laptop", price: 85000, category: "Electronics" },
    { name: "Mechanical Keyboard", price: 6000, category: "Electronics" }
];

const premiumProducts = products.filter(product => product.price > 5000);

console.log(premiumProducts);