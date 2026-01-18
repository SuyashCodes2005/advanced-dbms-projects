const API_URL = '/api';

// Elements
const productForm = document.getElementById('productForm');
const productList = document.getElementById('productList');
const orderForm = document.getElementById('orderForm');
const orderList = document.getElementById('orderList');

// Load products
async function loadProducts() {
    const res = await fetch(`${API_URL}/products`);
    const products = await res.json();
    productList.innerHTML = '';
    products.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `ID: ${p._id} | ${p.name} - $${p.price} | Stock: ${p.stock}`;
        productList.appendChild(li);
    });
}

// Load orders
async function loadOrders() {
    const res = await fetch(`${API_URL}/orders`);
    const orders = await res.json();
    orderList.innerHTML = '';
    orders.forEach(o => {
        const li = document.createElement('li');
        li.textContent = `${o.customerName} ordered ${o.quantity} of ${o.productName} (Product ID: ${o.productId})`;
        orderList.appendChild(li);
    });
}

// Add product
productForm.addEventListener('submit', async e => {
    e.preventDefault();
    const data = {
        name: document.getElementById('name').value,
        price: parseFloat(document.getElementById('price').value),
        stock: parseInt(document.getElementById('stock').value),
        description: document.getElementById('description').value
    };
    await fetch(`${API_URL}/products/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    productForm.reset();
    loadProducts();
});

// Add order
orderForm.addEventListener('submit', async e => {
    e.preventDefault();
    const data = {
        customerName: document.getElementById('customerName').value,
        productId: document.getElementById('productId').value,
        quantity: parseInt(document.getElementById('quantity').value)
    };
    const res = await fetch(`${API_URL}/orders/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    const result = await res.json();
    if(res.status !== 200) alert(result.message);
    orderForm.reset();
    loadOrders();
    loadProducts();
});

// Initial load
loadProducts();
loadOrders();
