/* ============================================================
   IMPORTADO MULTIMEDIA — TIENDA WEB PROPUESTA (JS INTERACTIVO)
============================================================ */
(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 350000;
  const TRANSFER_DISCOUNT = 0.15;
  const VALID_COUPONS = {
    IMPORTADO10: { rate: 0.10, label: '10% OFF extra (IMPORTADO10)' }
  };

  /* ----------------------------------------------------------
     1. CATÁLOGO DE 10 PRODUCTOS REALISTAS
  ---------------------------------------------------------- */
  const PRODUCTS = [
    {
      id: 'uni-9-qled',
      category: 'universales',
      categoryLabel: 'Pantallas Universales',
      badge: 'Envío a todo el país',
      badgeType: 'cyan',
      title: 'Pantalla Universal Android 9" QLED',
      compatibility: 'Compatible con marcos adaptadores 9" (universal multi-marca)',
      listPrice: 329000,
      mediaType: 'screen',
      specs: [
        'Pantalla táctil QLED 9" HD 1280x720 antirreflejo',
        'CarPlay y Android Auto inalámbrico integrado',
        '4GB RAM + 64GB almacenamiento · Procesador Quad-Core',
        'GPS integrado, WiFi, Bluetooth 5.0 y entrada cámara reversa'
      ]
    },
    {
      id: 'uni-10-pro',
      category: 'universales',
      categoryLabel: 'Pantallas Universales',
      badge: 'Más Vendida',
      badgeType: 'green',
      title: 'Pantalla Universal Android 10.1" QLED Pro DSP',
      compatibility: 'Universal 10.1" para consolas amplias y camionetas',
      listPrice: 415000,
      mediaType: 'screen',
      specs: [
        'Panel QLED 10.1" ultra nítido con vidrio templado 2.5D',
        'CarPlay & Android Auto inalámbrico + MirrorLink',
        '6GB RAM + 128GB · Procesador Octa-Core de alta velocidad',
        'Ecualizador DSP 32 bandas para sonido de alta fidelidad'
      ]
    },
    {
      id: 'kit-vw-amarok-gol',
      category: 'kits',
      categoryLabel: 'Kits Específicos',
      badge: 'Plug & Play + Canbus',
      badgeType: 'cyan',
      title: 'Kit Multimedia VW Amarok / Gol / Fox 9" QLED',
      compatibility: 'Volkswagen Amarok, Gol Trend, Vento, Golf y Fox (2010–2023)',
      listPrice: 389000,
      mediaType: 'screen',
      specs: [
        'Incluye marco adaptador específico línea Volkswagen',
        'Módulo Canbus incluido: conserva comandos al volante e info puerta',
        'Ficha Plug & Play sin cortar cables originales',
        'CarPlay & Android Auto inalámbrico + Cámara HD de regalo'
      ]
    },
    {
      id: 'kit-fiat-cronos',
      category: 'kits',
      categoryLabel: 'Kits Específicos',
      badge: 'Envío Gratis',
      badgeType: 'green',
      title: 'Kit Multimedia Fiat Cronos / Argo 9" QLED',
      compatibility: 'Fiat Cronos y Argo (todas las versiones 2018–2025)',
      listPrice: 398000,
      mediaType: 'screen',
      specs: [
        'Marco OEM negro piano con calce exacto de fábrica',
        'Mantiene cámara original o suma cámara HD incluida',
        'CarPlay & Android Auto inalámbrico + Waze / Spotify nativos',
        '4GB RAM + 64GB · Instalación asistida por WhatsApp'
      ]
    },
    {
      id: 'kit-toyota-hilux',
      category: 'kits',
      categoryLabel: 'Kits Específicos',
      badge: 'Envío Gratis',
      badgeType: 'green',
      title: 'Kit Multimedia Toyota Hilux / SW4 10" QLED',
      compatibility: 'Toyota Hilux y SW4 (2016–2024) SR / SRV / SRX',
      listPrice: 449000,
      mediaType: 'screen',
      specs: [
        'Pantalla QLED 10.1" + marco específico Hilux última generación',
        'Conserva comandos al volante y puerto USB original',
        'Octa-Core 4GB/64GB · CarPlay y Android Auto inalámbrico',
        'Salida para cámara de retroceso HD y subwoofers'
      ]
    },
    {
      id: 'kit-toyota-corolla',
      category: 'kits',
      categoryLabel: 'Kits Específicos',
      badge: 'Envío a todo el país',
      badgeType: 'cyan',
      title: 'Kit Multimedia Toyota Corolla 9" QLED',
      compatibility: 'Toyota Corolla (2014–2022) XLI / XEI / SEG',
      listPrice: 392000,
      mediaType: 'screen',
      specs: [
        'Marco adaptador específico con terminación original Toyota',
        'Arnés Plug & Play + interfaz de comandos al volante',
        'CarPlay inalámbrico, Android Auto, YouTube y Google Maps',
        'Garantía oficial en todo el país'
      ]
    },
    {
      id: 'kit-peugeot-208',
      category: 'kits',
      categoryLabel: 'Kits Específicos',
      badge: 'Promo Lanzamiento',
      badgeType: 'cyan',
      title: 'Kit Multimedia Peugeot 208 / 2008 9" + Interfaz',
      compatibility: 'Peugeot 208 y 2008 (2013–2020) con Canbus PSA',
      listPrice: 405000,
      mediaType: 'screen',
      specs: [
        'Incluye decodificador Canbus PSA para comandos y computadora de a bordo',
        'Marco adaptador de calce perfecto sin modificaciones',
        'QLED 9" HD · CarPlay y Android Auto inalámbrico',
        'Soporte técnico post-venta para instalación en todo el país'
      ]
    },
    {
      id: 'kit-ford-ranger',
      category: 'kits',
      categoryLabel: 'Kits Específicos',
      badge: 'Envío Gratis',
      badgeType: 'green',
      title: 'Kit Multimedia Ford Ranger 9" QLED + Marco',
      compatibility: 'Ford Ranger (2012–2022) XL / XLS / XLT',
      listPrice: 428000,
      mediaType: 'screen',
      specs: [
        'Marco consola completa específico Ford Ranger + Canbus',
        'Compatible con sensores de estacionamiento y volante',
        'CarPlay & Android Auto inalámbrico + DSP de audio',
        'Incluye cámara de retroceso HD gran angular'
      ]
    },
    {
      id: 'acc-camara-hd',
      category: 'accesorios',
      categoryLabel: 'Accesorios',
      badge: 'Accesorio HD',
      badgeType: 'cyan',
      title: 'Cámara de Retroceso HD 1080p Visión Nocturna 170°',
      compatibility: 'Universal para estéreos Android y pantallas con entrada RCA/AHD',
      listPrice: 42000,
      mediaType: 'camera',
      specs: [
        'Resolución AHD 1080p con gran angular de 170°',
        'Visión nocturna infrarroja de alta claridad',
        'Resistencia al agua IP68 + cableado de 6 metros incluido',
        'Líneas de guía dinámicas para estacionamiento seguro'
      ]
    },
    {
      id: 'acc-dongle-carplay',
      category: 'accesorios',
      categoryLabel: 'Accesorios',
      badge: 'Sin cables',
      badgeType: 'cyan',
      title: 'Adaptador CarPlay & Android Auto Inalámbrico USB',
      compatibility: 'Convierte CarPlay / Android Auto por cable en inalámbrico',
      listPrice: 68000,
      mediaType: 'dongle',
      specs: [
        'Conexión automática en segundos al encender el vehículo',
        'Compatible con estéreos originales de fábrica con CarPlay cableado',
        'WiFi 5GHz + Bluetooth 5.0 de baja latencia',
        'Tamaño compacto USB-A / USB-C Plug & Play'
      ]
    }
  ];

  /* ----------------------------------------------------------
     2. ZONAS Y TARIFAS DE ENVÍO SIMULADAS
  ---------------------------------------------------------- */
  const SHIPPING_ZONES = {
    'CABA':                     { moto: 6500,  correo: 9500,  etaCorreo: '24 a 48 hs hábiles' },
    'GBA':                      { moto: 9500,  correo: 11500, etaCorreo: '2 a 3 días hábiles' },
    'Buenos Aires Interior':    { moto: null,  correo: 14500, etaCorreo: '3 a 5 días hábiles' },
    'Córdoba':                  { moto: null,  correo: 16500, etaCorreo: '3 a 5 días hábiles' },
    'Santa Fe':                 { moto: null,  correo: 15500, etaCorreo: '3 a 5 días hábiles' },
    'Mendoza':                  { moto: null,  correo: 18500, etaCorreo: '4 a 6 días hábiles' },
    'Tucumán':                  { moto: null,  correo: 19500, etaCorreo: '4 a 6 días hábiles' },
    'Santiago del Estero':      { moto: null,  correo: 19500, etaCorreo: '4 a 6 días hábiles' },
    'Salta / Jujuy':            { moto: null,  correo: 21000, etaCorreo: '5 a 7 días hábiles' },
    'Entre Ríos / Corrientes':  { moto: null,  correo: 16500, etaCorreo: '3 a 5 días hábiles' },
    'Patagonia':                { moto: null,  correo: 24500, etaCorreo: '5 a 8 días hábiles' }
  };

  /* ----------------------------------------------------------
     3. ESTADO DE LA APLICACIÓN
  ---------------------------------------------------------- */
  const INITIAL_CATALOG_LIMIT = 6;

  const state = {
    category: 'all',
    searchQuery: '',
    catalogExpanded: false,
    cart: [
      { id: 'kit-vw-amarok-gol', qty: 1 } // Precargamos 1 ítem de ejemplo para agilizar la demo
    ],
    coupon: null,
    province: 'CABA',
    shippingMethod: 'correo', // 'moto' | 'correo' | 'retiro'
    postalCode: ''
  };

  /* ----------------------------------------------------------
     4. HELPERS DE FORMATO Y CÁLCULO
  ---------------------------------------------------------- */
  const fmt = (n) => '$' + Math.round(n).toLocaleString('es-AR');
  const getTransferPrice = (listPrice) => Math.round(listPrice * (1 - TRANSFER_DISCOUNT));
  const getProduct = (id) => PRODUCTS.find((p) => p.id === id);

  function getShippingOptions(province, subtotal) {
    const zone = SHIPPING_ZONES[province] || SHIPPING_ZONES['Córdoba'];
    const qualifiesFree = subtotal >= FREE_SHIPPING_THRESHOLD;

    return [
      {
        id: 'moto',
        title: 'Moto Mensajería en el día',
        eta: zone.moto !== null ? 'Entrega hoy o en 24 hs (CABA / GBA)' : 'No disponible fuera de CABA / GBA',
        cost: zone.moto,
        available: zone.moto !== null
      },
      {
        id: 'correo',
        title: 'Envío a domicilio (Andreani / Correo Argentino)',
        eta: qualifiesFree ? `${zone.etaCorreo} · ¡BONIFICADO!` : zone.etaCorreo,
        cost: qualifiesFree ? 0 : zone.correo,
        available: true
      },
      {
        id: 'retiro',
        title: 'Retiro sin cargo en punto de entrega CABA',
        eta: 'Listo para retirar en 24 hs hábiles',
        cost: 0,
        available: true
      }
    ];
  }

  function calculateCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = getProduct(item.id);
      return p ? sum + p.listPrice * item.qty : sum;
    }, 0);

    const couponDiscount = state.coupon
      ? Math.round(subtotal * VALID_COUPONS[state.coupon].rate)
      : 0;

    const afterCoupon = Math.max(0, subtotal - couponDiscount);

    const options = getShippingOptions(state.province, subtotal);
    let selectedOpt = options.find((o) => o.id === state.shippingMethod);
    if (!selectedOpt || !selectedOpt.available) {
      state.shippingMethod = 'correo';
      selectedOpt = options.find((o) => o.id === 'correo');
    }

    const shippingCost = state.cart.length > 0 ? selectedOpt.cost : 0;
    const totalList = afterCoupon + shippingCost;
    const transferTotal = Math.round(afterCoupon * (1 - TRANSFER_DISCOUNT)) + shippingCost;

    return {
      subtotal,
      couponDiscount,
      shippingCost,
      totalList,
      transferTotal,
      selectedOpt,
      options
    };
  }

  function renderProductMediaHTML(product) {
    if (product.mediaType === 'screen') {
      return `<img src="assets/pantalla.png" alt="${product.title}" loading="lazy">`;
    }
    if (product.mediaType === 'camera') {
      return `
        <div class="product-accessory-art">
          <svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="2.2">
            <rect x="10" y="16" width="44" height="32" rx="6"></rect>
            <circle cx="32" cy="32" r="10"></circle>
            <circle cx="32" cy="32" r="4" fill="currentColor"></circle>
            <circle cx="46" cy="23" r="2" fill="#00e676" stroke="none"></circle>
          </svg>
          <span>Cámara AHD 1080p</span>
        </div>
      `;
    }
    return `
      <div class="product-accessory-art">
        <svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="2.2">
          <rect x="18" y="10" width="28" height="36" rx="5"></rect>
          <path d="M26 46v8h12v-8"></path>
          <path d="M26 24c3-3 9-3 12 0M23 20c5-5 13-5 18 0"></path>
          <circle cx="32" cy="34" r="3" fill="#00e676" stroke="none"></circle>
        </svg>
        <span>Dongle 5GHz Inalámbrico</span>
      </div>
    `;
  }

  /* ----------------------------------------------------------
     5. RENDERIZADO DEL CATÁLOGO
  ---------------------------------------------------------- */
  const gridEl = document.getElementById('products-grid');
  const emptyEl = document.getElementById('catalog-empty');
  const countLabelEl = document.getElementById('catalog-count-label');

  function renderCatalog() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchCat = state.category === 'all' || p.category === state.category;
      const matchQuery = !q ||
        p.title.toLowerCase().includes(q) ||
        p.compatibility.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = '';
      emptyEl.hidden = false;
      document.getElementById('catalog-more-wrap').hidden = true;
      return;
    }

    emptyEl.hidden = true;

    const shouldPaginate = state.category === 'all' && !q && filtered.length > INITIAL_CATALOG_LIMIT;
    const visibleItems = (shouldPaginate && !state.catalogExpanded)
      ? filtered.slice(0, INITIAL_CATALOG_LIMIT)
      : filtered;

    countLabelEl.textContent = `Mostrando ${visibleItems.length} de ${filtered.length} productos`;

    const moreWrap = document.getElementById('catalog-more-wrap');
    const moreBtn = document.getElementById('catalog-more-btn');
    if (shouldPaginate) {
      moreWrap.hidden = false;
      const remaining = filtered.length - INITIAL_CATALOG_LIMIT;
      moreBtn.textContent = state.catalogExpanded
        ? 'VER MENOS PRODUCTOS'
        : `VER MÁS PRODUCTOS (${remaining} MÁS)`;
    } else {
      moreWrap.hidden = true;
    }

    gridEl.innerHTML = visibleItems.map((p) => {
      const transfer = getTransferPrice(p.listPrice);
      const cuota = Math.round(p.listPrice / 6);
      const badgeCls = p.badgeType === 'green' ? 'product-badge product-badge--green' : 'product-badge';

      return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-media">
            <span class="${badgeCls}">${p.badge}</span>
            ${renderProductMediaHTML(p)}
          </div>
          <div class="product-body">
            <span class="product-cat">${p.categoryLabel}</span>
            <h3 class="product-title">${p.title}</h3>
            <p class="product-compat">${p.compatibility}</p>
            <div class="product-pricing">
              <div class="price-list-row">
                <span>Precio de lista</span>
                <span class="price-list-val">${fmt(p.listPrice)}</span>
              </div>
              <div class="price-transfer-row">
                <span class="price-transfer-val">${fmt(transfer)}</span>
                <span class="price-transfer-tag">15% OFF Transferencia</span>
              </div>
              <div class="price-installments">6 cuotas sin interés de ${fmt(cuota)}</div>
            </div>
            <div class="product-actions">
              <button type="button" class="btn-card-add" data-add="${p.id}">Agregar al carrito</button>
              <button type="button" class="btn-card-details" data-details="${p.id}">Ver detalles</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ----------------------------------------------------------
     6. RENDERIZADO DEL COTIZADOR DE ENVÍOS
  ---------------------------------------------------------- */
  const shipListEl = document.getElementById('shipping-options-list');
  const shipZoneBadge = document.getElementById('shipping-zone-badge');
  const shipProvinceSelect = document.getElementById('shipping-province');
  const cartProvinceSelect = document.getElementById('cart-province-select');

  function renderShippingCalculator() {
    const { subtotal, options } = calculateCartTotals();
    const cpText = state.postalCode ? ` · CP ${state.postalCode}` : '';
    shipZoneBadge.textContent = `Zona seleccionada: ${state.province}${cpText}`;

    shipListEl.innerHTML = options.map((opt) => {
      const isSelected = opt.id === state.shippingMethod && opt.available;
      const cls = [
        'shipping-option-card',
        isSelected ? 'is-selected' : '',
        !opt.available ? 'is-disabled' : ''
      ].join(' ').trim();

      let priceHTML = '';
      if (!opt.available) {
        priceHTML = `<span class="ship-opt-price">No disp.</span>`;
      } else if (opt.cost === 0) {
        priceHTML = `<span class="ship-opt-price is-free">GRATIS</span>`;
      } else {
        priceHTML = `<span class="ship-opt-price">${fmt(opt.cost)}</span>`;
      }

      return `
        <div class="${cls}" data-ship-opt="${opt.id}" data-available="${opt.available}">
          <div>
            <div class="ship-opt-title">${opt.title}</div>
            <div class="ship-opt-eta">${opt.eta}</div>
          </div>
          ${priceHTML}
        </div>
      `;
    }).join('');

    if (shipProvinceSelect.value !== state.province) shipProvinceSelect.value = state.province;
    if (cartProvinceSelect.value !== state.province) cartProvinceSelect.value = state.province;
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      document.getElementById('shipping-free-note').textContent = '¡Tu carrito ya califica para envío gratis!';
    } else {
      document.getElementById('shipping-free-note').textContent = 'Envío gratis en compras mayores a $350.000';
    }

    const cabaOfferEl = document.getElementById('caba-install-offer');
    if (cabaOfferEl) {
      cabaOfferEl.hidden = state.province !== 'CABA';
    }
  }

  /* ----------------------------------------------------------
     7. RENDERIZADO DEL CARRITO LATERAL
  ---------------------------------------------------------- */
  const cartCountEl = document.getElementById('cart-count');
  const cartSubEl = document.getElementById('cart-drawer-sub');
  const cartItemsEl = document.getElementById('cart-items-container');
  const cartShipOptsEl = document.getElementById('cart-shipping-options');
  const openCheckoutBtn = document.getElementById('open-checkout-btn');

  function renderCart() {
    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    cartCountEl.textContent = totalQty;
    cartSubEl.textContent = `${totalQty} ${totalQty === 1 ? 'artículo seleccionado' : 'artículos seleccionados'}`;
    openCheckoutBtn.disabled = state.cart.length === 0;

    if (state.cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p>Tu carrito está vacío.</p>
          <p style="font-size:.82rem;margin-top:.4rem;">Explorá el catálogo para agregar pantallas, kits o accesorios.</p>
        </div>
      `;
    } else {
      cartItemsEl.innerHTML = state.cart.map((item) => {
        const p = getProduct(item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <div class="cart-item-thumb">${renderProductMediaHTML(p)}</div>
            <div>
              <div class="cart-item-title">${p.title}</div>
              <div class="cart-item-price">${fmt(p.listPrice * item.qty)} <small style="color:#888">(lista)</small></div>
              <div class="cart-qty-controls">
                <button type="button" class="qty-btn" data-qty-dec="${p.id}" aria-label="Restar cantidad">-</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-inc="${p.id}" aria-label="Sumar cantidad">+</button>
              </div>
            </div>
            <button type="button" class="cart-remove-btn" data-remove="${p.id}" aria-label="Eliminar producto">&times;</button>
          </div>
        `;
      }).join('');
    }

    const totals = calculateCartTotals();

    // Opciones de envío dentro del carrito
    cartShipOptsEl.innerHTML = totals.options.filter((o) => o.available).map((o) => `
      <label class="cart-ship-radio">
        <span>
          <input type="radio" name="cartShip" value="${o.id}" ${o.id === state.shippingMethod ? 'checked' : ''}>
          ${o.title.replace(' (Andreani / Correo Argentino)', '')}
        </span>
        <strong>${o.cost === 0 ? 'GRATIS' : fmt(o.cost)}</strong>
      </label>
    `).join('');

    document.getElementById('cart-subtotal').textContent = fmt(totals.subtotal);

    const couponRow = document.getElementById('cart-coupon-row');
    if (totals.couponDiscount > 0) {
      couponRow.hidden = false;
      document.getElementById('cart-coupon-amount').textContent = `-${fmt(totals.couponDiscount)}`;
    } else {
      couponRow.hidden = true;
    }

    document.getElementById('cart-shipping-amount').textContent =
      state.cart.length === 0 ? '$0' : (totals.shippingCost === 0 ? 'GRATIS' : fmt(totals.shippingCost));
    document.getElementById('cart-total').textContent = fmt(totals.totalList);
    document.getElementById('cart-transfer-total').textContent = fmt(totals.transferTotal);
  }

  function updateAll() {
    renderShippingCalculator();
    renderCart();
  }

  /* ----------------------------------------------------------
     8. TOAST FEEDBACK
  ---------------------------------------------------------- */
  function showToast(msg) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  /* ----------------------------------------------------------
     9. EVENTOS DE CATÁLOGO, BÚSQUEDA Y DETALLE
  ---------------------------------------------------------- */
  const headerSearch = document.getElementById('header-search-input');
  const catalogSearch = document.getElementById('catalog-search');
  const catalogSearchClear = document.getElementById('catalog-search-clear');

  function syncSearch(value) {
    state.searchQuery = value;
    headerSearch.value = value;
    catalogSearch.value = value;
    catalogSearchClear.hidden = value.length === 0;
    renderCatalog();
  }

  headerSearch.addEventListener('input', (e) => {
    syncSearch(e.target.value);
  });

  headerSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
    }
  });

  catalogSearch.addEventListener('input', (e) => syncSearch(e.target.value));
  catalogSearchClear.addEventListener('click', () => syncSearch(''));

  document.getElementById('catalog-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    document.querySelectorAll('.cat-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    state.category = btn.dataset.category;
    renderCatalog();
  });

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.category = 'all';
    document.querySelectorAll('.cat-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.category === 'all');
    });
    syncSearch('');
  });

  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetCat = link.dataset.filterJump;
      state.category = targetCat;
      document.querySelectorAll('.cat-tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.category === targetCat);
      });
      renderCatalog();
    });
  });

  // Modal detalle de producto (con pestañas: Especificaciones / Cómo queda / Instalación)
  const productModal = document.getElementById('product-modal');
  let modalProductId = null;

  function getProductFitmentAndInstall(p) {
    if (p.category === 'kits') {
      return {
        fitmentBadge: 'Calce OEM de fábrica · Sin adaptaciones',
        fitmentText: `El ${p.title} reemplaza el estéreo original manteniendo la estética exacta del tablero (${p.compatibility}). Queda integrado al ras con terminación negro piano/satinado y conserva los comandos al volante.`,
        installMeta: ['Plug & Play', '30 a 45 min aprox.', 'Sin cortar cables'],
        installSteps: [
          '<strong>Desmontaje limpio:</strong> Se retira el marco y estéreo original con palancas plásticas sin marcar el tablero.',
          '<strong>Conexión Plug &amp; Play:</strong> Se enchufa el arnés específico incluido directo a la ficha original del vehículo y módulo Canbus.',
          '<strong>Antena GPS y cámara:</strong> Se pasa el cableado oculto por el zócalo hasta el portón trasero (opcional si sumás cámara).',
          '<strong>Encastre y testeo:</strong> Se calza el marco nuevo a presión y se prueban comandos al volante y CarPlay. Contás con asistencia en vivo por WhatsApp.'
        ]
      };
    }
    if (p.category === 'universales') {
      return {
        fitmentBadge: 'Integración limpia con marco 9" / 10"',
        fitmentText: `Pantalla flotante/integrada de alta definición que moderniza por completo la consola central. Combinada con el marco adaptador de tu auto, logra un acabado prolijo similar al equipamiento original de gama alta.`,
        installMeta: ['Universal ISO / Plug & Play', '45 min aprox.', 'Soporte WhatsApp'],
        installSteps: [
          '<strong>Marco adaptador:</strong> Se presenta el marco correspondiente a tu modelo de auto (te asesoramos cuál necesitás).',
          '<strong>Conexión eléctrica y parlantes:</strong> Se conecta la ficha universal a la instalación del auto sin alterar cables originales.',
          '<strong>Accesorios:</strong> Se conectan antena GPS, USB a guantera y entrada de cámara de retroceso.',
          '<strong>Fijación y encendido:</strong> Se fija la pantalla al marco, se verifica audio/táctil y se vincula tu celular inalámbricamente.'
        ]
      };
    }
    if (p.id === 'acc-camara-hd') {
      return {
        fitmentBadge: 'Discreta sobre patente / paragolpes',
        fitmentText: 'Cámara compacta en color negro mate que queda prácticamente oculta sobre el portapatente o manija del portón, activándose automáticamente en la pantalla al poner reversa.',
        installMeta: ['Fácil instalación', '25 min aprox.', 'Cable 6m incluido'],
        installSteps: [
          '<strong>Fijación trasera:</strong> Se monta sobre el portapatente o plafón sin perforaciones visibles.',
          '<strong>Alimentación:</strong> Se toma señal de la luz de marcha atrás para encendido automático.',
          '<strong>Cableado RCA:</strong> Se lleva el cable de video de 6 metros oculto por el burlete hasta la pantalla.',
          '<strong>Calibración:</strong> Se verifica el ángulo de 170° y líneas guía en pantalla.'
        ]
      };
    }
    return {
      fitmentBadge: 'Oculto en consola / guantera',
      fitmentText: 'Dispositivo ultra compacto que queda guardado dentro del apoyabrazos o guantera conectado al puerto USB del auto, eliminando por completo los cables a la vista.',
      installMeta: ['100% Automático', '2 minutos', 'Sin herramientas'],
      installSteps: [
        '<strong>Enchufar al USB:</strong> Conectás el dongle al puerto USB de datos de tu estéreo original.',
        '<strong>Vincular Bluetooth:</strong> Enlazás tu iPhone o Android una única vez desde el teléfono.',
        '<strong>Uso automático:</strong> Cada vez que subís al auto, CarPlay o Android Auto se abre solo en segundos.'
      ]
    };
  }

  function switchModalTab(tabName) {
    document.querySelectorAll('.pm-tab').forEach((t) => {
      const isTarget = t.dataset.pmTab === tabName;
      t.classList.toggle('active', isTarget);
      t.setAttribute('aria-selected', String(isTarget));
    });
    document.getElementById('pm-panel-specs').hidden = tabName !== 'specs';
    document.getElementById('pm-panel-fitment').hidden = tabName !== 'fitment';
    document.getElementById('pm-panel-install').hidden = tabName !== 'install';
  }

  document.querySelectorAll('.pm-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchModalTab(tab.dataset.pmTab));
  });

  function openProductModal(id) {
    const p = getProduct(id);
    if (!p) return;
    modalProductId = id;
    const extra = getProductFitmentAndInstall(p);

    document.getElementById('pm-media').innerHTML = renderProductMediaHTML(p);
    document.getElementById('pm-category').textContent = p.categoryLabel;
    document.getElementById('pm-title').textContent = p.title;
    document.getElementById('pm-compat').textContent = p.compatibility;
    document.getElementById('pm-transfer-price').textContent = fmt(getTransferPrice(p.listPrice));
    document.getElementById('pm-list-price').textContent = fmt(p.listPrice);
    document.getElementById('pm-installments').textContent = `6 cuotas sin interés de ${fmt(p.listPrice / 6)}`;
    document.getElementById('pm-specs').innerHTML = p.specs.map((s) => `<li>${s}</li>`).join('');

    document.getElementById('pm-fitment-badge').textContent = extra.fitmentBadge;
    document.getElementById('pm-fitment-text').textContent = extra.fitmentText;
    document.getElementById('pm-install-meta').innerHTML = extra.installMeta
      .map((m) => `<span class="pm-install-pill">${m}</span>`)
      .join('');
    document.getElementById('pm-install-steps').innerHTML = extra.installSteps
      .map((st) => `<li>${st}</li>`)
      .join('');

    const waBtn = document.getElementById('pm-wa-install-btn');
    if (waBtn) {
      const waText = encodeURIComponent(`Hola! Estoy en CABA y quiero cotizar "${p.title}" con instalación.`);
      waBtn.href = `https://api.whatsapp.com/send/?phone=5491172193223&text=${waText}`;
    }

    switchModalTab('specs');
    productModal.hidden = false;
    productModal.setAttribute('aria-hidden', 'false');
  }

  function closeProductModal() {
    productModal.hidden = true;
    productModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('pm-close').addEventListener('click', closeProductModal);
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
  });

  document.getElementById('pm-add-btn').addEventListener('click', () => {
    if (modalProductId) {
      addToCart(modalProductId);
      closeProductModal();
      openCart();
    }
  });

  gridEl.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      addToCart(addBtn.dataset.add);
      return;
    }
    const detBtn = e.target.closest('[data-details]');
    if (detBtn) {
      openProductModal(detBtn.dataset.details);
    }
  });

  /* ----------------------------------------------------------
     10. CARRITO DRAWER Y CUPÓN
  ---------------------------------------------------------- */
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');

  function openCart() {
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartBackdrop.hidden = false;
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartBackdrop.hidden = true;
  }

  function addToCart(id) {
    const existing = state.cart.find((i) => i.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id, qty: 1 });
    }
    const p = getProduct(id);
    updateAll();
    showToast(`Agregado: ${p ? p.title : 'Producto'}`);
  }

  document.getElementById('cart-trigger').addEventListener('click', openCart);
  document.getElementById('cart-close').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  cartItemsEl.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-qty-inc]');
    const dec = e.target.closest('[data-qty-dec]');
    const rem = e.target.closest('[data-remove]');

    if (inc) {
      const item = state.cart.find((i) => i.id === inc.dataset.qtyInc);
      if (item) item.qty += 1;
      updateAll();
    } else if (dec) {
      const item = state.cart.find((i) => i.id === dec.dataset.qtyDec);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) state.cart = state.cart.filter((i) => i.id !== item.id);
      }
      updateAll();
    } else if (rem) {
      state.cart = state.cart.filter((i) => i.id !== rem.dataset.remove);
      updateAll();
    }
  });

  document.getElementById('cart-coupon-apply').addEventListener('click', () => {
    const code = document.getElementById('cart-coupon-input').value.trim().toUpperCase();
    const feedback = document.getElementById('cart-coupon-feedback');
    if (VALID_COUPONS[code]) {
      state.coupon = code;
      feedback.style.color = '#00e676';
      feedback.textContent = `✓ Cupón aplicado: ${VALID_COUPONS[code].label}`;
      updateAll();
    } else {
      state.coupon = null;
      feedback.style.color = '#ff6b6b';
      feedback.textContent = 'Cupón inválido. Probá con IMPORTADO10';
      updateAll();
    }
  });

  /* ----------------------------------------------------------
     11. ENVÍOS (SECCIÓN + CARRITO SINCRONIZADOS)
  ---------------------------------------------------------- */
  document.getElementById('shipping-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.province = shipProvinceSelect.value;
    state.postalCode = document.getElementById('shipping-cp').value.trim();
    updateAll();
    showToast(`Envío cotizado para ${state.province}`);
  });

  shipListEl.addEventListener('click', (e) => {
    const card = e.target.closest('[data-ship-opt]');
    if (!card || card.dataset.available !== 'true') return;
    state.shippingMethod = card.dataset.shipOpt;
    updateAll();
  });

  cartProvinceSelect.addEventListener('change', (e) => {
    state.province = e.target.value;
    updateAll();
  });

  cartShipOptsEl.addEventListener('change', (e) => {
    if (e.target.name === 'cartShip') {
      state.shippingMethod = e.target.value;
      updateAll();
    }
  });

  /* ----------------------------------------------------------
     12. CHECKOUT DEMO (PASARELA SIMULADA)
  ---------------------------------------------------------- */
  const checkoutModal = document.getElementById('checkout-modal');
  const checkoutFormView = document.getElementById('checkout-form-view');
  const checkoutSuccessView = document.getElementById('checkout-success-view');
  const installmentsBox = document.getElementById('co-installments-box');
  const installmentsSelect = document.getElementById('co-installments');

  function updateCheckoutSummary() {
    const totals = calculateCartTotals();
    const method = document.querySelector('input[name="payMethod"]:checked').value;
    const methodLabelEl = document.getElementById('co-method-label');
    const totalEl = document.getElementById('co-final-total');
    const noteEl = document.getElementById('co-installment-note');

    if (method === 'transferencia') {
      installmentsBox.hidden = true;
      methodLabelEl.textContent = 'Transferencia Bancaria · 15% OFF';
      totalEl.textContent = fmt(totals.transferTotal);
      noteEl.textContent = `Ahorrás ${fmt(totals.totalList - totals.transferTotal)} abonando por transferencia`;
    } else if (method === 'tarjeta') {
      installmentsBox.hidden = false;
      const cuotas = parseInt(installmentsSelect.value, 10);
      methodLabelEl.textContent = `Tarjeta de Crédito · ${cuotas} ${cuotas === 1 ? 'pago' : 'cuotas sin interés'}`;
      totalEl.textContent = fmt(totals.totalList);
      noteEl.textContent = `${cuotas}x de ${fmt(totals.totalList / cuotas)} sin interés`;
    } else {
      installmentsBox.hidden = true;
      methodLabelEl.textContent = 'Mercado Pago';
      totalEl.textContent = fmt(totals.totalList);
      noteEl.textContent = 'Dinero en cuenta o tarjetas asociadas';
    }
  }

  function toggleCheckoutCabaBox() {
    const prov = document.getElementById('co-province').value;
    const box = document.getElementById('co-caba-install-box');
    if (box) box.hidden = prov !== 'CABA';
  }

  document.getElementById('co-province').addEventListener('change', toggleCheckoutCabaBox);

  openCheckoutBtn.addEventListener('click', () => {
    closeCart();
    checkoutFormView.hidden = false;
    checkoutSuccessView.hidden = true;
    document.getElementById('co-province').value = state.province;
    document.getElementById('co-caba-install').checked = false;
    toggleCheckoutCabaBox();
    updateCheckoutSummary();
    checkoutModal.hidden = false;
    checkoutModal.setAttribute('aria-hidden', 'false');
  });

  function closeCheckoutModal() {
    checkoutModal.hidden = true;
    checkoutModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('checkout-close').addEventListener('click', closeCheckoutModal);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
  });

  document.querySelectorAll('input[name="payMethod"]').forEach((r) => {
    r.addEventListener('change', updateCheckoutSummary);
  });
  installmentsSelect.addEventListener('change', updateCheckoutSummary);

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const totals = calculateCartTotals();
    const method = document.querySelector('input[name="payMethod"]:checked').value;
    const finalPaid = method === 'transferencia' ? totals.transferTotal : totals.totalList;
    const buyerName = document.getElementById('co-name').value.trim();
    const buyerProv = document.getElementById('co-province').value;
    const buyerAddr = document.getElementById('co-address').value.trim();
    const wantsInstall = document.getElementById('co-caba-install').checked;
    const orderNum = '#IM-2026-' + Math.floor(1000 + Math.random() * 9000);
    const itemsSummary = state.cart
      .map((i) => {
        const prod = getProduct(i.id);
        return prod ? `${i.qty}x ${prod.title}` : '';
      })
      .filter(Boolean)
      .join(', ');

    document.getElementById('success-order-id').textContent = orderNum;
    document.getElementById('success-details').innerHTML = `
      <div><strong>Cliente:</strong> ${buyerName}</div>
      <div><strong>Destino:</strong> ${buyerAddr} (${buyerProv})</div>
      <div><strong>Envío elegido:</strong> ${totals.selectedOpt.title}</div>
      <div><strong>Medio de pago:</strong> ${document.getElementById('co-method-label').textContent}</div>
      <div><strong>Total simulado:</strong> ${fmt(finalPaid)}</div>
    `;

    const successCabaBox = document.getElementById('success-caba-install-box');
    const successWaBtn = document.getElementById('success-wa-install-btn');
    if (buyerProv === 'CABA' || wantsInstall) {
      successCabaBox.hidden = false;
      const msg = encodeURIComponent(
        `Hola! Finalicé el pedido ${orderNum} (${itemsSummary}) en CABA y quiero cotizar con instalación.`
      );
      successWaBtn.href = `https://api.whatsapp.com/send/?phone=5491172193223&text=${msg}`;
    } else {
      successCabaBox.hidden = true;
    }

    checkoutFormView.hidden = true;
    checkoutSuccessView.hidden = false;
    state.cart = [];
    state.coupon = null;
    document.getElementById('cart-coupon-input').value = '';
    document.getElementById('cart-coupon-feedback').textContent = '';
    updateAll();
  });

  document.getElementById('success-done-btn').addEventListener('click', closeCheckoutModal);

  /* ----------------------------------------------------------
     13. INTERACCIONES DE NAVEGACIÓN Y VIDEO IA PLACEHOLDER
  ---------------------------------------------------------- */
  document.getElementById('ai-play-btn').addEventListener('click', () => {
    showToast('Espacio reservado para el futuro video explicativo generado con IA.');
  });

  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => nav.classList.remove('open'));
  });

  window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
  });

  /* ----------------------------------------------------------
     14. BOTÓN VER MÁS DEL CATÁLOGO
  ---------------------------------------------------------- */
  document.getElementById('catalog-more-btn').addEventListener('click', () => {
    state.catalogExpanded = !state.catalogExpanded;
    renderCatalog();
  });

  /* ----------------------------------------------------------
     15. CHATBOT ASISTENTE FLOTANTE
  ---------------------------------------------------------- */
  const chatbotWidget = document.getElementById('chatbot-widget');
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotInput = document.getElementById('chatbot-input');

  function toggleChatbot(forceState) {
    const isHidden = chatbotWidget.hidden;
    const shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;
    chatbotWidget.hidden = !shouldOpen;
    chatbotWidget.setAttribute('aria-hidden', String(!shouldOpen));
    chatbotToggle.setAttribute('aria-expanded', String(shouldOpen));
    if (shouldOpen) chatbotInput.focus();
  }

  function appendChatMsg(text, sender) {
    const div = document.createElement('div');
    div.className = `chat-msg chat-msg--${sender}`;
    div.innerHTML = text;
    chatbotMessages.appendChild(div);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function getBotReply(query) {
    const q = query.toLowerCase();
    if (q.includes('env') || q.includes('provincia') || q.includes('interior') || q.includes('andreani') || q.includes('correo')) {
      return 'Enviamos a todo el país por Andreani o Correo Argentino (24–72 hs en AMBA, 3–6 días al interior). ¡En compras mayores a <strong>$350.000 el envío es GRATIS</strong>! Podés cotizarlo arriba en la sección <em>Envíos</em>.';
    }
    if (q.includes('instal') || q.includes('cable') || q.includes('coloc')) {
      return 'La instalación es <strong>Plug &amp; Play</strong> sin cortar cables originales. Podés ver el paso a paso dentro de <em>"Ver detalles"</em> en cualquier producto, y además incluimos soporte técnico en vivo por WhatsApp.';
    }
    if (q.includes('15%') || q.includes('transfer') || q.includes('cuota') || q.includes('pago') || q.includes('precio')) {
      return 'Abonando por <strong>Transferencia Bancaria tenés 15% OFF automático</strong>. También podés pagar en hasta <strong>6 cuotas sin interés</strong> con tarjeta o Mercado Pago. Tip: usá el cupón <code>IMPORTADO10</code> en el carrito.';
    }
    if (q.includes('auto') || q.includes('sirve') || q.includes('modelo') || q.includes('amarok') || q.includes('hilux') || q.includes('cronos') || q.includes('208') || q.includes('ranger') || q.includes('corolla')) {
      return 'Contamos con kits específicos Plug &amp; Play para VW Amarok/Gol/Golf, Fiat Cronos, Toyota Hilux/Corolla, Peugeot 208, Ford Ranger y pantallas universales 9" y 10". ¡Buscá tu modelo en el catálogo o escribinos al WhatsApp para confirmar tu marco exacto!';
    }
    return '¡Gracias por tu consulta! Podés usar el buscador del catálogo para encontrar tu vehículo, cotizar tu envío por provincia o escribirnos directo al <strong>botón verde de WhatsApp</strong> para asesoramiento personalizado.';
  }

  function handleUserChat(text) {
    const clean = text.trim();
    if (!clean) return;
    appendChatMsg(clean, 'user');
    setTimeout(() => appendChatMsg(getBotReply(clean), 'bot'), 280);
  }

  chatbotToggle.addEventListener('click', () => toggleChatbot());
  document.getElementById('chatbot-close').addEventListener('click', () => toggleChatbot(false));

  document.getElementById('chatbot-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chat-chip');
    if (chip) handleUserChat(chip.dataset.chatQ);
  });

  document.getElementById('chatbot-form').addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserChat(chatbotInput.value);
    chatbotInput.value = '';
  });

  // Inicialización
  renderCatalog();
  updateAll();
})();
