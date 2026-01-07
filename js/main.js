// =========================
// Simple Add to Cart System
// =========================

// Get existing cart from localStorage or create empty array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add to Cart buttons functionality
document.querySelectorAll('.product-card button').forEach(btn => {
    btn.addEventListener('click', () => {
        const productCard = btn.parentElement;
        const name = productCard.querySelector('h6').innerText;
        const price = productCard.querySelector('p').innerText;

        // Check if item already in cart
        let existing = cart.find(item => item.name === name);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        saveCart(); // Save cart to localStorage
        alert(name + " added to cart!");
        console.log(cart);
    });
});

// =========================
// Cart Page Dynamic Table
// =========================
if (document.getElementById('cart-table')) {
    let cartTable = document.getElementById('cart-table');

    // Clear existing rows except header
    cartTable.innerHTML = `
    <tr>
        <th>Product</th>
        <th>Price</th>
        <th>Quantity</th>
        <th>Remove</th>
    </tr>
    `;

    cart.forEach((item, index) => {
        let row = cartTable.insertRow();
        row.insertCell(0).innerText = item.name;
        row.insertCell(1).innerText = item.price;
        row.insertCell(2).innerText = item.quantity;

        // Remove button
        let removeCell = row.insertCell(3);
        let removeBtn = document.createElement('button');
        removeBtn.className = 'btn btn-sm btn-danger';
        removeBtn.innerText = 'Remove';
        removeBtn.addEventListener('click', () => {
            cart.splice(index, 1);
            saveCart();
            location.reload(); // Refresh page to update table
        });
        removeCell.appendChild(removeBtn);
    });
}
