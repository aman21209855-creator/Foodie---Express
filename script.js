const foods = [
    {name: "Burger 🍔", price: 120},
    {name: "Pizza 🍕", price: 200},
    {name: "French Fries 🍟", price: 90},
    {name: "Sandwich 🥪", price: 100},
    {name: "Cold Coffee 🥤", price: 80},
    {name: "Cake 🍰", price: 150}

];

let cart = [];

const foodList = document.getElementById("food-list");
const cartItems = document.getElementById("cart-items");

function displayFoods() {
    foodList.innerHTML = "";

    foods.forEach((food, index) => {
        foodList.innerHTML += `
            <div class="food-card">
                <h3>${food.name}</h3>
                <p>Price: ₹${food.price}</p>
                <button class="btn" onclick="addToCart(${index})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(index) {
    cart.push(foods[index]);
    displayCart();
}

function displayCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(food => {
        cartItems.innerHTML += `<p>${food.name} - ₹${food.price}</p>`;
        total += food.price;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText = cart.length;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add food to cart!");
        return;
    }

    alert("Your order has been placed successfully!");
    cart = [];
    displayCart();
}

displayFoods();