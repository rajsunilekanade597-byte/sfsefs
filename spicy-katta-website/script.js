let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart() {
    document.getElementById("count").innerText = cart.length;

    let list = document.getElementById("cartItems");
    let total = 0;

    list.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price;

        list.innerHTML += `
<li>
${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">❌</button>
</li>
`;
    });

    document.getElementById("total").innerText = total;
    saveCart();
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
}

function toggleCart() {
    document.getElementById("cartPanel").classList.toggle("active");
}

function orderWhatsApp() {
    let message = "Order:%0A";

    cart.forEach(item => {
        message += item.name + " - ₹" + item.price + "%0A";
    });

    message += "Total: ₹" + document.getElementById("total").innerText;

    window.open("https://wa.me/917620166643?text=" + message);
}

updateCart();