const totalPrice = document.querySelector(".total .totalPrice");
const badge = document.querySelector(".badge");
let total = localStorage.getItem("totalPrice") ? (+localStorage.getItem("totalPrice")) : 0;
let addItemStorage = localStorage.getItem("productInCart") ? JSON.parse(localStorage.getItem("productInCart")) : [];

const products = [
    { id: 1, title: "Dell G15-5520", category: "laptop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
    { id: 2, title: "Lenovo V15", category: "laptop", color: "gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
    { id: 3, title: "HP Victus", category: "laptop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
    { id: 4, title: "Dell Vostro", category: "laptop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
    { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
    { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
    { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "images/Earbuds3.jpg" },
    { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "images/Earbuds4.jpg" },
    { id: 9, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "images/Over Ear1.jpg" },
    { id: 10, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: "images/smartwatch1.jpg" },
    { id: 11, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: "images/smartwatch2.jpg" },
    { id: 12, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: "images/smartwatch3.jpg" },
    { id: 13, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: "images/phone1.jpg" },
    { id: 14, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: "images/phone2.jpg" },
    { id: 15, title: "Oppo Reno 8T", category: "phone", Gold: "gray", price: "12793", salePrice: "12.445", imageURL: "images/phone3.jpg" },
    { id: 16, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: "images/phone4.jpg" },
    { id: 17, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: "images/phone5.jpg" },
    { id: 18, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: "images/phone6.jpg" },
    { id: 19, title: "Galaxy Z Fold5", category: "phone", color: "	Light blue", price: "73930", salePrice: "66000", imageURL: "images/phone7.jpg" },
]

// Increase quantity
function pls(id, salePrice) {
    let quantityElement = document.getElementById(`quantity-${id}`);
    let quantity = parseInt(quantityElement.textContent, 10) || 0;

    quantity++;
    quantityElement.innerHTML = quantity;
    localStorage.setItem(`quantity-${id}`, quantity.toString());
    total += (+salePrice);
    updateTotalPrice(total);
    // openCart();
}

// Decrease quantity
function mins(id, salePrice) {
    const quantityElement = document.getElementById(`quantity-${id}`);
    let quantity = parseInt(quantityElement.textContent, 10) || 0;

    if (quantity > 1) {
        quantity--;
        quantityElement.innerHTML = quantity;
        localStorage.setItem(`quantity-${id}`, quantity.toString());
        total -= (+salePrice);
        updateTotalPrice(total);
    }
    else {
        removeFromCart(id, salePrice);
    }
    // openCart();
}

function removeFromCart(id, salePrice, fromCartPage = false) {
    const itemIndex = addItemStorage.findIndex((item) => item.id === id);
    if (itemIndex == -1) return;

    // Remove quantity from local storage
    const quantity = localStorage.getItem(`quantity-${id}`);
    localStorage.removeItem(`quantity-${id}`);

    // Update product in local storage
    addItemStorage.splice(itemIndex, 1);
    localStorage.setItem("productInCart", JSON.stringify(addItemStorage));

    // Update total price
    total -= salePrice * quantity;
    updateTotalPrice(total);

    if (!fromCartPage) {
        console.log('sjksks');
        // Toggle buttons visibility
        toggleCartButtons(id, false);
        // Update badge
        updateCartBadge();
        // Remove product item from DOM
        document.getElementById(`buyProudectItem-${id}`)?.remove();
    }

    // Remove product item from DOM
    document.getElementById(`product-${id}`)?.remove();
}

// Update total Price
function updateTotalPrice(total) {
    totalPrice.innerHTML = `${total} EGP`;
    localStorage.setItem("totalPrice", JSON.stringify(total));
}

// toggle add/remove buttons
function toggleCartButtons(id, inCart) {
    document.getElementById(`add-btn-${id}`).style.display = inCart ? "none" : "inline-block";
    document.getElementById(`remove-btn-${id}`).style.display = inCart ? "inline-block" : "none";
}

// update cart badge
function updateCartBadge() {
    if (addItemStorage.length > 0) {
        badge.style.display = "flex";
        badge.innerHTML = addItemStorage.length;
    } else {
        badge.style.display = "none";
    }
}

function removeFromFavorites(itemId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || "[]");
    const index = favorites.indexOf(itemId);
    if (index !== -1) {
        favorites.splice(index, 1);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
}
