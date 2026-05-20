// ==========================================
// LOCAL DEMO MENU DATA ARRAY
// ==========================================
const menuItems = [
    { id: 1, name: "Cappuccino", price: 120, image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=400" },
    { id: 2, name: "Latte", price: 140, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400" },
    { id: 3, name: "Sandwich", price: 150, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=400" },
    { id: 4, name: "Brownie", price: 100, image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?q=80&w=400" },
    { id: 5, name: "Burger", price: 180, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400" }
];

// Cart State Storage
let cart = [];

// ==========================================
// INITIALIZATION AND MENU RENDERING
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    renderMenu();
    updateCartUI();
});

// Programmatically render cards onto the document surface
function renderMenu() {
    const menuGrid = document.getElementById("menu-grid");
    menuGrid.innerHTML = ""; // Clear existing fallback structural text

    menuItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "menu-card";
        card.innerHTML = `
            <div>
                <img class="img-placeholder" src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <div class="price">₹${item.price}</div>
            </div>
            <button class="btn" style="width: 100%;" onclick="addToCart(${item.id})">Add to Cart</button>
        `;
        menuGrid.appendChild(card);
    });
}

// ==========================================
// CORE APPLICATION CART MUTATORS
// ==========================================
function addToCart(id) {
    const product = menuItems.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        // Automatically isolate and splice element out if zero limit threshold breached
        cart = cart.filter(item => item.id !== id);
    }
    updateCartUI();
}

// Compute values and re-draw structural nodes across DOM
function updateCartUI() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("checkout-btn");

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
        cartCount.innerText = "0";
        cartTotal.innerText = "₹0";
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;
    cartItemsContainer.innerHTML = "";
    let total = 0;
    let totalItems = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        totalItems += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>
            <div class="quantity-controls">
                <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });

    cartCount.innerText = totalItems;
    cartTotal.innerText = `₹${total}`;
}

// UI Sidebar Toggle Mechanics for Mobile responsiveness
function toggleCart() {
    const sidebar = document.getElementById("cart-sidebar");
    sidebar.classList.toggle("open");
}

// ==========================================
// SIMULATED EXPERIMENTAL PAYMENT TIMERS FLOW
// ==========================================
function startPaymentFlow() {
    // Dynamically query target totals across local scope configurations
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById("pay-amount").innerText = `₹${total}`;

    // Display Screen Overlay Layout
    const overlay = document.getElementById("presentation-overlay");
    overlay.classList.add("active");

    switchStep("loading-card");
    document.getElementById("loading-text").innerText = "Generating payment link...";

    // Stage 1 -> 2: Wait 2 seconds
    setTimeout(() => {
        document.getElementById("loading-text").innerText = "Connecting payment gateway...";
        
        // Stage 2 -> 3: Wait 2 seconds
        setTimeout(() => {
            switchStep("payment-card");
        }, 2000);

    }, 2000);
}

function executePayment() {
    switchStep("success-card");

    // Stage 4 -> 5 Success to Sync Processing: Wait 2.5 seconds
    setTimeout(() => {
        switchStep("sync-card");

        // Stage 5 -> 6 Order Sync to Kitchen State Terminal: Wait 3 seconds
        setTimeout(() => {
            switchStep("order-final-card");
        }, 3000);

    }, 2500);
}

// Helper utility structural engine toggler
function switchStep(targetCardId) {
    const cards = document.querySelectorAll(".modal-step");
    cards.forEach(card => card.classList.add("hidden"));
    
    document.getElementById(targetCardId).classList.remove("hidden");
}

// Cleanup local operations stack and close out client view presentation safely
function resetDemo() {
    cart = [];
    updateCartUI();
    document.getElementById("presentation-overlay").classList.remove("active");
    
    // Close responsive drawer layout view in case viewport dimensions active
    document.getElementById("cart-sidebar").classList.remove("open");
}