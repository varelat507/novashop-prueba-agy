// Iconos SVG alusivos por producto
function getProductIcon(id) {
  const icons = {
    1: `<path d="M125 145v-18a75 75 0 0 1 150 0v18" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><rect x="110" y="135" width="28" height="52" rx="12" fill="#ef4444" stroke="#fff" stroke-width="4"/><rect x="262" y="135" width="28" height="52" rx="12" fill="#ef4444" stroke="#fff" stroke-width="4"/>`,
    2: `<rect x="95" y="100" width="210" height="90" rx="12" fill="rgba(255,255,255,0.12)" stroke="#fff" stroke-width="4"/><rect x="112" y="116" width="22" height="16" rx="3" fill="#fff"/><rect x="142" y="116" width="22" height="16" rx="3" fill="#fff"/><rect x="172" y="116" width="22" height="16" rx="3" fill="#fff"/><rect x="202" y="116" width="22" height="16" rx="3" fill="#fff"/><rect x="232" y="116" width="22" height="16" rx="3" fill="#fff"/><rect x="262" y="116" width="26" height="16" rx="3" fill="#ef4444"/><rect x="112" y="142" width="32" height="16" rx="3" fill="#fff"/><rect x="152" y="142" width="96" height="16" rx="3" fill="#ef4444"/><rect x="256" y="142" width="32" height="16" rx="3" fill="#fff"/>`,
    3: `<rect x="160" y="78" width="80" height="128" rx="40" fill="rgba(255,255,255,0.14)" stroke="#fff" stroke-width="4"/><line x1="200" y1="78" x2="200" y2="128" stroke="#fff" stroke-width="3"/><rect x="194" y="96" width="12" height="24" rx="6" fill="#ef4444"/>`,
    4: `<rect x="90" y="75" width="220" height="115" rx="10" fill="rgba(255,255,255,0.12)" stroke="#fff" stroke-width="4"/><rect x="102" y="87" width="196" height="91" rx="4" fill="rgba(239,68,68,0.28)"/><path d="M185 190h30l8 22h-46z" fill="#fff"/><rect x="155" y="210" width="90" height="6" rx="3" fill="#ef4444"/>`,
    5: `<path d="M145 100a55 55 0 0 1 110 0v95a14 14 0 0 1-14 14h-82a14 14 0 0 1-14-14z" fill="rgba(255,255,255,0.14)" stroke="#fff" stroke-width="4"/><path d="M175 72a25 25 0 0 1 50 0" fill="none" stroke="#fff" stroke-width="5"/><rect x="162" y="135" width="76" height="48" rx="8" fill="#ef4444" stroke="#fff" stroke-width="3"/>`,
    6: `<path d="M165 80h70l18 42h-106z" fill="#ef4444" stroke="#fff" stroke-width="4"/><line x1="200" y1="122" x2="200" y2="195" stroke="#fff" stroke-width="6"/><rect x="160" y="195" width="80" height="10" rx="5" fill="#fff"/><circle cx="200" cy="145" r="10" fill="rgba(255,255,255,0.4)"/>`,
    7: `<rect x="120" y="115" width="160" height="58" rx="10" fill="rgba(255,255,255,0.14)" stroke="#fff" stroke-width="4"/><rect x="140" y="134" width="22" height="18" rx="3" fill="#ef4444"/><rect x="174" y="134" width="22" height="18" rx="3" fill="#fff"/><rect x="208" y="134" width="22" height="18" rx="3" fill="#fff"/><rect x="242" y="134" width="18" height="18" rx="3" fill="#ef4444"/>`,
    8: `<rect x="175" y="65" width="50" height="26" rx="6" fill="#ef4444"/><rect x="175" y="195" width="50" height="26" rx="6" fill="#ef4444"/><rect x="155" y="88" width="90" height="110" rx="22" fill="rgba(255,255,255,0.16)" stroke="#fff" stroke-width="4"/><circle cx="200" cy="143" r="24" fill="none" stroke="#ef4444" stroke-width="5"/><path d="M200 128v16l10 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    9: `<rect x="148" y="78" width="104" height="136" rx="20" fill="rgba(255,255,255,0.14)" stroke="#fff" stroke-width="4"/><circle cx="200" cy="122" r="22" fill="#ef4444" stroke="#fff" stroke-width="3"/><circle cx="200" cy="176" r="28" fill="none" stroke="#fff" stroke-width="4"/><circle cx="200" cy="176" r="10" fill="#ef4444"/>`,
    10: `<path d="M120 185l65-85h30l65 85" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><line x1="110" y1="185" x2="290" y2="185" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/><rect x="145" y="110" width="110" height="8" rx="4" fill="#ef4444"/>`
  };
  return icons[id] || `<circle cx="200" cy="140" r="46" fill="rgba(239,68,68,0.35)" stroke="#fff" stroke-width="4"/><path d="M180 140l14 14 28-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// Genera una imagen SVG en data URL para que cada producto siempre cargue sin depender de red externa
function createProductImage(id, label, bgStart, bgEnd) {
  const icon = getProductIcon(id);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}" />
          <stop offset="100%" stop-color="${bgEnd}" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)" />
      <circle cx="200" cy="140" r="88" fill="rgba(239,68,68,0.08)" />
      ${icon}
      <text x="200" y="256" text-anchor="middle" fill="#f4f4f5" font-family="system-ui, sans-serif" font-size="19" font-weight="700" letter-spacing="0.5">${label}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Catálogo simulado de 24 productos
const CATALOG = [
  { id: 1, name: "Auriculares Pulse Pro", price: 129.99, desc: "Cancelación activa de ruido y hasta 35 horas de batería continua.", colors: ["#1d4ed8", "#3b82f6"] },
  { id: 2, name: "Teclado Mecánico K8", price: 89.50, desc: "Switches táctiles silenciosos con retroiluminación blanca.", colors: ["#0f172a", "#334155"] },
  { id: 3, name: "Mouse Ergonómico Air", price: 54.00, desc: "Sensor óptico de alta precisión y conectividad inalámbrica dual.", colors: ["#047857", "#10b981"] },
  { id: 4, name: "Monitor UltraWide 29\"", price: 319.00, desc: "Panel IPS con colores calibrados y tasa de refresco de 100Hz.", colors: ["#4338ca", "#6366f1"] },
  { id: 5, name: "Mochila Urbana Tech", price: 64.90, desc: "Compartimento acolchado para laptop de hasta 16 pulgadas.", colors: ["#b45309", "#f59e0b"] },
  { id: 6, name: "Lámpara de Escritorio LED", price: 42.00, desc: "Regulación de temperatura de color y puerto de carga USB-C.", colors: ["#be123c", "#f43f5e"] },
  { id: 7, name: "Hub USB-C 8 en 1", price: 49.99, desc: "Salida HDMI 4K, lector SD, Ethernet y carga rápida de 100W.", colors: ["#0369a1", "#0ea5e9"] },
  { id: 8, name: "Reloj Inteligente Fit", price: 149.00, desc: "Seguimiento deportivo, ritmo cardíaco y pantalla AMOLED.", colors: ["#6d28d9", "#8b5cf6"] },
  { id: 9, name: "Altavoz Bluetooth Mini", price: 39.95, desc: "Sonido envolvente de 360° resistente a salpicaduras IPX6.", colors: ["#0f766e", "#14b8a6"] },
  { id: 10, name: "Soporte Aluminio Laptop", price: 34.50, desc: "Altura ajustable y diseño ventilado para mejorar la postura.", colors: ["#374151", "#6b7280"] },
  { id: 11, name: "Cámara Web Full HD", price: 74.00, desc: "Enfoque automático y micrófono estéreo con reducción de ruido.", colors: ["#1e40af", "#60a5fa"] },
  { id: 12, name: "SSD Portátil 1TB", price: 109.00, desc: "Transferencia ultrarrápida USB 3.2 en carcasa metálica compacta.", colors: ["#9f1239", "#fb7185"] },
  { id: 13, name: "Cargador GaN 65W", price: 38.00, desc: "Tres puertos de carga rápida en un formato de bolsillo.", colors: ["#065f46", "#34d399"] },
  { id: 14, name: "Alfombrilla XL Desk", price: 24.99, desc: "Superficie microtexturizada antideslizante y bordes cosidos.", colors: ["#312e81", "#4f46e5"] },
  { id: 15, name: "Micrófono Condensador USB", price: 95.00, desc: "Ideal para podcasts, videollamadas y grabación de voz.", colors: ["#7c2d12", "#ea580c"] },
  { id: 16, name: "Tableta Gráfica Studio", price: 115.00, desc: "8192 niveles de presión sin necesidad de batería en el lápiz.", colors: ["#581c87", "#a855f7"] },
  { id: 17, name: "Router Wi-Fi 6 Dual", price: 134.00, desc: "Cobertura estable de alta velocidad para múltiples dispositivos.", colors: ["#155e75", "#06b6d4"] },
  { id: 18, name: "Batería Externa 20000mAh", price: 46.50, desc: "Carga rápida bidireccional con pantalla digital de porcentaje.", colors: ["#1e293b", "#475569"] },
  { id: 19, name: "Funda Magnética Tablet", price: 29.00, desc: "Protección ligera con soporte multiposición integrado.", colors: ["#831843", "#ec4899"] },
  { id: 20, name: "Luz Aro Streaming 10\"", price: 44.00, desc: "Trípode extensible y control remoto inalámbrico incluido.", colors: ["#92400e", "#fbbf24"] },
  { id: 21, name: "Silla Ergonómica Mesh", price: 249.00, desc: "Respaldo transpirable con soporte lumbar ajustable.", colors: ["#14532d", "#22c55e"] },
  { id: 22, name: "Adaptador HDMI Inalámbrico", price: 59.00, desc: "Transmite pantalla en 1080p sin cables hasta 15 metros.", colors: ["#1e3a8a", "#2563eb"] },
  { id: 23, name: "Kit Limpieza Electrónica", price: 19.99, desc: "Incluye brocha retráctil, paño de microfibra y spray seguro.", colors: ["#3f6212", "#84cc16"] },
  { id: 24, name: "Organizador de Cables Pro", price: 22.50, desc: "Bandeja metálica bajo escritorio para mantener todo ordenado.", colors: ["#4c1d95", "#7c3aed"] }
];

const INITIAL_BATCH_SIZE = 10; // Al menos 10 productos visibles inicialmente
const SCROLL_BATCH_SIZE = 6;   // Productos adicionales por cada scroll
const SIMULATED_DELAY_MS = 1100;

let loadedCount = 0;
let isLoading = false;
const cart = [];

const productGrid = document.getElementById("product-grid");
const productCounter = document.getElementById("product-counter");
const scrollSentinel = document.getElementById("scroll-sentinel");
const endMessage = document.getElementById("end-message");

const cartBtn = document.getElementById("cart-btn");
const cartCountEl = document.getElementById("cart-count");
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

const loginBtn = document.getElementById("login-btn");
const loginModal = document.getElementById("login-modal");
const loginForm = document.getElementById("login-form");

function createSkeletonCard() {
  const card = document.createElement("article");
  card.className = "skeleton-card";
  card.setAttribute("aria-hidden", "true");
  card.innerHTML = `
    <div class="skeleton-box skeleton-img"></div>
    <div class="skeleton-body">
      <div class="skeleton-box skeleton-line title"></div>
      <div class="skeleton-box skeleton-line"></div>
      <div class="skeleton-box skeleton-line short"></div>
      <div class="skeleton-footer">
        <div class="skeleton-box skeleton-price"></div>
        <div class="skeleton-box skeleton-btn"></div>
      </div>
    </div>
  `;
  return card;
}

function createProductCard(product, indexInBatch) {
  const card = document.createElement("article");
  card.className = "product-card fade-in";
  card.style.animationDelay = `${indexInBatch * 60}ms`;

  const imgSrc = createProductImage(product.id, product.name.split(" ").slice(0, 2).join(" "), "#09090b", "#7f1d1d");

  card.innerHTML = `
    <div class="product-image-wrap">
      <img src="${imgSrc}" alt="${product.name}" loading="lazy" />
    </div>
    <div class="product-body">
      <h3 class="product-title">${product.name}</h3>
      <p class="product-desc">${product.desc}</p>
      <div class="product-footer">
        <span class="product-price">$${product.price.toFixed(2)}</span>
        <button class="add-cart-btn" data-id="${product.id}">Agregar</button>
      </div>
    </div>
  `;

  card.querySelector(".add-cart-btn").addEventListener("click", () => addToCart(product));
  return card;
}

function updateCounter() {
  productCounter.textContent = `Mostrando ${loadedCount} de ${CATALOG.length} productos`;
}

// Simula una petición asíncrona mostrando skeleton loaders mientras llega la respuesta
function loadNextBatch(batchSize) {
  if (isLoading || loadedCount >= CATALOG.length) return;
  isLoading = true;

  const remaining = CATALOG.length - loadedCount;
  const countToLoad = Math.min(batchSize, remaining);

  // 1. Mostrar skeletons inmediatamente en el cuerpo
  const skeletons = [];
  for (let i = 0; i < countToLoad; i++) {
    const sk = createSkeletonCard();
    skeletons.push(sk);
    productGrid.appendChild(sk);
  }

  // 2. Simular espera de respuesta del servidor
  setTimeout(() => {
    const items = CATALOG.slice(loadedCount, loadedCount + countToLoad);

    skeletons.forEach((sk, idx) => {
      const productCard = createProductCard(items[idx], idx);
      productGrid.replaceChild(productCard, sk);
    });

    loadedCount += countToLoad;
    isLoading = false;
    updateCounter();

    if (loadedCount >= CATALOG.length) {
      endMessage.classList.remove("hidden");
      observer.disconnect();
    }
  }, SIMULATED_DELAY_MS);
}

// Carrito de compras
function addToCart(product) {
  cart.push(product);
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  cartCountEl.textContent = cart.length;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Tu carrito está vacío.</p>`;
    cartTotalEl.textContent = "$0.00";
    checkoutBtn.disabled = true;
    return;
  }

  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>$${item.price.toFixed(2)}</span>
      </div>
      <button class="remove-item-btn" aria-label="Quitar ${item.name}">Quitar</button>
    `;
    row.querySelector(".remove-item-btn").addEventListener("click", () => removeFromCart(index));
    cartItemsEl.appendChild(row);
  });

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
  checkoutBtn.disabled = false;
}

// Modales / Drawer
loginBtn.addEventListener("click", () => loginModal.classList.remove("hidden"));
cartBtn.addEventListener("click", () => cartDrawer.classList.remove("hidden"));

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", () => {
    const targetId = el.getAttribute("data-close");
    document.getElementById(targetId).classList.add("hidden");
  });
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginModal.classList.add("hidden");
  loginForm.reset();
});

checkoutBtn.addEventListener("click", () => {
  cart.length = 0;
  renderCart();
  cartDrawer.classList.add("hidden");
});

// Lazy load al hacer scroll con IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting && loadedCount > 0) {
      loadNextBatch(SCROLL_BATCH_SIZE);
    }
  },
  { rootMargin: "120px" }
);

observer.observe(scrollSentinel);

// Carga inicial de al menos 10 productos con skeleton loaders
loadNextBatch(INITIAL_BATCH_SIZE);
