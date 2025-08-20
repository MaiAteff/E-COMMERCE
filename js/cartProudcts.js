let productInCart = localStorage.getItem("productInCart")
let allProducts = document.querySelector(".products");
let allfavorites = document.querySelector(".favorites");


if (productInCart) {
  drawProductCart(JSON.parse(productInCart));
}

function drawProductCart(products) {
  const productCards = products.map((item) => {
    const quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1;
    return `
      <div id="product-${item.id}" class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
        <div class="card h-100 border border-info shadow-sm">
          <img class="card-img-top p-3" src="${item.imageURL}" alt="${item.title}" style="object-fit: contain; height: 180px;">

          <div class="card-body">
            <h5 class="card-title text-truncate">${item.title}</h5>
            <p class="card-text mb-1"><strong>Category:</strong> ${item.category}</p>
            <p class="card-text mb-1"><strong>Color:</strong> ${item.color}</p>
            <p class="card-price mb-2">
              <span class="text-muted"><del>${item.price}</del></span>
              <span class="text-danger fw-bold ms-2">${item.salePrice} EGP</span>
            </p>
          </div>

          <div class="card-footer bg-white border-0 d-flex flex-column align-items-center">
            <button 
              id="remove-btn-${item.id}" 
              class="btn btn-sm btn-outline-danger mb-2 w-100" 
              onClick="removeFromCart(${item.id}, ${item.salePrice}, true)">
              Remove From Cart
            </button>

            <div class="d-flex align-items-center justify-content-center w-100">
              <button 
                class="btn btn-sm btn-outline-secondary me-2" 
                onClick="decreaseQuantity(${item.id}, ${item.salePrice})">−</button>
              
              <div id="quantity-${item.id}" class="fs-5 fw-bold text-primary px-3">
                ${quantity}
              </div>

              <button 
                class="btn btn-sm btn-outline-secondary ms-2" 
                onClick="increaseQuantity(${item.id}, ${item.salePrice})">+</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  allProducts.innerHTML = productCards.join('');
}

// ---------------------------------------------------------------------------------------------
// totalPrice.innerHTML = total;
// const totalPrice = document.querySelector(".total .totalPrice");
// console.log(totalPrice.innerHTML);
if (addItemStorage) totalPrice.innerHTML = total + " EGP";
// console.log(total);


// -----------------------------------------------
function increaseQuantity(id, salePrice) {
  pls(id, salePrice);
}
function decreaseQuantity(id, salePrice) {
  mins(id, salePrice);
}
// ----------------------------------------------------


// -----------------------------------------------------------

function drawFavData() {
  const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

  let itemsPerSlide;
  if (window.innerWidth < 576) {
    itemsPerSlide = 1;
  } else if (window.innerWidth < 768) {
    itemsPerSlide = 2; 
  } else{
    itemsPerSlide = 3;
  }

  let slides = [];
  let slideContent = [];

  favorites.forEach((favoriteId, index) => {
    const item = products.find((product) => product.id === favoriteId);
    if (!item) return; // skip if not found

    slideContent.push(`
      <div class="d-flex col-${12/itemsPerSlide}">
        <div class="card shadow-sm border-0 flex-fill">
          <!-- Image with floating heart -->
          <div class="position-relative">
            <img src="${item.imageURL}" 
                class="card-img-top rounded-top" 
                alt="${item.title}" 
                style="height: 180px; object-fit: contain;">

            <!-- Heart button -->
            <div class="  position-absolute top-0 end-0 m-2 p-2"
                    >
              <i id="fav-${item.id}" class="fas fa-heart text-primary" onclick="removeFromFavoritesCart(${item.id})"></i>
            </div>
          </div>

          <!-- Body -->
          <div class="card-body text-center">
            <h6 class="card-title fw-bold text-dark mb-1">${item.title}</h6>
            <p class="text-muted small mb-2">${item.category}</p>
            <span class="badge bg-info text-dark">Favorite</span>
          </div>
        </div>
      </div>

    `);

    // When a slide is filled OR last item reached
    const isLastInSlide = (index + 1) % itemsPerSlide === 0 || index === favorites.length - 1;
    if (isLastInSlide) {
      const isActive = slides.length === 0 ? "active" : "";

      slides.push(`
        <div class="carousel-item ${isActive}">
          <div class="row">${slideContent.join("")}</div>
        </div>
      `);
      slideContent = [];
    }
  });

  // Inject into DOM
  const carouselInner = document.querySelector(".carousel-inner");
  if (carouselInner) carouselInner.innerHTML = slides.join("");
}
drawFavData();
window.addEventListener("resize", () => {
  drawFavData(); // redraw carousel whenever screen resizes
});
// ------------------------------------------------------------

function removeFromFavoritesCart(id) {
  removeFromFavorites(id);
  drawFavData();
}