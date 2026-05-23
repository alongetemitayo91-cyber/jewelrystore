// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

// ==================== PRODUCT DATA ====================
const products = [
  {
    id: 1,
    name: "Eternal Necklace",
    price: "₦1,250,000",
    img: "https://picsum.photos/600/700?random=1",
    description: "Delicate 18K gold necklace.",
  },
  {
    id: 2,
    name: "Promise Ring",
    price: "₦2,890,000",
    img: "https://picsum.photos/600/700?random=2",
    description: "18K gold with natural diamond.",
  },
  {
    id: 3,
    name: "Luna Hoops",
    price: "₦890,000",
    img: "https://picsum.photos/600/700?random=3",
    description: "Bold 18K gold hoops.",
  },
  {
    id: 4,
    name: "Celestial Bracelet",
    price: "₦1,450,000",
    img: "https://picsum.photos/600/700?random=4",
    description: "Elegant gold bracelet.",
  },
  {
    id: 5,
    name: "Royal Pendant",
    price: "₦2,200,000",
    img: "https://picsum.photos/600/700?random=5",
    description: "18K gold pendant.",
  },
  {
    id: 6,
    name: "Heritage Earrings",
    price: "₦1,750,000",
    img: "https://picsum.photos/600/700?random=6",
    description: "Classic drop earrings.",
  },
  {
    id: 7,
    name: "Golden Cuff",
    price: "₦3,100,000",
    img: "https://picsum.photos/600/700?random=7",
    description: "Wide statement gold cuff.",
  },
  {
    id: 8,
    name: "Love Knot Ring",
    price: "₦980,000",
    img: "https://picsum.photos/600/700?random=8",
    description: "Beautiful knot design ring.",
  },
];

// Render Products
const productsGrid = document.getElementById("products-grid");

if (productsGrid) {
  productsGrid.innerHTML = ""; // Clear first to avoid duplicates

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <button class="add-to-cart-btn-small">Add to Cart</button>
    `;

    card.addEventListener("click", (e) => {
      if (!e.target.classList.contains("add-to-cart-btn-small")) {
        openModal(product);
      }
    });

    productsGrid.appendChild(card);
  });
}

// ==================== MODAL ====================
const modal = document.getElementById("product-modal");
const closeModalBtn = document.querySelector(".close-modal");

function openModal(product) {
  document.getElementById("modal-image").src = product.img;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-price").textContent = product.price;
  document.getElementById("modal-description").textContent =
    product.description;
  modal.style.display = "flex";
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", () => (modal.style.display = "none"));
}
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
}

// ==================== CART SYSTEM ====================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) cartCountEl.textContent = count;
}

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} added to cart! 🛍️`);
}

// Handle Add to Cart buttons
document.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("add-to-cart-btn") ||
    e.target.classList.contains("add-to-cart-btn-small")
  ) {
    let productName;

    if (
      document.getElementById("modal-title") &&
      modal.style.display === "flex"
    ) {
      productName = document.getElementById("modal-title").textContent;
    } else {
      const card = e.target.closest(".product-card");
      productName = card ? card.querySelector("h3").textContent : null;
    }

    const product = products.find((p) => p.name === productName);
    if (product) addToCart(product);
  }
});

updateCartCount();

console.log("%cSuave Luxury Loaded ✨", "color: #d4af37; font-size: 14px");
