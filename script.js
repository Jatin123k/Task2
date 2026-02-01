const products = [
  { name: "Smartphone", price: 15000, rating: 4.5, category: "Electronics" },
  { name: "Laptop", price: 55000, rating: 4.7, category: "Electronics" },
  { name: "Headphones", price: 2000, rating: 4.1, category: "Electronics" },
  { name: "Smartwatch", price: 5000, rating: 4.3, category: "Electronics" },

  { name: "T-Shirt", price: 700, rating: 4.0, category: "Clothing" },
  { name: "Jeans", price: 1800, rating: 4.2, category: "Clothing" },
  { name: "Jacket", price: 3500, rating: 4.6, category: "Clothing" },
  { name: "Sneakers", price: 4000, rating: 4.4, category: "Clothing" },

  { name: "Novel Book", price: 400, rating: 4.1, category: "Books" },
  { name: "Programming Book", price: 900, rating: 4.8, category: "Books" },
  { name: "Comics", price: 300, rating: 3.9, category: "Books" },
  { name: "Biography", price: 650, rating: 4.2, category: "Books" },

  { name: "Table Lamp", price: 1200, rating: 4.0, category: "Home" },
  { name: "Wall Clock", price: 900, rating: 4.1, category: "Home" },
  { name: "Chair", price: 2500, rating: 4.3, category: "Home" },
  { name: "Study Table", price: 6000, rating: 4.5, category: "Home" },

  { name: "Earbuds", price: 1500, rating: 4.2, category: "Electronics" },
  { name: "Hoodie", price: 2200, rating: 4.4, category: "Clothing" },
  { name: "Cookbook", price: 500, rating: 4.0, category: "Books" },
  { name: "Cushion Set", price: 800, rating: 4.1, category: "Home" }
];

const productContainer = document.getElementById("productContainer");
const sortSelect = document.getElementById("sortSelect");
const categoryFilter = document.getElementById("categoryFilter");

function displayProducts(list) {
  productContainer.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>💰 Price: ₹${product.price}</p>
      <p>⭐ Rating: ${product.rating}</p>
      <p>📦 Category: ${product.category}</p>
    `;

    productContainer.appendChild(card);
  });
}

function applySortAndFilter() {
  let result = [...products];

  if (categoryFilter.value) {
    result = result.filter(
      item => item.category === categoryFilter.value
    );
  }

  switch (sortSelect.value) {
    case "priceAsc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "priceDesc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "nameAsc":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "nameDesc":
      result.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "ratingAsc":
      result.sort((a, b) => a.rating - b.rating);
      break;
    case "ratingDesc":
      result.sort((a, b) => b.rating - a.rating);
      break;
  }

  displayProducts(result);
}

sortSelect.addEventListener("change", applySortAndFilter);
categoryFilter.addEventListener("change", applySortAndFilter);

// Initial load
displayProducts(products);
