let cart = [];

// 1. Fetch Products from Backend
async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:5000/api/shoes');
        const shoesData = await response.json();
        displayProducts(shoesData);
    } catch (error) {
        console.error("Backend connection error:", error);
    }
}

// 2. Display Products (With Delete Button)
function displayProducts(shoes) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = "";

    shoes.forEach(shoe => {
        const productCard = `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 relative">
                <button onclick="deleteProduct(${shoe.id})" class="absolute top-2 right-2 bg-red-500 hover:bg-red-700 text-white p-1 rounded-full text-xs transition z-10 shadow">
                    🗑️ Delete
                </button>
                
                <img src="${shoe.image}" alt="${shoe.name}" class="w-full h-56 object-cover">
                <div class="p-6">
                    <h3 class="font-bold text-xl text-gray-800 mb-2">${shoe.name}</h3>
                    <div class="flex justify-between items-center mt-4">
                        <span class="text-red-500 font-bold text-lg">$${shoe.price}</span>
                        <button onclick='addToCart(${JSON.stringify(shoe)})' class="bg-gray-800 hover:bg-red-500 text-white font-medium py-2 px-4 rounded transition">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productCard;
    });
}

// 3. Delete Product Function
async function deleteProduct(id) {
    if(confirm("Kya aap waqai is shoe ko website se hatana chahte hain?")) {
        try {
            const response = await fetch(`http://localhost:5000/api/shoes/${id}`, {
                method: 'DELETE'
            });
            const data = await response.json();
            alert(data.message);
            fetchProducts(); // Refresh list
        } catch (error) {
            console.error("Delete nahi ho saka:", error);
        }
    }
}

// 4. Add To Cart
function addToCart(shoe) {
    const itemInCart = cart.find(item => item.id === shoe.id);
    if (itemInCart) {
        itemInCart.quantity += 1;
    } else {
        cart.push({ ...shoe, quantity: 1 });
    }
    updateCartUI();
}

// 5. Update Cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = totalItems;

    const cartContainer = document.getElementById('cart-items-container');
    cartContainer.innerHTML = "";
    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        const itemHTML = `
            <div class="flex items-center justify-between border-b pb-2">
                <div class="flex items-center space-x-3">
                    <img src="${item.image}" class="w-12 h-12 object-cover rounded">
                    <div>
                        <h4 class="font-bold text-sm text-gray-800">${item.name}</h4>
                        <p class="text-xs text-gray-500">$${item.price} x ${item.quantity}</p>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-red-500 font-bold">X</button>
            </div>
        `;
        cartContainer.innerHTML += itemHTML;
    });

    document.getElementById('cart-total').innerText = `$${totalPrice}`;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// 6. Sidebar & Modal Logic
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout-btn');

cartBtn.addEventListener('click', () => cartSidebar.classList.remove('translate-x-full'));
closeCartBtn.addEventListener('click', () => cartSidebar.classList.add('translate-x-full'));

// Checkout Open Button Handler
function checkout() {
    if(cart.length === 0) {
        alert("Aapka cart khali hai!");
        return;
    }
    cartSidebar.classList.add('translate-x-full'); // Cart band karo
    checkoutModal.classList.remove('hidden'); // Payment modal kholo
    
    // Total amount modal mein set karna
    const total = document.getElementById('cart-total').innerText;
    document.getElementById('modal-total').innerText = total;
}

closeCheckoutBtn.addEventListener('click', () => checkoutModal.classList.add('hidden'));

// Payment Submit Handler
document.getElementById('payment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("🎉 Payment Successful! Aapka order mil gaya hai. Thank you for shopping at ShoeVerse!");
    cart = []; // Clear cart
    updateCartUI();
    checkoutModal.classList.add('hidden'); // Close modal
});

// Admin Form Add Shoe Handler
document.getElementById('admin-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('shoe-name').value;
    const price = document.getElementById('shoe-price').value;
    const image = document.getElementById('shoe-image').value;

    try {
        const response = await fetch('http://localhost:5000/api/shoes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, price, image })
        });
        const data = await response.json();
        alert(data.message);
        document.getElementById('admin-form').reset();
        fetchProducts();
    } catch (error) {
        console.error("Error adding product:", error);
    }
});

window.onload = fetchProducts;