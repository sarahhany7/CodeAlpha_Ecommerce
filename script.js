let products = []; 
let cart = [];

// جلب المنتجات من السيرفر
async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:5000/api/products');
        products = await response.json(); 
        displayProducts(); 
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

const productsContainer = document.getElementById('products-container');

function displayProducts() {
    productsContainer.innerHTML = "";
    products.forEach(product => {
        const productHTML = `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productsContainer.innerHTML += productHTML;
    });
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('open');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotal = document.getElementById('cart-total');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty</p>';
        cartTotal.innerText = "0";
        return;
    }
    
    cartItemsContainer.innerHTML = "";
    let totalCost = 0;
    cart.forEach(item => {
        totalCost += item.price * item.quantity;
        const itemHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                <div>
                    <h4 style="font-size: 14px;">${item.name}</h4>
                    <small style="color: #666;">$${item.price} x ${item.quantity}</small>
                </div>
                <button onclick="removeFromCart(${item.id})" style="background: #ff4757; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Remove</button>
            </div>
        `;
        cartItemsContainer.innerHTML += itemHTML;
    });
    cartTotal.innerText = totalCost;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("🎉 Order placed successfully! Thank you for shopping with us.");
    cart = [];
    updateCartUI();
    toggleCart();
}

// تشغيل جلب البيانات بمجرد فتح الصفحة
fetchProducts();