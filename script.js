let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    document.getElementById("cartCount").innerText = cart.length;
}

function toggleCart() {
    const modal = document.getElementById("cartModal");
    modal.style.display = modal.style.display === "block" ? "none" : "block";
    displayCartItems();
}

function displayCartItems() {
    const cartItems = document.getElementById("cartItems");
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty</p>";
    } else {
        cartItems.innerHTML = cart.map(item => 
            `<div class="cart-item">${item.name} - ₹${item.price}</div>`
        ).join("");
    }
}
