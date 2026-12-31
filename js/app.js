import { BRAND_NAME, WHATSAPP_NUMBER, PRODUCTS, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from './config.js';

// Gestionnaire du panier dans le localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Initialisation
document.getElementById('brand-name').innerText = BRAND_NAME;

// Rendu des produits
const container = document.getElementById('products');
PRODUCTS.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `<h3>${p.name}</h3>
    <select id="select-${p.id}">
        ${p.variants.map(v => `<option value="${v.price}">${v.weight} - ${v.price} DH</option>`).join('')}
    </select>
    <button onclick="addToCart(${p.id})">Ajouter</button>`;
    container.appendChild(div);
});

// Fonction globale pour le bouton
window.addToCart = (id) => {
    const price = parseInt(document.getElementById(`select-${id}`).value);
    const weight = document.getElementById(`select-${id}`).options[document.getElementById(`select-${id}`).selectedIndex].text;
    const name = PRODUCTS.find(p => p.id === id).name;

    cart.push({ name, weight, price });
    saveCart();
    alert('Ajouté au panier !');
};
