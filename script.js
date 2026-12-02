
const cakes = [
    {
        id: 1,
        name: "Chocolate Truffle",
        category: "Chocolate",
        price: 650,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        description: "Rich chocolate with creamy ganache."
    },
    {
        id: 2,
        name: "Strawberry Cake",
        category: "Fruit",
        price: 550,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600",
        description: "Fresh strawberry with soft cream."
    },
    {
        id: 3,
        name: "Red Velvet",
        category: "Special",
        price: 750,
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600",
        description: "Classic red velvet with cream cheese."
    },
    {
        id: 4,
        name: "Black Forest",
        category: "Chocolate",
        price: 600,
        image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600",
        description: "Chocolate, cherries and whipped cream."
    },
    {
        id: 5,
        name: "Fruit Cake",
        category: "Fruit",
        price: 500,
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600",
        description: "Loaded with delicious fresh fruits."
    },
    {
        id: 6,
        name: "Birthday Special",
        category: "Special",
        price: 900,
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600",
        description: "A beautiful cake for your celebrations."
    }
];

let cart = [];
let currentCategory = "All";

const cakeContainer = document.getElementById("cake-container");
const searchInput = document.getElementById("search");

// Display cakes
function displayCakes(list) {
    cakeContainer.innerHTML = "";

    if (list.length === 0) {
        cakeContainer.innerHTML = "<p>No cakes found!</p>";
        return;
    }

    list.forEach(cake => {
        cakeContainer.innerHTML += `
            <div class="cake-card">
                <img src="${cake.image}" alt="${cake.name}">
                <div class="cake-info">
                    <h3>${cake.name}</h3>
                    <p>${cake.description}</p>
                    <div class="cake-bottom">
                        <span class="price">₹${cake.price}</span>
                        <button class="add-btn" onclick="addToCart(${cake.id})">
                            + Add
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Filter cakes
function filterCakes(category, button) {
    currentCategory = category;

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    applyFilters();
}

// Search cakes
searchInput.addEventListener("input", applyFilters);

function applyFilters() {
    const searchText = searchInput.value.toLowerCase();

    const filtered = cakes.filter(cake => {
        const matchesCategory =
            currentCategory === "All" ||
            cake.category === currentCategory;

        const matchesSearch =
            cake.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayCakes(filtered);
}

// Add to cart
function addToCart(id) {
    const cake = cakes.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...cake, quantity: 1 });
    }

    updateCart();
}

// Change quantity
function changeQuantity(id, amount) {
    const item = cart.find(cake => cake.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(cake => cake.id !== id);
    }

    updateCart();
}

// Update cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty 🍰</p>';
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price * item.quantity}</p>
                </div>

                <div class="quantity">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });

    cartCount.textContent = count;
    cartTotal.textContent = total;
}

// Open/close cart
function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("open");
    document.getElementById("cart-overlay").classList.toggle("show");
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Please add some cakes to your cart!");
        return;
    }

    let message = "Hello! I want to order:\n\n";

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += `\nTotal Amount: ₹${total}`;

    const whatsappNumber = ""; // Add your WhatsApp number with country code
    if (!/^\d{10,15}$/.test(whatsappNumber)) {
        alert("Please add the bakery WhatsApp number in script.js to enable ordering.");
        return;
    }

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

// Initial display
displayCakes(cakes);
updateCart();
