
// Product List
const products = [
    { id: "add-milk", name: "Fresh Milk", price: 8.95, category: "dairy" },
    { id: "add-apples", name: "Red Apples", price: 12.95, category: "fruits" },
    { id: "add-bread", name: "Toast Bread", price: 6.50, category: "bakery" }
];

// Shopping Cart
let cart = [];

// Add to Cart
products.forEach(product => {
    document.getElementById(product.id).addEventListener("click", function () {
        cart.push(product);
        document.getElementById("cart-button").textContent =
            `Cart (${cart.length})`;
    });
});

// View Cart
document.getElementById("cart-button").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    const total = cart.reduce((sum, product) => sum + product.price, 0);
    const items = cart.map(product => product.name).join("\n");

    alert("Your Cart:\n" + items + "\n\nTotal: " + total.toFixed(2) + " SAR");
});

// Product Search
function searchProducts() {
    const term = document.getElementById("search-input").value.toLowerCase().trim();

    products.forEach(product => {
        const card = document.getElementById(product.id).closest("article");

        card.style.display = product.name.toLowerCase().includes(term)
            ? "" : "none";
    });
}

document.getElementById("search-button").addEventListener("click", searchProducts);

document.getElementById("search-input").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchProducts();
    }
});

// Category Filter
function filterCategory(category) {
    products.forEach(product => {
        const card = document.getElementById(product.id).closest("article");

        card.style.display = product.category === category || category === "all"
            ? "" : "none";
    });
}

document.getElementById("category-fruits").addEventListener("click", function () {
    filterCategory("fruits");
});

document.getElementById("category-dairy").addEventListener("click", function () {
    filterCategory("dairy");
});

document.getElementById("category-bakery").addEventListener("click", function () {
    filterCategory("bakery");
});

// Weekly Offers Banner
document.getElementById("weekly-offers-banner").addEventListener("click", function () {
    filterCategory("all");
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
});
