// Sample products data
const products = [
    { id: 1, name: 'Laptop', price: 999.99, description: 'Powerful computing device', emoji: '💻' },
    { id: 2, name: 'Smartphone', price: 699.99, description: 'Latest mobile technology', emoji: '📱' },
    { id: 3, name: 'Headphones', price: 199.99, description: 'Premium sound quality', emoji: '🎧' },
    { id: 4, name: 'Smart Watch', price: 299.99, description: 'Stay connected', emoji: '⌚' },
    { id: 5, name: 'Camera', price: 499.99, description: 'Capture memories', emoji: '📷' },
    { id: 6, name: 'Tablet', price: 449.99, description: 'Perfect for entertainment', emoji: '📱' },
    { id: 7, name: 'Keyboard', price: 79.99, description: 'Mechanical gaming', emoji: '⌨️' },
    { id: 8, name: 'Mouse', price: 49.99, description: 'Wireless precision', emoji: '🖱️' },
    { id: 9, name: 'Monitor', price: 349.99, description: '4K Ultra HD display', emoji: '🖥️' },
    { id: 10, name: 'Speaker', price: 129.99, description: 'Bluetooth speaker', emoji: '🔊' },
    { id: 11, name: 'Power Bank', price: 59.99, description: 'Fast charging', emoji: '🔋' },
    { id: 12, name: 'USB Cable', price: 19.99, description: 'Durable cable', emoji: '🔌' }
];

let cart = [];
let filteredProducts = [...products];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartIcon = document.querySelector('.cart-icon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const searchInput = document.getElementById('searchInput');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    loadCartFromStorage();
});

// Setup event listeners
function setupEventListeners() {
    cartIcon.addEventListener('click', () => {
        cartSidebar.classList.add('open');
    });

    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });

    searchInput.addEventListener('input', (e) => {
        filterProducts(e.target.value);
    });

    document.getElementById('checkoutBtn').addEventListener('click', checkout);
}

// Render products
function renderProducts() {
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Filter products by search
function filterProducts(query) {
    const lowerQuery = query.toLowerCase();
    filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery)
    );
    renderProducts();
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    saveCartToStorage();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToStorage();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
        saveCartToStorage();
    }
}

// Update cart display
function updateCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty</div>';
        updateCartSummary();
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    updateCartSummary();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1;
    alert(`Thank you for your purchase! Total: $${total.toFixed(2)}\n\nYour order has been placed.`);
    
    cart = [];
    updateCart();
    saveCartToStorage();
    cartSidebar.classList.remove('open');
}

// Local Storage
function saveCartToStorage() {
    localStorage.setItem('shopping-cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('shopping-cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCart();
    }
}
