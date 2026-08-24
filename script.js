const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 2499,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 3999,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
        id: 3,
        name: "Men's T-Shirt",
        category: "clothing",
        price: 799,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "shoes",
        price: 1999,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 1499,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1"
    },
    {
        id: 6,
        name: "Denim Jacket",
        category: "clothing",
        price: 2299,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5"
    },
    {
        id: 7,
        name: "Casual Sneakers",
        category: "shoes",
        price: 1799,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3"
    },
    {
        id: 8,
        name: "Wireless Mouse",
        category: "electronics",
        price: 899,
        rating: 4.3,
       image: "https://images.unsplash.com/photo-1527814050087-3793815479db"
    }
];

let cartCount = 0;

const productContainer = document.getElementById("product-container");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort");
const cartCountElement = document.getElementById("cart-count");

function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p class="price">₹${product.price}</p>

            <p>Category: ${product.category}</p>

            <p class="rating">⭐ ${product.rating}</p>

            <button class="add-cart" onclick="addToCart()">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);
    });
}

function addToCart() {
    cartCount++;

    cartCountElement.textContent = cartCount;

    localStorage.setItem("cartCount", cartCount);
}
displayProducts(products);
searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    displayProducts(filteredProducts);
});
categoryFilter.addEventListener("change", () => {
    const selectedCategory = categoryFilter.value;

    if (selectedCategory === "all") {
        displayProducts(products);
    } else {
        const filteredProducts = products.filter(
            product => product.category === selectedCategory
        );

        displayProducts(filteredProducts);
    }
});
sortSelect.addEventListener("change", () => {
    let sortedProducts = [...products];

    if (sortSelect.value === "low-high") {
        sortedProducts.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "high-low") {
        sortedProducts.sort((a, b) => b.price - a.price);
    }

    if (sortSelect.value === "rating") {
        sortedProducts.sort((a, b) => b.rating - a.rating);
    }

    displayProducts(sortedProducts);
});