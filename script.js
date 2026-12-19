const foods = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic cheese pizza with fresh toppings.",
        price: 199,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
    },
    {
        id: 2,
        name: "Cheese Burger",
        description: "Juicy burger with cheese and fresh vegetables.",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 3,
        name: "White Sauce Pasta",
        description: "Creamy pasta with herbs and cheese.",
        price: 179,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 4,
        name: "Veg Sandwich",
        description: "Fresh sandwich loaded with vegetables.",
        price: 99,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
    },
    {
        id: 5,
        name: "French Fries",
        description: "Crispy and golden salted fries.",
        price: 89,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 6,
        name: "Chocolate Shake",
        description: "Cold and delicious chocolate shake.",
        price: 119,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
    }
];

let cart = [];

const foodContainer = document.getElementById("food-container");

function displayFoods() {
    foodContainer.innerHTML = foods.map(food => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <div class="food-bottom">
                    <span class="price">₹${food.price}</span>
                    <button class="add-btn"
                        onclick="addToCart(${food.id})">
                        Add +
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function addToCart(id) {
    const food = foods.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...food, quantity: 1});
    }

    updateCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    updateCart();
}

function removeItem(id) {
    cart = cart.filter(food => food.id !== id);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is currently empty.</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} each</p>
                </div>

                <div class="quantity">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <strong>₹${item.price * item.quantity}</strong>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>
            </div>
        `).join("");
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("total").textContent = total;
}

function openCheckout() {
    if (cart.length === 0) {
        alert("Please add some food to your cart first!");
        return;
    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("order-form").addEventListener("submit", function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!name || !phone || !address) {
        alert("Please fill all delivery details.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("order-message").textContent =
        `Thank you ${name}! Your demo order of ₹${total} has been placed successfully.`;

    cart = [];
    updateCart();
    this.reset();
});

displayFoods();
updateCart();
