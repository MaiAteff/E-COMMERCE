// Selectors
const noInternet = document.querySelector(".noInternet");
const allProducts = document.querySelector(".products");
const AddToCartBtn = document.querySelector(".AddToCartBtn");
const RemoveFromCartBtn = document.querySelector(".RemoveFromCartBtn");

const buyProudect = document.querySelector(".buyProudect");
const shoppingCartIcon = document.querySelector(".shoppingCart");
const cartsProudect = document.querySelector(".cartsProudect");
const search = document.getElementById('search');
const searchOption = document.getElementById('searchOption');

// Function to update status
function updateNetworkStatus() {
    noInternet.classList.toggle("hidden", navigator.onLine);
}

// Run when page loads
window.addEventListener("load", updateNetworkStatus);

// Listen for changes
window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);




// Create product card HTML
function createProductCard(product) {
    const heartIconClass = checkFavorite(product.id) ? "fas" : "far";

    return `
    <div class="product-item col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex">
      <div class="card border border-info flex-fill">
        <img class="product-item-img card-img-top" src="${product.imageURL}" alt="${product.title}">
        
        <div class="product-itm-desc card-body pb-0 pl-4">
          <p class="card-title mb-1 text-primary">${product.title}</p>
          <p class="card-text mb-1">${product.category}</p>
          <p class="color mb-1">${product.color}</p>
          <p class="card-price mb-1">
            <span><del class=" text-danger">${product.price} EGP</del> ${product.salePrice} EGP</span>
          </p>
          <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
            <button id="add-btn-${product.id}" class="AddToCartBtn btn btn-sm btn-outline-primary mb-2" onClick="addTOCart(${product.id})"> Add To Cart </button>
            <button id="remove-btn-${product.id}" class="RemoveFromCartBtn btn btn-sm btn-outline-danger mb-2" onClick="removeFromCart(${product.id}, ${product.salePrice})"> Remove </button>
            <i id="fav-${product.id}" class="${heartIconClass} fa-heart" onClick="addFav(${product.id})"></i>
          </div>
        </div>

      </div>
    </div>
  `;
}

// Render products
function drawData() {
    allProducts.innerHTML = products.map(createProductCard).join("");
}

// Initial render
drawData();


// -------------------------------------------------------------------------------------------------------------
// Get data from local storage

if (addItemStorage) {
    addItemStorage.map((item) => {
        drawBuyProduct(item);
        document.getElementById(`add-btn-${item.id}`).style.display = "none";
        document.getElementById(`remove-btn-${item.id}`).style.display = "inline-block";
    })
    totalPrice.innerHTML = total + " EGP";
    // Update badge
    updateCartBadge();
}
function increaseQuantity(id, salePrice) {
    pls(id, salePrice);
    openCart();
}
function decreaseQuantity(id, salePrice) {
    mins(id, salePrice);
    openCart();
}

function addTOCart(id) {
    if (!localStorage.getItem("userName")) {
        window.location = "login.html";
        return;
    }
    let choosenItem = products.find((item) => item.id === id);
    let itemIndex = addItemStorage.findIndex((item) => item.id === id);
    if (itemIndex !== -1) {
        badge.style.display = "none";
        return;
    }
    // Add item
    drawBuyProduct(choosenItem);
    addItemStorage = [...addItemStorage, choosenItem];

    // Save in localStorage
    localStorage.setItem("productInCart", JSON.stringify(addItemStorage));
    localStorage.setItem(`quantity-${choosenItem.id}`, "1");

    // Update total price
    total += (+choosenItem.salePrice);
    updateTotalPrice(total);

    // Toggle buttons visibility
    toggleCartButtons(id, true);

    // Update badge
    updateCartBadge();
}
function drawBuyProduct(item) {
    if (!document.getElementById(`buyProudectItem-${item.id}`)) {
        let quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1;

        buyProudect.innerHTML += `<div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
        <span class="col-6">${item.title}</span>
        <span class="col-2" id="quantity-${item.id}">${quantity}</span>
        <span class="text-danger mins col-2" onClick="decreaseQuantity(${item.id},${item.salePrice})">-</span>
        <span class="text-success pls col-2" onClick="increaseQuantity(${item.id},${item.salePrice})">+</span>
      </div>`;
    }
}

// --------------------------------------------------------------------------
function checkFavorite(itemId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || "[]");
    return favorites.includes(itemId);
}

function addFav(id) {
    if (!localStorage.getItem("userName")) {
        window.location = "login.html";
        return;
    }
    const heartIcon = document.getElementById(`fav-${id}`);
    const isFavorite = heartIcon.classList.toggle("fas");
    heartIcon.classList.toggle("far", !isFavorite);
    isFavorite ? addToFavorites(id) : removeFromFavorites(id);
}

function addToFavorites(itemId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || "[]");
    if (!favorites.includes(itemId)) {
        favorites.push(itemId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// -------------------------------------------------------------------

shoppingCartIcon.addEventListener("click", openCart)


// --------------------------------------------------------------------------------------
let modeSearch = 'title';


searchOption.addEventListener('change', function () {
    let selectedValue = this.value;

    if (selectedValue === "searchTittle") {
        modeSearch = 'title';
        console.log(searchOption.value);
    } else if (selectedValue === "searchCategory") {
        modeSearch = 'category';
        console.log(searchOption.value);
    }

    search.placeholder = `search by ${modeSearch}`;
    search.focus();
    search.value = '';
    drawData();
});

// Open cart
function openCart() {
    if (!buyProudect.innerHTML.trim()) return;
    cartsProudect.style.display = cartsProudect.style.display === "block" ? "none" : "block";
}

// -----
function searchData(value) {
    //filter products
    const filteredProducts = products.filter(item => {
        if (modeSearch === 'title') {
            return item.title.toLowerCase().includes(value.toLowerCase());
        } else if (modeSearch === 'category') {
            return item.category.toLowerCase().includes(value.toLowerCase());
        }
        return false;
    });

    allProducts.innerHTML = filteredProducts.map(createProductCard).join('');
}


