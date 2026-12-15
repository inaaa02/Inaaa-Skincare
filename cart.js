/* ==========================================================================
   INAA SKINCARE - CART & WISHLIST STORAGE ENGINE (localStorage)
   ========================================================================== */

const CART_STORAGE_KEY = "inaa_skincare_cart_v1";
const WISHLIST_STORAGE_KEY = "inaa_skincare_wishlist_v1";

function formatRupiah(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function getEffectivePrice(product) {
  return product.discountPrice && product.discountPrice < product.price
    ? product.discountPrice
    : product.price;
}

/* --- CART FUNCTIONS --- */
function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Gagal membaca keranjang:", e);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateHeaderBadges();
}

function addToCart(productId, qty = 1) {
  const product = INAA_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  const addQty = Math.max(1, parseInt(qty, 10) || 1);

  if (existing) {
    existing.qty += addQty;
  } else {
    cart.push({
      id: product.id,
      qty: addQty
    });
  }

  saveCart(cart);
  showToast(`"${product.name}" ditambahkan ke keranjang.`);
}

function updateCartQty(productId, newQty) {
  let cart = getCart();
  const parsed = parseInt(newQty, 10);
  if (isNaN(parsed) || parsed <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  } else {
    const target = cart.find((item) => item.id === productId);
    if (target) target.qty = parsed;
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  showToast("Produk dihapus dari keranjang.");
}

function getCartDetails() {
  const cart = getCart();
  const items = [];
  let subtotal = 0;
  let totalQty = 0;

  cart.forEach((entry) => {
    const product = INAA_PRODUCTS.find((p) => p.id === entry.id);
    if (product) {
      const unitPrice = getEffectivePrice(product);
      const lineTotal = unitPrice * entry.qty;
      subtotal += lineTotal;
      totalQty += entry.qty;
      items.push({
        product,
        qty: entry.qty,
        unitPrice,
        lineTotal
      });
    }
  });

  return { items, subtotal, totalQty };
}

/* --- WISHLIST FUNCTIONS --- */
function getWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Gagal membaca wishlist:", e);
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
  updateHeaderBadges();
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function toggleWishlist(productId) {
  const product = INAA_PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  let list = getWishlist();
  if (list.includes(productId)) {
    list = list.filter((id) => id !== productId);
    saveWishlist(list);
    showToast(`"${product.name}" dihapus dari wishlist.`);
  } else {
    list.push(productId);
    saveWishlist(list);
    showToast(`"${product.name}" disimpan ke wishlist.`);
  }

  // Update any heart buttons currently rendered on page
  document.querySelectorAll(`[data-wishlist-btn="${productId}"]`).forEach((btn) => {
    const active = list.includes(productId);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.innerHTML = active ? "&#9829;" : "&#9825;";
  });
}

/* --- HEADER BADGES & TOAST --- */
function updateHeaderBadges() {
  const { totalQty } = getCartDetails();
  const wishlistCount = getWishlist().length;

  document.querySelectorAll("[data-cart-badge]").forEach((el) => {
    el.textContent = totalQty;
  });

  document.querySelectorAll("[data-wishlist-badge]").forEach((el) => {
    el.textContent = wishlistCount;
  });
}

function showToast(message) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}
