let cart = [];
let cartTotal = 0;
// Scroll to section when clicking on filter-card
document.querySelectorAll('.filter-card').forEach(card => {
    card.addEventListener('click', () => {
        const text = card.querySelector('.icon-font').textContent
            .replace(/\s+/g, ' ') // normalize spaces
            .trim()
            .toLowerCase();

        let matchHeading = '';

        if (text.includes('pasteries')) matchHeading = 'pasteries';
        else if (text.includes('rice')) matchHeading = 'rice varities';
        else if (text.includes('pizzas') || text.includes('sandwich')) matchHeading = 'pizzas & sandwich';
        else if (text.includes('tiffin')) matchHeading = 'tiffin';
        else if (text.includes('beverges') && !text.includes('hot')) matchHeading = 'beverges';
        else if (text.includes('hot')) matchHeading = 'hot beverges';

        // Now scroll to the corresponding <h3 class="head-font"> heading
        const headings = document.querySelectorAll('h3.head-font');
        for (const heading of headings) {
            const headingText = heading.textContent.replace(/\s+/g, ' ').trim().toLowerCase();
            if (headingText === matchHeading) {
                heading.scrollIntoView({ behavior: 'smooth' });
                break;
            }
        }
    });
});

// Add to Cart
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', () => {
        const detailCard = button.closest('.detail-card');
        const name = detailCard.querySelector('h4').textContent.trim();
        const price = parseFloat(detailCard.querySelector('.price').textContent.replace('₹', '').trim());
        const qtyText = detailCard.querySelector('.quantity-available');
        let stock = parseInt(qtyText.textContent.replace(/\D/g, '') || 0);

        if (stock > 0) {
            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.quantity += 1;
                existing.total = existing.quantity * existing.price;
            } else {
                cart.push({ name, price, quantity: 1, total: price });
            }

            stock -= 1;
            qtyText.textContent = stock > 0 ? `Available: ${stock}` : 'Out of Stock';
            if (stock === 0) button.disabled = true;

            updateCart();
        }
    });
});

function updateCart() {
    const cartTable = document.getElementById('cart-items');
    cartTable.innerHTML = '';
    cartTotal = 0;

    cart.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button class="qty-btn decrease" data-index="${index}">-</button>
                ${item.quantity}
                <button class="qty-btn increase" data-index="${index}">+</button>
            </td>
            <td>₹${item.total}</td>
            <td><button class="remove-item-btn" data-index="${index}">Remove</button></td>
        `;
        cartTable.appendChild(row);
        cartTotal += item.total;
    });

    document.getElementById('cart-total').textContent = cartTotal.toFixed(2);
    document.getElementById('cart-count').textContent = cart.length;

    attachEvents();
}

function attachEvents() {
    // Increase Quantity
    document.querySelectorAll('.increase').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.dataset.index;
            const item = cart[index];
            const detailCard = findCardByName(item.name);
            const qtyText = detailCard.querySelector('.quantity-available');
            let stock = parseInt(qtyText.textContent.replace(/\D/g, '') || 0);

            if (stock > 0) {
                item.quantity += 1;
                item.total = item.quantity * item.price;
                stock -= 1;
                qtyText.textContent = stock > 0 ? `Available: ${stock}` : 'Out of Stock';
                if (stock === 0) {
                    detailCard.querySelector('.add-to-cart-btn').disabled = true;
                }
                updateCart();
            }
        });
    });

    // Decrease Quantity
    document.querySelectorAll('.decrease').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.dataset.index;
            const item = cart[index];
            if (item.quantity > 1) {
                item.quantity -= 1;
                item.total = item.quantity * item.price;

                const detailCard = findCardByName(item.name);
                const qtyText = detailCard.querySelector('.quantity-available');
                let stock = parseInt(qtyText.textContent.replace(/\D/g, '') || 0) + 1;
                qtyText.textContent = `Available: ${stock}`;
                detailCard.querySelector('.add-to-cart-btn').disabled = false;

                updateCart();
            }
        });
    });

    // Remove Item
    document.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = btn.dataset.index;
            const item = cart[index];
            const detailCard = findCardByName(item.name);
            const qtyText = detailCard.querySelector('.quantity-available');
            let stock = parseInt(qtyText.textContent.replace(/\D/g, '') || 0);
            stock += item.quantity;
            qtyText.textContent = `Available: ${stock}`;
            detailCard.querySelector('.add-to-cart-btn').disabled = false;

            cart.splice(index, 1);
            updateCart();
        });
    });
}

function findCardByName(name) {
    const cards = document.querySelectorAll('.detail-card');
    for (const card of cards) {
        const title = card.querySelector('h4').textContent.trim();
        if (title === name) return card;
    }
    return null;
}

// Cart Popup Logic
const cartBtn = document.getElementById('cart-btn');
const cartPopup = document.getElementById('cart-popup');
const closeCartBtn = document.getElementById('close-cart-btn');

cartBtn.addEventListener('click', () => {
    cartPopup.style.display = 'block';
});

closeCartBtn.addEventListener('click', () => {
    cartPopup.style.display = 'none';
});

// Proceed to Pay
document.getElementById('proceed-to-pay-btn').addEventListener('click', () => {
    const takeawayTime = document.getElementById('takeaway-time').value;
    if (!takeawayTime) {
        alert("Please select a takeaway time!");
        return;
    }
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    localStorage.setItem('takeawayTime', takeawayTime);
    localStorage.setItem('cartItems', JSON.stringify(cart));

    window.location.href = `payment.html?total=${cartTotal.toFixed(2)}`;
});

// Search Function
document.getElementById('search-input').addEventListener('input', function () {
    const query = this.value.toLowerCase();
    document.querySelectorAll('.detail-card').forEach(card => {
        const name = card.querySelector('h4').textContent.toLowerCase();
        card.style.display = name.includes(query) ? 'block' : 'none';
    });
});
