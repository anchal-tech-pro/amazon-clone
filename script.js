// Product Data

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        rating: 5,
        category:"Electronics"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        rating: 4,
        category:"Electonices"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        rating: 5,
        category:"Fashion"
    },
    {
        id: 4,
        name: "Digital Camera",
        price: 5999,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
        rating: 4,
        category:"Electonics"
    }
];


// Load Cart  from Local Storage
let cart =JSON.parse(localStorage.getItem("amazonCart"))||[];

// Display Products

function displayProducts(productList, elementId) {

    const container = document.getElementById(elementId);
    if (!container){
        console.log("Container not found:",elementId);
        return;
    }
    console.log("Container found:",elementId);
    console.log("Products:",productList);

    container.innerHTML = "";

    productList.forEach(function(product) {

        container.innerHTML += `
            <div class="product-card"
            onclick="showProductDetails(${product.id})">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="rating">
                    ${"★".repeat(product.rating)}
                </p>

                <p class="price">₹${product.price}</p>

                <button onclick="event.stopPropagation(); addToCart(${product.id})">
    Add to Cart
</button>
            </div>
        `;
    });
}


// Trending Products

displayProducts(products.slice(0, 2), "trending-products");


// All Products

displayProducts(products, "product-container");


// Add To Cart

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to Cart!");
}


// Update Cart

function updateCart() {

    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    let totalCount = 0;
    let totalPrice = 0;

    cart.forEach(function(item) {
        totalCount += item.quantity;
        totalPrice += item.price * item.quantity;
    });

   // Save Cart in Local Storage
localStorage.setItem("amazonCart", JSON.stringify(cart));
    cartTotal.innerText = totalPrice;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>

<div class="quantity-controls">
    <button onclick="changeQuantity(${item.id}, -1)">−</button>
    <span>${item.quantity}</span>
    <button onclick="changeQuantity(${item.id}, 1)">+</button>
</div>
                </div>

                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });
}


// Remove Product

function removeFromCart(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    updateCart();
}


// Clear Cart

function clearCart() {

    cart = [];

    updateCart();

    alert("Your cart is empty now!");
}


// Place Order

function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Congratulations! Your order has been placed successfully!");

    cart = [];

    updateCart();
}
function changeQuantity(productId, change) {

    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(function(product) {
            return product.id !== productId;
        });
    }

    updateCart();
}


// Shop Now

function scrollToProducts() {

    document.getElementById("all-products").scrollIntoView({
        behavior: "smooth"
    });
}


// Search Products

function searchProducts() {
    const searchText = document
        .getElementById("search-input")
        .value.toLowerCase().trim();

    const filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(searchText);
    });

    displayProducts(filteredProducts, "product-container");

    document.querySelector(".all-products h2").innerText =
        searchText ? "Search Results" : "All Products";

    document.getElementById("all-products").scrollIntoView({
        behavior: "smooth"
    });
}

function filterCategory() {

    const category = document.getElementById("category-filter").value;

    let filteredProducts;

    if (category === "All") {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(function(product) {
            return product.category === category;
        });
    }

    displayProducts(filteredProducts, "product-container");

    document.getElementById("all-products").scrollIntoView({
        behavior: "smooth"
    });
}
// Show Product Details

function showProductDetails(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product) return;

    document.getElementById("details-container").innerHTML = `
        <div class="details-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="details-info">

                <h2>${product.name}</h2>

                <p>Rating: ${"★".repeat(product.rating)}</p>

                <p class="price">₹${product.price}</p>

                <p>Category: ${product.category}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>

        </div>
    `;

    document.getElementById("product-details").style.display = "block";

    document.getElementById("product-details").scrollIntoView({
        behavior: "smooth"
    });
}


// Close Product Details

function closeProductDetails() {

    document.getElementById("product-details").style.display = "none";

}
   

// Search on Enter Key

document.getElementById("search-input").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchProducts();
    }

});


// Login Form

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("login-email").value;

    const password = document.getElementById("login-password").value;

    if (email && password) {

        const userName = email.split("@")[0];

        document.getElementById("user-greeting").innerText =
            "Hello, " + userName;
            // Save Login User in Local Storage
localStorage.setItem("amazonUser", userName);

        alert("Login Successful! Welcome " + userName);

        loginForm.reset();
    }

});


// Signup Form

const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("signup-name").value;

    const password = document.getElementById("signup-password").value;

    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;
    }

    alert("Account Created Successfully! Welcome " + name);

    signupForm.reset();

});


// Show / Hide Password

function togglePassword(inputId) {

    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

    } else {

        passwordInput.type = "password";

    }
}


// Forgot Password Form

const forgotForm = document.getElementById("forgot-form");

forgotForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("forgot-email").value;

    if (email) {

        alert("Password reset instructions would be sent to: " + email);

        forgotForm.reset();
    }

});


// Initial Cart Display

updateCart();


// Logout Demo

function logoutUser() {

    // Remove saved user
    localStorage.removeItem("amazonUser");

    // Update navbar
    document.getElementById("user-greeting").innerText =
        "Hello, sign in";

    alert("You have logged out successfully!");
}


//load saved User from Local Storage
const savedUser=localStorage.getItem("amazonUser");

if(savedUser) {
  document.getElementById("user-greeting").innerText="Hello,"+savedUser;
}


    