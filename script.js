/* =========================================================
   KAE KOPI — ZERO-DATABASE MENU & WHATSAPP ORDER ENGINE
   Edit MENU_DATA below to update items, prices, or categories.
   ========================================================= */

const WHATSAPP_NUMBER = '6281234567890';
const STORAGE_KEY = 'kae_kopi_order_v1';

const MENU_DATA = [
  // A. COFFEE (ICE | HOT)
  { id: 'cof-1', category: 'Coffee', name: 'Americano', ice: 13, hot: null },
  {
    id: 'cof-2',
    category: 'Coffee',
    name: 'Kopi Kae',
    ice: 20,
    hot: 23,
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80'
  },
  { id: 'cof-3', category: 'Coffee', name: 'Cappucino', ice: 17, hot: 20 },
  { id: 'cof-4', category: 'Coffee', name: 'Magic Latte', ice: 25, hot: 25 },
  { id: 'cof-5', category: 'Coffee', name: 'Mochacino', ice: 23, hot: 26 },
  { id: 'cof-6', category: 'Coffee', name: 'Monkey Banana', ice: 21, hot: 24 },
  { id: 'cof-7', category: 'Coffee', name: 'Avocado Coffee Latte', ice: 23, hot: 26 },
  { id: 'cof-8', category: 'Coffee', name: 'Caramel Coffee Latte', ice: 20, hot: 23 },
  { id: 'cof-9', category: 'Coffee', name: 'Rhum Coffee Latte', ice: 20, hot: 23 },
  { id: 'cof-10', category: 'Coffee', name: 'Hazelnut Coffee Latte', ice: 20, hot: 23 },
  { id: 'cof-11', category: 'Coffee', name: 'Coconut Creamy Coffee', ice: 23, hot: 26 },
  { id: 'cof-12', category: 'Coffee', name: 'Gelato', ice: 23, hot: null },
  { id: 'cof-13', category: 'Coffee', name: 'Afogato', ice: 15, hot: null },

  // B. MANUAL BREW
  { id: 'mb-1', category: 'Manual Brew', name: 'V-60', isManualBrew: true },
  { id: 'mb-2', category: 'Manual Brew', name: 'Syphon', isManualBrew: true },
  { id: 'mb-3', category: 'Manual Brew', name: 'Vietnam Drip', isManualBrew: true },

  // C. BASIC TEA (ICE | HOT)
  { id: 'tea-1', category: 'Basic Tea', name: 'Lychee Tea', ice: 17, hot: 17 },
  { id: 'tea-2', category: 'Basic Tea', name: 'Peach Mango', ice: 18, hot: 18 },
  { id: 'tea-3', category: 'Basic Tea', name: 'Strawberry Tea', ice: 16, hot: 16 },
  { id: 'tea-4', category: 'Basic Tea', name: 'Thai Tea', ice: 16, hot: 16 },

  // D. NON COFFEE (ICE | HOT)
  { id: 'nc-1', category: 'Non Coffee', name: 'Rhum Regal', ice: 20, hot: null },
  { id: 'nc-2', category: 'Non Coffee', name: 'Dark Coklat', ice: 18, hot: 21 },
  { id: 'nc-3', category: 'Non Coffee', name: 'Red Velvet', ice: 18, hot: 21 },
  { id: 'nc-4', category: 'Non Coffee', name: 'Cotton Candy', ice: 18, hot: 21 },
  { id: 'nc-5', category: 'Non Coffee', name: 'Matcha Latte', ice: 22, hot: 25 },
  { id: 'nc-6', category: 'Non Coffee', name: 'Choco Hazelnut', ice: 20, hot: 23 },
  { id: 'nc-7', category: 'Non Coffee', name: 'Raichi Yakuruto', ice: 20, hot: null },
  { id: 'nc-8', category: 'Non Coffee', name: 'Pineapple Rush', ice: 20, hot: null },

  // E. SIGNATURE (ICE | HOT)
  {
    id: 'sig-1',
    category: 'Signature',
    name: 'Siberian Blue Curaçao',
    ice: 20,
    hot: null,
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sig-2',
    category: 'Signature',
    name: 'Baileys Coffee',
    ice: 23,
    hot: 26,
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sig-3',
    category: 'Signature',
    name: 'Espresso Tonic',
    ice: 20,
    hot: null,
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80'
  },
  { id: 'sig-4', category: 'Signature', name: 'Berrycano', ice: 20, hot: null },
  { id: 'sig-5', category: 'Signature', name: 'Mango Sticky Rice', ice: 20, hot: null },
  { id: 'sig-6', category: 'Signature', name: 'Strawmint', ice: 20, hot: null },
  {
    id: 'sig-7',
    category: 'Signature',
    name: 'Lychee Rose Mojito',
    ice: 20,
    hot: null,
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80'
  },

  // F. FINGER FOOD
  { id: 'ff-1', category: 'Finger Food', name: 'French Fries', price: 15 },
  { id: 'ff-2', category: 'Finger Food', name: 'Onion Ring', price: 16 },
  { id: 'ff-3', category: 'Finger Food', name: 'Fried Chicken Finger', price: 20 },
  { id: 'ff-4', category: 'Finger Food', name: 'Plater', price: 25 },
  { id: 'ff-5', category: 'Finger Food', name: 'Jagung Smoky Bbq', price: 15 },
  { id: 'ff-6', category: 'Finger Food', name: 'Chicken Skin', price: 18 },

  // G. MAIN COURSE
  {
    id: 'mc-1',
    category: 'Main Course',
    name: 'Chicken Steak',
    price: 25,
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=600&q=80'
  },
  { id: 'mc-2', category: 'Main Course', name: 'Spaghetti Olio', price: 28 },
  { id: 'mc-3', category: 'Main Course', name: 'Carbonara', price: 33 },
  { id: 'mc-4', category: 'Main Course', name: 'Wonton', price: 20 },
  { id: 'mc-5', category: 'Main Course', name: 'Dori Sambal Dabu - Dabu', price: 25 },
  { id: 'mc-6', category: 'Main Course', name: 'Fish and Chips', price: 27 },

  // H. DESSERT
  { id: 'des-1', category: 'Dessert', name: 'Classic French Toast', price: 18 },
  { id: 'des-2', category: 'Dessert', name: 'Coco Cheese Roll', price: 20 },

  // I. RICE BOWL
  { id: 'rb-1', category: 'Rice Bowl', name: 'Salted Egg', price: 25 },
  { id: 'rb-2', category: 'Rice Bowl', name: 'Katsu', price: 30 },
  { id: 'rb-3', category: 'Rice Bowl', name: 'Chicken Teriyaki', price: 25 },
  { id: 'rb-4', category: 'Rice Bowl', name: 'Chicken Black paper', price: 25 },
  { id: 'rb-5', category: 'Rice Bowl', name: 'Chicken Karage', price: 27 },
  { id: 'rb-6', category: 'Rice Bowl', name: 'Beff Bulgogi', price: 32 },

  // J. PASTRY
  { id: 'pas-1', category: 'Pastry', name: 'Croissant', price: 15 },
  { id: 'pas-2', category: 'Pastry', name: 'Croissant Almond', price: 23 },
  { id: 'pas-3', category: 'Pastry', name: 'Croissant Glaze', price: 25 },
  { id: 'pas-4', category: 'Pastry', name: 'Croffle', price: 23 }
];

