// Toggle navbar for smaller screens
function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  const hamburger = document.querySelector(".hamburger");

  if (navLinks) navLinks.classList.toggle("active");
  if (hamburger) hamburger.classList.toggle("open");
}

// Ensure cart and wishlist are initialized in localStorage
if (!localStorage.getItem("cart")) {
  localStorage.setItem("cart", JSON.stringify([]));
}
if (!localStorage.getItem("wishlist")) {
  localStorage.setItem("wishlist", JSON.stringify([]));
}

// Update cart count in navbar
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

// Initialize Add to Cart functionality
function initializeCartFunctionality() {
  const cartButtons = document.querySelectorAll(".add-to-cart");

  cartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".item");
      if (!item) return;

      const product = {
        id: item.getAttribute("data-id"),
        name: item.querySelector(".item-name")?.textContent.trim(),
        company: item.querySelector(".Company-name")?.textContent.trim(),
        price: item.querySelector(".current-price")?.textContent.trim(),
        image: item.querySelector(".item-image")?.src
      };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      if (!cart.some(p => p.id === product.id)) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Added to cart!");
      } else {
        alert("This item is already in your cart.");
      }

      updateCartCount();
    });
  });
}

// Initialize Add to Wishlist functionality
function initializeWishlistFunctionality() {
  const wishButtons = document.querySelectorAll(".add-to-wishlist");

  // Load wishlist once and track it across buttons
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  wishButtons.forEach((button) => {
    const item = button.closest(".item");
    const productId = item.getAttribute("data-id");
    const icon = button.querySelector("i");

    // Show filled heart if already in wishlist
    if (wishlist.some(p => p.id === productId)) {
      button.classList.add("active");
      if (icon) icon.classList.replace("far", "fas");
    }

    // Toggle wishlist on click
    button.addEventListener("click", () => {
      const product = {
        id: productId,
        name: item.querySelector(".item-name")?.textContent.trim(),
        company: item.querySelector(".Company-name")?.textContent.trim(),
        price: item.querySelector(".current-price")?.textContent.trim(),
        image: item.querySelector(".item-image")?.src
      };

      const index = wishlist.findIndex(p => p.id === product.id);

      if (index === -1) {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        button.classList.add("active");
        if (icon) icon.classList.replace("far", "fas");
        alert("Added to wishlist!");
      } else {
        wishlist.splice(index, 1);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        button.classList.remove("active");
        if (icon) icon.classList.replace("fas", "far");
        alert("Removed from wishlist.");
      }
    });
  });
}

// Initialize all handlers once DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  initializeCartFunctionality();
  initializeWishlistFunctionality();
  updateCartCount();
});
