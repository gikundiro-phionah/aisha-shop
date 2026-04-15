const CART_KEY = "cart";
let cart = [];

function loadCart() {
  const saved = localStorage.getItem(CART_KEY);
  cart = saved ? JSON.parse(saved) : [];
  updateCartCount();
  updateCartSidebar();
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(name, price) {
  cart.push({ name, price });
  saveCart();
  updateCartCount();
  updateCartSidebar();
  alert(name + " added to cart!");
}

function buyNow(name, price) {
  const singleItem = [{ name, price }];
  localStorage.setItem(CART_KEY, JSON.stringify(singleItem));
  window.location.href = "checkout.html";
}

function viewCart() {
  document.getElementById("cartSidebar").classList.add("active");
}

function closeCart() {
  document.getElementById("cartSidebar").classList.remove("active");
}

function goToCheckout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  saveCart();
  window.location.href = "checkout.html";
}

function updateCartSidebar() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "Your cart is empty.";
    emptyMessage.className = "empty-cart";
    cartItems.appendChild(emptyMessage);
  } else {
    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "cart-item";

      const itemText = document.createElement("span");
      itemText.textContent = `${item.name} - ${item.price} RWF`;
      itemText.className = "cart-item-text";

      const removeButton = document.createElement("button");
      removeButton.className = "remove-item";
      removeButton.textContent = "Remove";
      removeButton.onclick = () => removeCartItem(index);

      li.appendChild(itemText);
      li.appendChild(removeButton);
      cartItems.appendChild(li);
      total += item.price;
    });
  }

  cartTotal.textContent = `Total: ${total} RWF`;
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  updateCartSidebar();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
  updateCartSidebar();
}

function updateCartCount() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;
  badge.innerText = cart.length;
}

function toggleHeart(el) {
  el.classList.toggle("active");
  el.innerText = el.classList.contains("active") ? "❤️" : "♡";
}

function updateUserDisplay() {
  const user = localStorage.getItem("user");
  const display = document.getElementById("userDisplay");
  if (!display) return;
  display.innerText = user ? `Hi, ${user}` : "";
}

function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("Fill all fields");
    return false;
  }
}

function toggleMenu() {
  let nav = document.getElementById("nav");
  nav.style.display = nav.style.display === "block" ? "none" : "block";
}

function updateDarkModeLabel() {
  let button = document.querySelector(".dark-mode-btn");
  if (!button) return;
  let isDark = document.body.classList.contains("dark-mode");
  button.textContent = isDark ? "Light Mode" : "Dark Mode";
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  updateDarkModeLabel();
}

window.addEventListener("DOMContentLoaded", function () {
  updateDarkModeLabel();
  loadCart();
  updateUserDisplay();
  initGallery();
});

/* gallery filters */
function filterGallery(category) {
  let images = document.querySelectorAll(".gallery-grid img");
  images.forEach(img => {
    if (category === "all" || img.classList.contains(category)) {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}

function initGallery() {
  let galleryImages = document.querySelectorAll(".gallery-grid img");
  galleryImages.forEach(img => {
    img.onclick = () => {
      document.getElementById("lightbox").style.display = "flex";
      document.getElementById("lightbox-img").src = img.src;
    };
  });
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

/* slider */
let images = [
  "images/hijab.jfif",
  "images/shoes.jfif",
  "images/bags.jfif",
  "images/black abaya 1.jfif",
  "images/black abaya 2.jfif",
  "images/black abaya 3.jfif",
  "images/black abaya 4.jfif",
  "images/black abaya 5.jfif",
  "images/white and green.jfif",
  "images/abaya red.jfif"
];

let i = 0;

setInterval(function () {
  let slide = document.getElementById("slide");
  if (slide) {
    slide.src = images[i];
    i = (i + 1) % images.length;
  }
}, 2000);