const CATEGORIES = [
  'Semua',
  'Coffee',
  'Manual Brew',
  'Basic Tea',
  'Non Coffee',
  'Signature',
  'Finger Food',
  'Main Course',
  'Dessert',
  'Rice Bowl',
  'Pastry'
];

const DUAL_TEMP_CATEGORIES = new Set(['Coffee', 'Basic Tea', 'Non Coffee', 'Signature']);

// Urutan awal menampilkan Kopi Kae, Siberian Blue Curaçao, dan Chicken Steak
const SIGNATURE_ORDER = ['cof-2', 'sig-1', 'mc-1', 'sig-2', 'sig-3', 'sig-7'];

const state = {
  activeCategory: 'Semua',
  searchQuery: '',
  sigOffset: 0,
  cart: loadCart()
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Abaikan jika storage diblokir browser
  }
}

/* =========================================================
   NAVBAR & MOBILE MENU
   ========================================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  const handleScroll = () => {
    if (window.scrollY > 32) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  mobileBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================================
   SIGNATURE FAVORITES CAROUSEL
   ========================================================= */
function renderSignatureCarousel() {
  const container = document.getElementById('signatureCards');
  const items = SIGNATURE_ORDER
    .map((id) => MENU_DATA.find((item) => item.id === id))
    .filter(Boolean);

  const visibleItems = [];
  for (let i = 0; i < 3; i++) {
    const idx = (state.sigOffset + i) % items.length;
    visibleItems.push(items[idx]);
  }

  container.innerHTML = visibleItems
    .map((item) => {
      const priceLabel =
        item.price !== undefined
          ? `${item.price}K`
          : `ICE ${item.ice}K${item.hot ? ` • HOT ${item.hot}K` : ''}`;
      const defaultVariant = item.price !== undefined ? 'Regular' : 'ICE';
      const defaultPrice = item.price !== undefined ? item.price : item.ice;

      return `
        <article class="sig-card">
          <div class="sig-card-img-wrap">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </div>
          <h3 class="sig-card-title">${item.name}</h3>
          <p class="sig-card-meta">${priceLabel}</p>
          <button
            type="button"
            class="sig-card-add"
            data-add-id="${item.id}"
            data-variant="${defaultVariant}"
            data-price="${defaultPrice}"
          >
            + Tambah Order
          </button>
        </article>
      `;
    })
    .join('');
}

