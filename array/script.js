const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 30000 },
    { id: 3, name: "Book", price: 500 },
    { id: 4, name: "Keyboard", price: 2000 },
    { id: 5, name: "Mouse", price: 1000 }
];

// 1. Create a new array containing only products whose price is less than ₹5000.

let filteredIds = products.filter(id => id.price < 5000);
console.log(filteredIds);

// 2 : Create a new array containing only the product names.
let productName=products.map(product=>product.name);
console.log(productName);

// Task 3 : Find the product whose name is "Phone".
const phone =products.find(product=> product.name==="Phone");
console.log(phone);

//4 Use forEach() to print the name of every product to the console.
products.forEach(product=>console.log(product.name));

// Task 5 — Check whether "USB" exists in the array.
const USB = products.find(product => product.name === "USB");
console.log(USB);