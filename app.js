/* ==========================================================================
   INAA SKINCARE - GLOBAL UI, NAVIGATION, CATALOG, DETAIL, CART, WISHLIST, AUTH
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  injectSharedLayout();
  updateHeaderBadges();
  initNavigationEvents();
  routePageLogic();
});

/* --- SHARED HEADER & FOOTER --- */
function injectSharedLayout() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const headerPlaceholder = document.getElementById("appHeader");
  if (headerPlaceholder) {
    const categoryLinks = INAA_CATEGORIES.map(
      (cat) => `<a href="products.html?category=${encodeURIComponent(cat.id)}">${cat.name}</a>`
    ).join("");

    headerPlaceholder.innerHTML = `
      <div class="top-bar">
        Selamat datang di <strong>Inaa Skincare</strong> • Konsultasi &amp; Order via WhatsApp:
        <a href="https://wa.me/6281256776788" target="_blank" rel="noopener" style="text-decoration:underline; font-weight:700;">081256776788</a>
      </div>
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="Inaa Skincare Home">
            <img src="assets/logo/logo-inaa-skincare.svg" alt="Logo Inaa Skincare">
          </a>

          <nav aria-label="Navigasi Utama">
            <ul class="nav-menu" id="mainNavMenu">
              <li><a href="index.html" class="nav-link ${currentPage === "index.html" ? "active" : ""}">Home</a></li>
              <li><a href="products.html" class="nav-link ${currentPage === "products.html" ? "active" : ""}">Produk</a></li>
              <li class="nav-dropdown">
                <a href="products.html" class="nav-link">Kategori &#9662;</a>
                <div class="dropdown-panel">
                  <a href="products.html">Semua Kategori</a>
                  ${categoryLinks}
                </div>
              </li>
              <li><a href="about.html" class="nav-link ${currentPage === "about.html" ? "active" : ""}">Tentang Kami</a></li>
              <li><a href="contact.html" class="nav-link ${currentPage === "contact.html" ? "active" : ""}">Kontak</a></li>
            </ul>
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="toggleSearchBtn" aria-label="Cari produk" title="Cari Produk">
              &#128269;
            </button>
            <a href="wishlist.html" class="icon-btn" aria-label="Wishlist" title="Wishlist">
              &#9825;
              <span class="badge-count" data-wishlist-badge>0</span>
            </a>
            <a href="cart.html" class="icon-btn" aria-label="Keranjang Belanja" title="Keranjang Belanja">
              &#128722;
              <span class="badge-count" data-cart-badge>0</span>
            </a>
            <a href="login.html" class="icon-btn" aria-label="Akun" title="Masuk / Daftar">
              &#128100;
            </a>
            <button type="button" class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Buka Menu">
              &#9776;
            </button>
          </div>
        </div>

        <div class="search-bar-drawer" id="searchDrawer">
          <div class="container">
            <form class="search-form-inline" action="products.html" method="get">
              <input type="text" name="q" placeholder="Cari nama produk, merek, atau manfaat skincare..." required>
              <button type="submit" class="btn btn-primary btn-sm">Cari</button>
            </form>
          </div>
        </div>
      </header>
    `;
  }

  const footerPlaceholder = document.getElementById("appFooter");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <img src="assets/logo/logo-inaa-skincare.svg" alt="Inaa Skincare" style="height:46px; margin-bottom:14px;">
              <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:16px;">
                Toko perawatan kulit pilihan untuk menemani rutinitas harian Anda agar kulit senantiasa sehat, lembap, dan bercahaya alami.
              </p>
              <a href="https://wa.me/6281256776788?text=Halo%20Inaa%20Skincare%2C%20saya%20ingin%20bertanya%20seputar%20produk%20skincare." target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                Hubungi Kami
              </a>
            </div>

            <div>
              <h4 class="footer-title">Navigasi</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="products.html">Katalog Produk</a></li>
                <li><a href="wishlist.html">Wishlist Saya</a></li>
                <li><a href="cart.html">Keranjang Belanja</a></li>
                <li><a href="about.html">Tentang Kami</a></li>
                <li><a href="contact.html">Kontak</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-title">Kategori Skincare</h4>
              <ul class="footer-links">
                ${INAA_CATEGORIES.map(
                  (c) => `<li><a href="products.html?category=${encodeURIComponent(c.id)}">${c.name}</a></li>`
                ).join("")}
              </ul>
            </div>

            <div>
              <h4 class="footer-title">Informasi Toko</h4>
              <ul class="footer-links">
                <li><strong>Inaa Skincare</strong></li>
                <li>Alamat: Jl. Perintis Kemerdekaan</li>
                <li>
                  WhatsApp:
                  <a href="https://wa.me/6281256776788" target="_blank" rel="noopener" style="color:var(--pink-dark); font-weight:600;">
                    081256776788
                  </a>
                </li>
                <li>
                  Instagram:
                  <a href="https://www.instagram.com/inaaskincare/" target="_blank" rel="noopener" style="color:var(--pink-dark); font-weight:600;">
                    @inaaskincare
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            &copy; ${new Date().getFullYear()} Inaa Skincare — Jl. Perintis Kemerdekaan. All rights reserved.
          </div>
        </div>
      </footer>
    `;
  }
}

function initNavigationEvents() {
  const searchBtn = document.getElementById("toggleSearchBtn");
  const searchDrawer = document.getElementById("searchDrawer");
  if (searchBtn && searchDrawer) {
    searchBtn.addEventListener("click", () => {
      searchDrawer.classList.toggle("open");
      const input = searchDrawer.querySelector("input");
      if (searchDrawer.classList.contains("open") && input) input.focus();
    });
  }

  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.getElementById("mainNavMenu");
  if (mobileBtn && navMenu) {
    mobileBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }
}

/* --- PRODUCT CARD COMPONENT --- */
function createProductCardHTML(product) {
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const activePrice = getEffectivePrice(product);
  const wishActive = isInWishlist(product.id);
  const discountPct = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return `
    <article class="product-card">
      <div class="product-badges">
        ${hasDiscount ? `<span class="badge-pill badge-discount">Hemat ${discountPct}%</span>` : ""}
        ${product.isBestseller ? `<span class="badge-pill badge-bestseller">Terlaris</span>` : ""}
        ${product.isNew ? `<span class="badge-pill badge-new">Terbaru</span>` : ""}
      </div>

      <button
        type="button"
        class="wishlist-float-btn ${wishActive ? "active" : ""}"
        data-wishlist-btn="${product.id}"
        onclick="toggleWishlist('${product.id}')"
        title="Tambah ke Wishlist"
        aria-label="Tambah ${product.name} ke Wishlist"
      >
        ${wishActive ? "&#9829;" : "&#9825;"}
      </button>

      <a href="product-detail.html?id=${encodeURIComponent(product.id)}" class="product-thumb">
        <img src="${product.image}" alt="${product.brand} ${product.name} - ${product.variant}" loading="lazy">
      </a>

      <div class="product-body">
        <div class="product-meta-top">
          <span>${product.brand}</span>
          <span>${product.variant}</span>
        </div>

        <h3 class="product-title">
          <a href="product-detail.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
        </h3>

        <p class="product-benefit">${product.benefits}</p>

        <div class="product-price-row">
          <span class="price-current">${formatRupiah(activePrice)}</span>
          ${hasDiscount ? `<span class="price-original">${formatRupiah(product.price)}</span>` : ""}
        </div>

        <div class="product-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${product.id}', 1)">
            + Keranjang
          </button>
          <a href="product-detail.html?id=${encodeURIComponent(product.id)}" class="btn btn-secondary btn-sm">
            Detail
          </a>
        </div>
      </div>
    </article>
  `;
}

/* --- PAGE ROUTER --- */
function routePageLogic() {
  if (document.getElementById("homeCategoriesGrid")) initHomePage();
  if (document.getElementById("catalogProductsGrid")) initCatalogPage();
  if (document.getElementById("productDetailContainer")) initProductDetailPage();
  if (document.getElementById("cartPageContainer")) initCartPage();
  if (document.getElementById("wishlistGrid")) initWishlistPage();
  if (document.getElementById("loginForm")) initLoginForm();
  if (document.getElementById("registerForm")) initRegisterForm();
}

/* --- 1. HOME PAGE --- */
function initHomePage() {
  const catGrid = document.getElementById("homeCategoriesGrid");
  const icons = ["&#129532;", "&#128167;", "&#10024;", "&#127800;", "&#9728;&#65039;", "&#127807;", "&#127873;"];
  if (catGrid) {
    catGrid.innerHTML = INAA_CATEGORIES.map((cat, i) => {
      const count = INAA_PRODUCTS.filter((p) => p.category === cat.id).length;
      return `
        <a href="products.html?category=${encodeURIComponent(cat.id)}" class="category-card">
          <div class="category-icon">${icons[i % icons.length]}</div>
          <h3>${cat.name}</h3>
          <span>${count} Produk</span>
        </a>
      `;
    }).join("");
  }

  const bestGrid = document.getElementById("bestsellerProductsGrid");
  if (bestGrid) {
    const bestsellers = INAA_PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
    bestGrid.innerHTML = bestsellers.map(createProductCardHTML).join("");
  }

  const newGrid = document.getElementById("newestProductsGrid");
  if (newGrid) {
    const newest = INAA_PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    newGrid.innerHTML = newest.map(createProductCardHTML).join("");
  }

  const promoGrid = document.getElementById("promoProductsGrid");
  if (promoGrid) {
    const promos = INAA_PRODUCTS.filter((p) => p.discountPrice && p.discountPrice < p.price).slice(0, 4);
    promoGrid.innerHTML = promos.map(createProductCardHTML).join("");
  }
}

/* --- 2. CATALOG PAGE --- */
function initCatalogPage() {
  const grid = document.getElementById("catalogProductsGrid");
  const searchInput = document.getElementById("filterSearch");
  const categorySelect = document.getElementById("filterCategory");
  const brandSelect = document.getElementById("filterBrand");
  const priceSelect = document.getElementById("filterPrice");
  const resetBtn = document.getElementById("btnResetFilter");
  const countLabel = document.getElementById("catalogResultCount");

  // Populate Category & Brand options
  INAA_CATEGORIES.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat.id;
    opt.textContent = cat.name;
    categorySelect.appendChild(opt);
  });

  const brands = [...new Set(INAA_PRODUCTS.map((p) => p.brand))].sort();
  brands.forEach((brand) => {
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    brandSelect.appendChild(opt);
  });

  // Read URL parameters (?category=... & ?q=...)
  const params = new URLSearchParams(window.location.search);
  if (params.get("category")) categorySelect.value = params.get("category");
  if (params.get("q")) searchInput.value = params.get("q");

  function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categorySelect.value;
    const brand = brandSelect.value;
    const priceRange = priceSelect.value;

    const filtered = INAA_PRODUCTS.filter((p) => {
      const price = getEffectivePrice(p);
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.benefits.toLowerCase().includes(q);
      const matchCat = !cat || p.category === cat;
      const matchBrand = !brand || p.brand === brand;

      let matchPrice = true;
      if (priceRange === "under-50") matchPrice = price < 50000;
      else if (priceRange === "50-100") matchPrice = price >= 50000 && price <= 100000;
      else if (priceRange === "100-200") matchPrice = price > 100000 && price <= 200000;
      else if (priceRange === "above-200") matchPrice = price > 200000;

      return matchQuery && matchCat && matchBrand && matchPrice;
    });

    if (countLabel) {
      countLabel.textContent = `Menampilkan ${filtered.length} dari ${INAA_PRODUCTS.length} produk`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="card-box" style="grid-column: 1 / -1; text-align: center; padding: 48px 20px;">
          <h3>Produk tidak ditemukan</h3>
          <p style="color: var(--text-muted); margin: 8px 0 18px;">Coba ubah kata kunci pencarian atau atur ulang filter kategori, merek, dan harga.</p>
          <button type="button" class="btn btn-primary btn-sm" onclick="document.getElementById('btnResetFilter').click()">Reset Filter</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(createProductCardHTML).join("");
  }

  searchInput.addEventListener("input", applyFilters);
  categorySelect.addEventListener("change", applyFilters);
  brandSelect.addEventListener("change", applyFilters);
  priceSelect.addEventListener("change", applyFilters);

  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    categorySelect.value = "";
    brandSelect.value = "";
    priceSelect.value = "";
    applyFilters();
  });

  applyFilters();
}

/* --- 3. PRODUCT DETAIL PAGE --- */
function initProductDetailPage() {
  const container = document.getElementById("productDetailContainer");
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = INAA_PRODUCTS.find((p) => p.id === productId) || INAA_PRODUCTS[0];

  document.title = `${product.name} - Inaa Skincare`;

  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const activePrice = getEffectivePrice(product);
  const wishActive = isInWishlist(product.id);

  container.innerHTML = `
    <div class="detail-grid">
      <div class="detail-image-box">
        <img src="${product.image}" alt="${product.brand} ${product.name}">
      </div>

      <div class="detail-info-box">
        <span class="section-tag">${product.category} • ${product.brand}</span>
        <h1>${product.name}</h1>

        <div class="product-price-row" style="margin: 14px 0 20px;">
          <span class="price-current" style="font-size: 1.55rem;">${formatRupiah(activePrice)}</span>
          ${hasDiscount ? `<span class="price-original" style="font-size: 1rem;">${formatRupiah(product.price)}</span>` : ""}
        </div>

        <p style="color: var(--text-main); margin-bottom: 16px;">${product.description}</p>

        <div style="background: #FDECEF; padding: 14px 16px; border-radius: var(--radius-sm); margin-bottom: 18px;">
          <strong style="font-size: 0.88rem; color: var(--pink-dark);">Manfaat Utama:</strong>
          <p style="font-size: 0.9rem; margin-top: 4px;">${product.benefits}</p>
        </div>

        <div class="detail-specs">
          <div>
            <span style="color: var(--text-muted); font-size: 0.8rem;">Merek</span><br>
            <strong>${product.brand}</strong>
          </div>
          <div>
            <span style="color: var(--text-muted); font-size: 0.8rem;">Varian / Ukuran</span><br>
            <strong>${product.variant}</strong>
          </div>
        </div>

        <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 22px; flex-wrap: wrap;">
          <label for="detailQtyInput" style="font-weight: 600; font-size: 0.9rem;">Jumlah Pembelian:</label>
          <div class="qty-control">
            <button type="button" onclick="adjustDetailQty(-1)" aria-label="Kurangi jumlah">-</button>
            <input type="number" id="detailQtyInput" value="1" min="1" max="99">
            <button type="button" onclick="adjustDetailQty(1)" aria-label="Tambah jumlah">+</button>
          </div>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 12px;">
          <button type="button" class="btn btn-primary" onclick="handleDetailAddCart('${product.id}')">
            Tambah ke Keranjang
          </button>
          <button type="button" class="btn btn-brown" onclick="handleDetailBuyNow('${product.id}')">
            Beli Sekarang
          </button>
          <button
            type="button"
            class="btn btn-secondary"
            data-wishlist-btn="${product.id}"
            onclick="toggleWishlist('${product.id}')"
          >
            ${wishActive ? "&#9829; Tersimpan di Wishlist" : "&#9825; Wishlist"}
          </button>
        </div>
      </div>
    </div>
  `;

  const relatedGrid = document.getElementById("relatedProductsGrid");
  if (relatedGrid) {
    const related = INAA_PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
    const list = related.length > 0 ? related : INAA_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = list.map(createProductCardHTML).join("");
  }
}

function adjustDetailQty(delta) {
  const input = document.getElementById("detailQtyInput");
  if (!input) return;
  const next = Math.max(1, (parseInt(input.value, 10) || 1) + delta);
  input.value = next;
}

function handleDetailAddCart(productId) {
  const qty = parseInt(document.getElementById("detailQtyInput")?.value, 10) || 1;
  addToCart(productId, qty);
}

function handleDetailBuyNow(productId) {
  const qty = parseInt(document.getElementById("detailQtyInput")?.value, 10) || 1;
  addToCart(productId, qty);
  window.location.href = "checkout.html";
}

/* --- 4. CART PAGE --- */
function initCartPage() {
  renderCartPage();
}

function renderCartPage() {
  const container = document.getElementById("cartPageContainer");
  if (!container) return;

  const { items, subtotal, totalQty } = getCartDetails();

  if (items.length === 0) {
    container.innerHTML = `
      <div class="card-box" style="text-align: center; padding: 56px 20px;">
        <h2>Keranjang Belanja Anda Masih Kosong</h2>
        <p style="color: var(--text-muted); margin: 10px 0 22px;">Yuk temukan produk skincare favoritmu dan mulai merawat kulit hari ini.</p>
        <a href="products.html" class="btn btn-primary">Mulai Belanja</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="two-col-layout">
      <div class="card-box">
        <h2 style="font-size: 1.5rem; margin-bottom: 16px;">Daftar Produk (${totalQty} item)</h2>
        ${items
          .map(
            (entry) => `
          <div class="cart-item">
            <img src="${entry.product.image}" alt="${entry.product.name}">
            <div>
              <span style="font-size: 0.78rem; color: var(--brown-light); font-weight: 600;">${entry.product.brand} • ${entry.product.variant}</span>
              <h3 style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1rem; margin: 2px 0 6px;">
                <a href="product-detail.html?id=${encodeURIComponent(entry.product.id)}">${entry.product.name}</a>
              </h3>
              <div style="font-weight: 700; color: var(--pink-dark); margin-bottom: 10px;">
                ${formatRupiah(entry.unitPrice)}
              </div>
              <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
                <div class="qty-control">
                  <button type="button" onclick="changeCartItemQty('${entry.product.id}', ${entry.qty - 1})">-</button>
                  <input type="number" value="${entry.qty}" min="1" onchange="changeCartItemQty('${entry.product.id}', this.value)">
                  <button type="button" onclick="changeCartItemQty('${entry.product.id}', ${entry.qty + 1})">+</button>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="deleteCartItem('${entry.product.id}')">Hapus</button>
              </div>
            </div>
            <div style="font-weight: 700; font-size: 1rem; text-align: right;">
              ${formatRupiah(entry.lineTotal)}
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="card-box">
        <h2 style="font-size: 1.5rem; margin-bottom: 18px;">Ringkasan Belanja</h2>
        <div class="summary-row">
          <span>Total Jumlah Produk</span>
          <strong>${totalQty} item</strong>
        </div>
        <div class="summary-row">
          <span>Subtotal Produk</span>
          <strong>${formatRupiah(subtotal)}</strong>
        </div>
        <div class="summary-row">
          <span>Ongkos Kirim</span>
          <span style="color: var(--text-muted);">Dihitung saat konfirmasi WA</span>
        </div>
        <div class="summary-total">
          <span>Total Belanja</span>
          <span>${formatRupiah(subtotal)}</span>
        </div>
        <div style="margin-top: 22px; display: flex; flex-direction: column; gap: 10px;">
          <a href="checkout.html" class="btn btn-primary">Lanjut ke Checkout</a>
          <a href="products.html" class="btn btn-secondary">Tambah Produk Lain</a>
        </div>
      </div>
    </div>
  `;
}

function changeCartItemQty(productId, qty) {
  updateCartQty(productId, qty);
  renderCartPage();
}

function deleteCartItem(productId) {
  removeFromCart(productId);
  renderCartPage();
}

/* --- 5. WISHLIST PAGE --- */
function initWishlistPage() {
  renderWishlistPage();
}

function renderWishlistPage() {
  const grid = document.getElementById("wishlistGrid");
  if (!grid) return;

  const ids = getWishlist();
  const products = INAA_PRODUCTS.filter((p) => ids.includes(p.id));

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="card-box" style="grid-column: 1 / -1; text-align: center; padding: 56px 20px;">
        <h2>Wishlist Anda Masih Kosong</h2>
        <p style="color: var(--text-muted); margin: 10px 0 22px;">Simpan produk skincare incaranmu dengan menekan ikon hati pada kartu produk.</p>
        <a href="products.html" class="btn btn-primary">Jelajahi Katalog</a>
      </div>
    `;
    return;
  }

  grid.innerHTML = products
    .map(
      (p) => `
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${createProductCardHTML(p)}
        <button type="button" class="btn btn-secondary btn-sm" onclick="removeWishlistAndRefresh('${p.id}')">
          Hapus dari Wishlist
        </button>
      </div>
    `
    )
    .join("");
}

function removeWishlistAndRefresh(productId) {
  toggleWishlist(productId);
  renderWishlistPage();
}

/* --- 6. DEMO LOGIN & REGISTER VALIDATION (NO PLAINTEXT PASSWORD STORAGE) --- */
function initLoginForm() {
  const form = document.getElementById("loginForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errorEl = document.getElementById("loginError");
    const successEl = document.getElementById("loginSuccess");

    errorEl.classList.remove("visible");
    if (!email.includes("@") || password.length < 6) {
      errorEl.textContent = "Masukkan email yang valid dan password minimal 6 karakter.";
      errorEl.classList.add("visible");
      return;
    }

    // Demo frontend only: tidak menyimpan password asli
    sessionStorage.setItem("inaa_demo_user", JSON.stringify({ email, loggedInAt: new Date().toISOString() }));
    successEl.style.display = "block";
    successEl.textContent = `Berhasil masuk sebagai ${email} (Mode Demo Frontend). Mengalihkan ke beranda...`;
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1300);
  });
}

function initRegisterForm() {
  const form = document.getElementById("registerForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirmPassword").value;
    const errorEl = document.getElementById("registerError");
    const successEl = document.getElementById("registerSuccess");

    errorEl.classList.remove("visible");

    if (username.length < 3) {
      errorEl.textContent = "Nama pengguna minimal 3 karakter.";
      errorEl.classList.add("visible");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      errorEl.textContent = "Format alamat email tidak valid.";
      errorEl.classList.add("visible");
      return;
    }
    if (password.length < 6) {
      errorEl.textContent = "Password minimal terdiri dari 6 karakter.";
      errorEl.classList.add("visible");
      return;
    }
    if (password !== confirm) {
      errorEl.textContent = "Konfirmasi password tidak cocok dengan password.";
      errorEl.classList.add("visible");
      return;
    }

    // Demo frontend only: hanya menyimpan profil non-sensitif (tanpa password)
    sessionStorage.setItem("inaa_demo_user", JSON.stringify({ username, email }));
    successEl.style.display = "block";
    successEl.textContent = `Registrasi demo berhasil untuk ${username}! Password tidak disimpan demi keamanan. Mengalihkan ke halaman login...`;
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  });
}
