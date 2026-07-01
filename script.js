// Cart functionality with quantity
let cart = [];
let cartCount = document.getElementById('cart-count');
let cartTotal = document.getElementById('cart-total');
let cartItems = document.getElementById('cart-items');

document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        const product = btn.parentElement;
        const id = product.dataset.id;
        const name = product.querySelector('h3').textContent;
        const price = parseFloat(product.querySelector('p').textContent.split('$')[1].split('/')[0]);
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }
        updateCart();
    });
});

function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartItems.innerHTML = cart.map(item => `<p>${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>`).join('');
    cartTotal.textContent = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
}

// Modal for cart
const modal = document.getElementById('cart-modal');
document.getElementById('cart-link').addEventListener('click', () => modal.style.display = 'block');
document.querySelector('.close').addEventListener('click', () => modal.style.display = 'none');

// Checkout with Stripe
const stripe = Stripe('pk_test_your_stripe_publishable_key'); // Replace with real key
const elements = stripe.elements();
const cardElement = elements.create('card');
cardElement.mount('#payment-element');

document.getElementById('checkout-btn').addEventListener('click', () => {
    document.getElementById('checkout').classList.remove('hidden');
});

document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const amount = parseFloat(cartTotal.textContent) * 100; // In cents
    // Fetch client_secret from backend (see previous notes)
    const { error } = await stripe.confirmCardPayment('client_secret_placeholder', {
        payment_method: { card: cardElement }
    });
    if (!error) {
        alert('Payment successful! Order placed. Tracking email sent.');
        cart = []; updateCart(); modal.style.display = 'none';
    } else {
        alert('Payment failed: ' + error.message);
    }
});

// Newsletter and Contact
document.getElementById('newsletter').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Subscribed! Check your email for 10% off.');
});

document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! We\'ll respond within 24 hours.');
});

// Scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView();
}