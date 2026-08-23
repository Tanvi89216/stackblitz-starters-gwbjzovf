// ================= CART =================

let cart = [];

// ================= ADD TO CART =================

function addToCart(name, price, image) {
  let existingProduct = cart.find((item) => item.name === name);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      image: image,
      quantity: 1,
    });
  }

  updateCart();

  openCart();
}

// ================= UPDATE CART =================

function updateCart() {
  let cartCount = document.getElementById('cartCount');

  let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartCount.innerText = totalItems;

  let cartItems = document.getElementById('cartItems');

  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty 🛍️
            </p>
        `;

    document.getElementById('cartTotal').innerText = '₹0';

    return;
  }

  cartItems.innerHTML = '';

  cart.forEach(function (item, index) {
    total += item.price * item.quantity;

    cartItems.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    class="cart-product-image"
                    alt="${item.name}"
                >

                <div class="cart-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        ₹${item.price}
                    </p>

                    <div class="quantity">

                        <button
                            onclick="changeQuantity(${index}, -1)"
                        >
                            −
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            onclick="changeQuantity(${index}, 1)"
                        >
                            +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})"
                >
                    ✕
                </button>

            </div>

        `;
  });

  document.getElementById('cartTotal').innerText = '₹' + total;
}

// ================= CHANGE QUANTITY =================

function changeQuantity(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

// ================= REMOVE FROM CART =================

function removeFromCart(index) {
  cart.splice(index, 1);

  updateCart();
}

// ================= OPEN CART =================

function openCart() {
  document.getElementById('cartPanel').classList.add('show');

  document.getElementById('cartOverlay').classList.add('show');
}

// ================= CLOSE CART =================

function closeCart() {
  document.getElementById('cartPanel').classList.remove('show');

  document.getElementById('cartOverlay').classList.remove('show');
}

// ================= CHECKOUT =================

function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty!');

    return;
  }

  alert('Thank you for shopping with ShopEase! 🛍️');
}

// ================= SEARCH =================

function searchProducts() {
  let searchText = document.getElementById('search').value.toLowerCase();

  let products = document.querySelectorAll('.product-card');

  products.forEach(function (product) {
    let name = product.querySelector('h3').innerText.toLowerCase();

    if (name.includes(searchText)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// ================= CATEGORY FILTER =================

function filterProducts(category, button) {
  let products = document.querySelectorAll('.product-card');

  let buttons = document.querySelectorAll('.category-btn');

  buttons.forEach(function (btn) {
    btn.classList.remove('active');
  });

  button.classList.add('active');

  products.forEach(function (product) {
    if (category === 'all' || product.dataset.category === category) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// ================= PRICE FILTER =================

function priceFilter(maxPrice) {
  let products = document.querySelectorAll('.product-card');

  products.forEach(function (product) {
    let price = Number(product.dataset.price);

    if (price <= maxPrice) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// ================= RATING FILTER =================

function ratingFilter(minRating) {
  let products = document.querySelectorAll('.product-card');

  products.forEach(function (product) {
    let rating = Number(product.dataset.rating);

    if (rating >= minRating) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// ================= DISCOUNT FILTER =================

function discountFilter(minDiscount) {
  let products = document.querySelectorAll('.product-card');

  products.forEach(function (product) {
    let discount = Number(product.dataset.discount);

    if (discount >= minDiscount) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}

// ================= SORT =================

function sortProducts() {
  let select = document.getElementById('sort');

  let value = select.value;

  let productsContainer = document.getElementById('products');

  let products = Array.from(document.querySelectorAll('.product-card'));

  if (value === 'low') {
    products.sort(function (a, b) {
      return Number(a.dataset.price) - Number(b.dataset.price);
    });
  }

  if (value === 'high') {
    products.sort(function (a, b) {
      return Number(b.dataset.price) - Number(a.dataset.price);
    });
  }

  if (value === 'rating') {
    products.sort(function (a, b) {
      return Number(b.dataset.rating) - Number(a.dataset.rating);
    });
  }

  products.forEach(function (product) {
    productsContainer.appendChild(product);
  });
}

// ================= RESET =================

function resetFilters() {
  let products = document.querySelectorAll('.product-card');

  products.forEach(function (product) {
    product.style.display = 'block';
  });

  document.getElementById('search').value = '';

  let inputs = document.querySelectorAll(
    'input[type="radio"], input[type="checkbox"]'
  );

  inputs.forEach(function (input) {
    input.checked = false;
  });

  let buttons = document.querySelectorAll('.category-btn');

  buttons.forEach(function (button) {
    button.classList.remove('active');
  });

  buttons[0].classList.add('active');
}