function initSignatureControls() {
  const prevBtn = document.getElementById('sigPrevBtn');
  const nextBtn = document.getElementById('sigNextBtn');
  const total = SIGNATURE_ORDER.length;

  prevBtn.addEventListener('click', () => {
    state.sigOffset = (state.sigOffset - 1 + total) % total;
    renderSignatureCarousel();
  });

  nextBtn.addEventListener('click', () => {
    state.sigOffset = (state.sigOffset + 1) % total;
    renderSignatureCarousel();
  });
}

/* =========================================================
   INTERACTIVE FULL MENU RENDERING
   ========================================================= */
function renderCategoryTabs() {
  const tabsEl = document.getElementById('categoryTabs');
  tabsEl.innerHTML = CATEGORIES.map((cat) => {
    const isActive = state.activeCategory === cat;
    return `
      <button
        type="button"
        class="cat-tab ${isActive ? 'active' : ''}"
        role="tab"
        aria-selected="${isActive}"
        data-category="${cat}"
      >
        ${cat}
      </button>
    `;
  }).join('');
}

function getManualBrewIconSvg() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 4h14l-5 8v5l-4 3v-8L5 4z" />
      <path d="M4 20h16" />
    </svg>
  `;
}

function renderMenuRow(item) {
  // 1. Kategori Minuman ICE / HOT
  if (DUAL_TEMP_CATEGORIES.has(item.category)) {
    const iceCell =
      item.ice !== null
        ? `<button type="button" class="price-pill" data-add-id="${item.id}" data-variant="ICE" data-price="${item.ice}" title="Tambah ${item.name} (ICE)">${item.ice}K</button>`
        : `<span class="price-na">-</span>`;

    const hotCell =
      item.hot !== null
        ? `<button type="button" class="price-pill" data-add-id="${item.id}" data-variant="HOT" data-price="${item.hot}" title="Tambah ${item.name} (HOT)">${item.hot}K</button>`
        : `<span class="price-na">-</span>`;

    return `
      <div class="menu-row">
        <div class="menu-item-info">
          <span class="menu-item-name">${item.name}</span>
        </div>
        <span class="menu-dotted-leader" aria-hidden="true"></span>
        <div class="menu-price-group">
          ${iceCell}
          ${hotCell}
        </div>
      </div>
    `;
  }

  // 2. Manual Brew
  if (item.isManualBrew) {
    return `
      <div class="menu-row">
        <div class="menu-item-info">
          <span class="menu-item-name">${item.name}</span>
        </div>
        <span class="menu-dotted-leader" aria-hidden="true"></span>
        <button
          type="button"
          class="manual-brew-badge"
          data-add-id="${item.id}"
          data-variant="Ask Barista"
          data-price="0"
          title="Pesan ${item.name} (Tanya Barista untuk pilihan beans)"
        >
          ${getManualBrewIconSvg()}
          <span>Manual Brew / Ask Barista</span>
        </button>
      </div>
    `;
  }

  // 3. Makanan / Pastry / Rice Bowl / Dessert
  return `
    <div class="menu-row">
      <div class="menu-item-info">
        <span class="menu-item-name">${item.name}</span>
      </div>
      <span class="menu-dotted-leader" aria-hidden="true"></span>
      <button
        type="button"
        class="price-pill"
        data-add-id="${item.id}"
        data-variant="Regular"
        data-price="${item.price}"
        title="Tambah ${item.name}"
      >
        ${item.price}K
      </button>
    </div>
  `;
}

function renderMenuCatalog() {
  const catalogEl = document.getElementById('menuCatalog');
  const emptyEl = document.getElementById('menuEmptyState');
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = MENU_DATA.filter((item) => {
    const matchCat =
      state.activeCategory === 'Semua' || item.category === state.activeCategory;
    const matchSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    catalogEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;

  const categoriesToRender = CATEGORIES.slice(1).filter((cat) =>
    filtered.some((item) => item.category === cat)
  );

  catalogEl.innerHTML = categoriesToRender
    .map((cat) => {
      const catItems = filtered.filter((item) => item.category === cat);
      const isDualTemp = DUAL_TEMP_CATEGORIES.has(cat);

      return `
        <section class="menu-group-card" aria-label="Kategori ${cat}">
          <div class="menu-group-header">
            <h3 class="menu-group-title">${cat}</h3>
            ${
              isDualTemp
                ? `<div class="menu-temp-legend"><span>ICE</span><span>HOT</span></div>`
                : ''
            }
          </div>
          <div class="menu-items-list">
            ${catItems.map(renderMenuRow).join('')}
          </div>
        </section>
      `;
    })
    .join('');
}

function initMenuFilters() {
  const tabsEl = document.getElementById('categoryTabs');
  const searchInput = document.getElementById('menuSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    state.activeCategory = btn.dataset.category;
    renderCategoryTabs();
    renderMenuCatalog();
  });

  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.hidden = !state.searchQuery;
    renderMenuCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    searchInput.value = '';
    clearSearchBtn.hidden = true;
    renderMenuCatalog();
  });

  resetFilterBtn.addEventListener('click', () => {
    state.activeCategory = 'Semua';
    state.searchQuery = '';
    searchInput.value = '';
    clearSearchBtn.hidden = true;
    renderCategoryTabs();
    renderMenuCatalog();
  });
}

/* =========================================================
   CART & WHATSAPP ORDER / RESERVATION DRAWER
   ========================================================= */
let toastTimer = null;

function showToast(message) {
  const toastEl = document.getElementById('toast');
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2400);
}

function addToCart(itemId, variant, price) {
  const item = MENU_DATA.find((entry) => entry.id === itemId);
  if (!item) return;

  const key = `${itemId}__${variant}`;
  const existing = state.cart.find((c) => c.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: item.id,
      name: item.name,
      variant,
      price: Number(price),
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  const variantText = variant === 'Regular' ? '' : ` (${variant})`;
  showToast(`${item.name}${variantText} ditambahkan ke pesanan`);
}

function changeCartQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;

  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }

  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalK = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const hasManualBrew = state.cart.some((item) => item.price === 0);

  // Navbar badge
  const navBadge = document.getElementById('navCartCount');
  navBadge.textContent = totalQty;
  navBadge.hidden = totalQty === 0;

  // Floating pill
  const floatingPill = document.getElementById('floatingCartBtn');
  const floatingSummary = document.getElementById('floatingCartSummary');
  floatingPill.hidden = totalQty === 0;
  floatingSummary.textContent = `${totalQty} Item • ${totalK}K${hasManualBrew ? ' + Manual Brew' : ''}`;

  // Drawer tab count & list
  document.getElementById('drawerTabCount').textContent = totalQty;
  const cartListEl = document.getElementById('cartList');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartTotalRow = document.getElementById('cartTotalRow');
  const clearCartBtn = document.getElementById('clearCartBtn');

  if (state.cart.length === 0) {
    cartListEl.innerHTML = '';
    cartEmptyEl.hidden = false;
    cartTotalRow.hidden = true;
    clearCartBtn.hidden = true;
  } else {
    cartEmptyEl.hidden = true;
    cartTotalRow.hidden = false;
    clearCartBtn.hidden = false;

    document.getElementById('cartTotalPrice').textContent =
      `${totalK}K${hasManualBrew ? ' (+ Ask Barista)' : ''}`;

    cartListEl.innerHTML = state.cart
      .map((item) => {
        const subText =
          item.price === 0
            ? `${item.variant}`
            : `${item.variant} • ${item.price}K / porsi`;

        return `
          <div class="cart-item">
            <div>
              <div class="cart-item-title">${item.name}</div>
              <div class="cart-item-sub">${subText}</div>
            </div>
            <div class="cart-qty-controls">
              <button type="button" class="qty-btn" data-qty-key="${item.key}" data-delta="-1" aria-label="Kurangi jumlah">−</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-key="${item.key}" data-delta="1" aria-label="Tambah jumlah">+</button>
            </div>
          </div>
        `;
      })
      .join('');
  }
}

function initDrawerAndOrders() {
  const drawer = document.getElementById('orderDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const openDrawerBtn = document.getElementById('openDrawerBtn');
  const floatingCartBtn = document.getElementById('floatingCartBtn');
  const bannerReserveBtn = document.getElementById('bannerReserveBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerTabs = document.querySelectorAll('.drawer-tab');
  const panelOrder = document.getElementById('panelOrder');
  const panelReservation = document.getElementById('panelReservation');

  // Set default tanggal reservasi ke hari ini
  const resDateInput = document.getElementById('resDate');
  if (resDateInput) {
    resDateInput.value = new Date().toISOString().split('T')[0];
  }

  function switchDrawerTab(tabName) {
    drawerTabs.forEach((tab) => {
      const active = tab.dataset.drawerTab === tabName;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    panelOrder.hidden = tabName !== 'order';
    panelReservation.hidden = tabName !== 'reservation';
  }

  function openDrawer(defaultTab = 'order') {
    switchDrawerTab(defaultTab);
    backdrop.hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    backdrop.hidden = true;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openDrawerBtn.addEventListener('click', () => {
    openDrawer(state.cart.length > 0 ? 'order' : 'reservation');
  });

  floatingCartBtn.addEventListener('click', () => openDrawer('order'));
  bannerReserveBtn.addEventListener('click', () => openDrawer('reservation'));
  closeDrawerBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  drawerTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchDrawerTab(tab.dataset.drawerTab));
  });

  // Delegasi tombol "+ Tambah" dari Signature & Full Menu
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addToCart(addBtn.dataset.addId, addBtn.dataset.variant, addBtn.dataset.price);
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-key]');
    if (qtyBtn) {
      changeCartQty(qtyBtn.dataset.qtyKey, Number(qtyBtn.dataset.delta));
    }
  });

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    state.cart = [];
    saveCart();
    updateCartUI();
    showToast('Ringkasan pesanan dikosongkan');
  });

  // Submit Order ke WhatsApp
  document.getElementById('orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const customerName = document.getElementById('orderCustomerName').value.trim();
    const orderType = document.getElementById('orderType').value;
    const notes = document.getElementById('orderNotes').value.trim();

    if (state.cart.length === 0) {
      showToast('Pilih minimal 1 menu terlebih dahulu');
      return;
    }

    const totalK = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const lines = state.cart.map((item, index) => {
      const variantLabel = item.variant === 'Regular' ? '' : ` (${item.variant})`;
      const priceLabel = item.price === 0 ? 'Ask Barista' : `${item.price * item.qty}K`;
      return `${index + 1}. ${item.name}${variantLabel} x${item.qty} — ${priceLabel}`;
    });

    const message = [
      `Halo *Kae Kopi*, saya ingin melakukan pemesanan:`,
      ``,
      `*Nama:* ${customerName}`,
      `*Tipe:* ${orderType}`,
      ``,
      `*Daftar Pesanan:*`,
      ...lines,
      ``,
      `*Estimasi Total:* ${totalK}K`,
      notes ? `*Catatan:* ${notes}` : null,
      ``,
      `Terima kasih!`
    ]
      .filter((line) => line !== null)
      .join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });

  // Submit Reservasi Meja ke WhatsApp
  document.getElementById('reservationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('resName').value.trim();
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    const area = document.getElementById('resArea').value;
    const notes = document.getElementById('resNotes').value.trim();

    const message = [
      `Halo *Kae Kopi*, saya ingin melakukan *Reservasi Meja*:`,
      ``,
      `*Nama:* ${name}`,
      `*Tanggal:* ${date}`,
      `*Jam:* ${time} WIB`,
      `*Jumlah Tamu:* ${guests} Orang`,
      `*Area:* ${area}`,
      notes ? `*Catatan:* ${notes}` : null,
      ``,
      `Mohon konfirmasi ketersediaan mejanya. Terima kasih!`
    ]
      .filter((line) => line !== null)
      .join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

/* =========================================================
   INIT APPLICATION
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  initNavbar();
  renderSignatureCarousel();
  initSignatureControls();
  renderCategoryTabs();
  renderMenuCatalog();
  initMenuFilters();
  updateCartUI();
  initDrawerAndOrders();
});