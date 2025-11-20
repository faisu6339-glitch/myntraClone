// Load navbar
fetch("/navbar.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("navbar-container").innerHTML = data;
    updateCartCount();
  })
  .catch(err => console.error("Navbar load error:", err));

const wishlistContainer = document.getElementById("wishlistItems");
const emptyMessage = document.getElementById("emptyMessage");

function renderWishlist() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  wishlistContainer.innerHTML = "";

  if (wishlist.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";

  wishlist.forEach(product => {
    const item = document.createElement("div");
    item.className = "wishlist-item";

    item.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="item-name">${product.name}</div>
      <div class="company-name">${product.company}</div>
      <div class="price">${product.price}</div>
      <button class="remove-wishlist" data-id="${product.id}">Remove</button>
      <button class="add-to-cart-from-wishlist" data-id="${product.id}">
        <i class="fas fa-shopping-cart"></i> Add to Cart
      </button>
    `;

    wishlistContainer.appendChild(item);
  });

  addWishlistEventListeners();
}

function addWishlistEventListeners() {
  // Remove from wishlist
  document.querySelectorAll(".remove-wishlist").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-id");
      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      wishlist = wishlist.filter(item => item.id !== id);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      renderWishlist();
    });
  });

  // Add to cart from wishlist
  document.querySelectorAll(".add-to-cart-from-wishlist").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-id");
      const item = button.closest(".wishlist-item");

      const product = {
        id: id,
        name: item.querySelector(".item-name")?.textContent.trim(),
        company: item.querySelector(".company-name")?.textContent.trim(),
        price: item.querySelector(".price")?.textContent.trim(),
        image: item.querySelector("img")?.src
      };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      if (!cart.some(p => p.id === product.id)) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Added to cart!");
        updateCartCount();
      } else {
        alert("This item is already in your cart.");
      }
    });
  });
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

document.addEventListener("DOMContentLoaded", renderWishlist);
