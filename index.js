
function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks) {
    navLinks.classList.toggle("active");
  }
}

document.addEventListener("DOMContentLoaded", function() {
  // Main banner carousel
  const carouselImages = document.getElementById("carousel-images");
  const images = document.querySelectorAll("#carousel-images img");
  const totalImages = images.length;

  let index = 0;

  function updateCarousel() {
    carouselImages.style.transform = `translateX(-${index * 100}%)`;
  }

  function showNext() {
    index = (index + 1) % totalImages;
    updateCarousel();
  }

  function showPrev() {
    index = (index - 1 + totalImages) % totalImages;
    updateCarousel();
  }

  document.getElementById("next").addEventListener("click", showNext);
  document.getElementById("prev").addEventListener("click", showPrev);

  // Auto slide every 5 seconds
  setInterval(showNext, 5000);
});

document.addEventListener("DOMContentLoaded", function() {
  // First product carousel
  const carousel1 = document.getElementById("carousel-images-1");
  const images1 = document.querySelectorAll("#carousel-images-1 img");
  const nextBtn1 = document.getElementById("next-products-1");
  const prevBtn1 = document.getElementById("prev-products-1");

  if (carousel1 && images1.length > 0) {
    const imgWidth1 = images1[0].offsetWidth + 20; // width + gap
    const visibleCount1 = Math.floor(carousel1.parentElement.offsetWidth / imgWidth1);
    const totalItems1 = images1.length;

    let index1 = 0;
    let autoScroll1;

    function updateCarousel1() {
      carousel1.style.transform = `translateX(-${index1 * imgWidth1}px)`;
    }

    function showNext1() {
      index1 = (index1 + 1) % (totalItems1 - visibleCount1 + 1);
      updateCarousel1();
    }

    function showPrev1() {
      index1 = (index1 - 1 + (totalItems1 - visibleCount1 + 1)) % (totalItems1 - visibleCount1 + 1);
      updateCarousel1();
    }

    nextBtn1.addEventListener("click", showNext1);
    prevBtn1.addEventListener("click", showPrev1);

    function startAutoScroll1() {
      autoScroll1 = setInterval(showNext1, 5000);
    }

    function stopAutoScroll1() {
      clearInterval(autoScroll1);
    }

    const carouselSection1 = carousel1.closest(".carousel-products");
    carouselSection1.addEventListener("mouseenter", stopAutoScroll1);
    carouselSection1.addEventListener("mouseleave", startAutoScroll1);

    updateCarousel1();
    startAutoScroll1();
  }

  // Second product carousel
  const carousel2 = document.getElementById("carousel-images-2");
  const images2 = document.querySelectorAll("#carousel-images-2 img");
  const nextBtn2 = document.getElementById("next-products-2");
  const prevBtn2 = document.getElementById("prev-products-2");

  if (carousel2 && images2.length > 0) {
    const imgWidth2 = images2[0].offsetWidth + 20; // width + gap
    const visibleCount2 = Math.floor(carousel2.parentElement.offsetWidth / imgWidth2);
    const totalItems2 = images2.length;

    let index2 = 0;
    let autoScroll2;

    function updateCarousel2() {
      carousel2.style.transform = `translateX(-${index2 * imgWidth2}px)`;
    }

    function showNext2() {
      index2 = (index2 + 1) % (totalItems2 - visibleCount2 + 1);
      updateCarousel2();
    }

    function showPrev2() {
      index2 = (index2 - 1 + (totalItems2 - visibleCount2 + 1)) % (totalItems2 - visibleCount2 + 1);
      updateCarousel2();
    }

    nextBtn2.addEventListener("click", showNext2);
    prevBtn2.addEventListener("click", showPrev2);

    function startAutoScroll2() {
      autoScroll2 = setInterval(showNext2, 5000);
    }

    function stopAutoScroll2() {
      clearInterval(autoScroll2);
    }

    const carouselSection2 = carousel2.closest(".carousel-products");
    carouselSection2.addEventListener("mouseenter", stopAutoScroll2);
    carouselSection2.addEventListener("mouseleave", startAutoScroll2);

    updateCarousel2();
    startAutoScroll2();
  }
});
document.querySelectorAll('.banner-card').forEach(card => {
  card.addEventListener('click', function(e) {
    e.preventDefault(); // Prevent default anchor behavior
    const link = card.getAttribute('href');

    alert("Redirecting to product category...");

    // Delay redirection slightly for UX (optional)
    setTimeout(() => {
      window.location.href = link;
    }, 300);
  });
});

// ✅ Update Cart Count in Navbar
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

// ✅ Call on DOM load
document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();
});
