import { BRAND_NAME, WHATSAPP_NUMBER, PRODUCTS, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from './config.js';

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateUI() {
    document.getElementById('cart-count').innerText = cart.length;
    // Mise à jour simple du total pour l'exemple
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById('cart-total').innerText = total;
}

window.toggleCart = () => {
    document.getElementById('cart-drawer').classList.toggle('hidden');
};

window.addToCart = (id) => {
    const price = parseInt(document.getElementById(`select-${id}`).value);
    const weight = document.getElementById(`select-${id}`).options[document.getElementById(`select-${id}`).selectedIndex].text;
    const name = PRODUCTS.find(p => p.id === id).name;
    cart.push({ name, weight, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateUI();
    alert('Ajouté au panier !');
};

document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const fee = total >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const finalTotal = total + fee;

    let message = `Bonjour, je souhaite commander sur ${BRAND_NAME} :\n`;
    cart.forEach(item => message += `- ${item.name} (${item.weight}) : ${item.price} DH\n`);
    message += `\nTotal TTC : ${finalTotal} DH\n`;
    message += `Adresse : ${document.getElementById('address').value}, ${document.getElementById('city').value}\n`;
    message += `Client : ${document.getElementById('name').value} (${document.getElementById('phone').value})`;

    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
});

updateUI();
