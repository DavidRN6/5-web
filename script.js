/* ======================
  table of contents
=========================
  1. Helpers & state
  2. Preloader & Sale Modal
  3. Announcement marquee (clone)
  4. Header state (transparent on home)
  5. Static links & Mobile Accordion
  6. Cart, Quick Order Modal & Notification
  7. Search (open / close)
  8. Mobile menu (open / close)
  9. Auth Modal (UI Only)
  10. Promo Banner Slider
  11. Products Rendering (Home & Catalog Filter)
  12. Checkout & Orders Logic
  13. Contact Form Logic
  14. Catalog layout switcher
  15. Order Tracking & Details (Inside orders.html)
*/

(() => {
  //=======================
  // 1. Helpers & state
  //=======================
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];

  const isHome = document.body.dataset.page === "home";
  const header = $("#siteHeader");
  const searchPanel = $("#searchPanel");
  const searchInput = $("#searchInput");
  const mobileMenu = $("#mobileMenu");

  let scrolled = false;
  let searchOpen = false;

  //=======================
  // 2. Preloader & Sale Modal
  //=======================
  const preloader = $("#preloader");
  const saleModal = $("#saleModal");
  const copyBtn = $("#copyPromoCode");

  const openSaleModal = () => {
    if (!saleModal) return;
    saleModal.classList.add("is-open");
    saleModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeSaleModal = () => {
    if (!saleModal) return;
    saleModal.classList.remove("is-open");
    saleModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  if (preloader) {
    document.body.classList.add("no-scroll");

    setTimeout(() => {
      preloader.classList.add("is-hidden");
      document.body.classList.remove("no-scroll");

      setTimeout(openSaleModal, 400);
    }, 1150);
  }

  if (saleModal) {
    $$("[data-close-sale]", saleModal).forEach((el) => {
      el.addEventListener("click", closeSaleModal);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const code = copyBtn.dataset.code;
      navigator.clipboard?.writeText(code);

      const label = copyBtn.querySelector("span");
      const icon = copyBtn.querySelector("i");

      label.textContent = "COPIED!";
      icon.className = "fa-solid fa-check";

      setTimeout(() => {
        label.textContent = code;
        icon.className = "fa-regular fa-copy";
      }, 1800);
    });
  }

  //=======================
  // 3. Announcement marquee (clone)
  //=======================
  ["#marquee", "#brandsMarquee"].forEach((selector) => {
    const el = $(selector);
    if (!el || !el.firstElementChild) return;
    const clone = el.firstElementChild.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    el.appendChild(clone);
  });

  //=======================
  // 4. Header state (transparent on home)
  //=======================
  const renderHeader = () => {
    if (!header) return;
    header.classList.toggle(
      "is-transparent",
      isHome && !scrolled && !searchOpen,
    );
  };

  window.addEventListener(
    "scroll",
    () => {
      scrolled = window.scrollY > 30;
      renderHeader();
    },
    { passive: true },
  );
  scrolled = window.scrollY > 30;
  renderHeader();

  //=======================
  // 5. Static links & Mobile Accordion
  //=======================
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href="#"]');
    if (!link) return;
    e.preventDefault();
  });

  const mobileShopToggle = $("#mobileShopToggle");
  const mobileShopPanel = $("#mobileShopPanel");
  if (mobileShopToggle && mobileShopPanel) {
    mobileShopToggle.addEventListener("click", () => {
      const isExpanded =
        mobileShopToggle.getAttribute("aria-expanded") === "true";
      mobileShopToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileShopPanel.hidden = isExpanded;
    });
  }

  //=======================
  // 6. Cart, Quick Order Modal & Notification
  //=======================
  // --- Cart state & drawer ---
  let cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem("wandaCart"));
    if (Array.isArray(saved)) cart = saved;
  } catch {}

  const orderModal = $("#orderModal");
  const cartDrawer = $("#cartDrawer");
  const toastNotify = $("#toastNotify");
  const toastMessage = $("#toastMessage");
  let toastTimer;

  const showNotification = (msg) => {
    if (!toastNotify) return;
    if (toastMessage) toastMessage.textContent = msg;
    toastNotify.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotify.classList.remove("is-visible");
    }, 3000);
  };

  const saveCart = () => {
    try {
      localStorage.setItem("wandaCart", JSON.stringify(cart));
    } catch {}
    updateCartUI();
  };

  const updateCartUI = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const cartCountEl = $("#cartCount");
    const drawerCountEl = $("#drawerCartCount");
    const itemsContainer = $("#cartItemsContainer");
    const drawerFooter = $("#cartDrawerFooter");
    const subtotalEl = $("#cartSubtotal");

    if (cartCountEl) cartCountEl.textContent = totalItems;
    if (drawerCountEl) drawerCountEl.textContent = totalItems;
    if (subtotalEl) subtotalEl.textContent = `LE ${subtotal}`;

    if (!itemsContainer) return;

    if (cart.length === 0) {
      itemsContainer.innerHTML = `
        <div class="cart-empty">
          <i class="fa-solid fa-bag-shopping"></i>
          <p>Your shopping bag is currently empty.</p>
        </div>
      `;
      if (drawerFooter) drawerFooter.hidden = true;
      return;
    }

    if (drawerFooter) drawerFooter.hidden = false;

    itemsContainer.innerHTML = cart
      .map(
        (item, index) => `
        <div class="cart-item">
          <img class="cart-item__img" src="${item.image}" alt="${item.name}" />
          <div class="cart-item__info">
            <div>
              <div class="cart-item__top">
                <h4 class="cart-item__name">${item.name}</h4>
                <button type="button" class="cart-item__remove" data-remove-index="${index}" aria-label="Remove item">
                  <i class="fa-solid fa-trash-can"></i>
                </button>
              </div>
              <p class="cart-item__meta">${item.bundle ? `${item.bundleSummary}${item.gift ? `<br />Free gift: ${item.gift.name} (${item.gift.size})` : ""}` : `Size: ${item.size} &bull; ${item.colorLabel}`}</p>
            </div>

            <div class="cart-item__bottom">
              <div class="cart-item__qty">
                <button type="button" data-qty-delta="-1" data-item-index="${index}" aria-label="Decrease">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-item-index="${index}" aria-label="Increase">+</button>
              </div>
              <span class="cart-item__price">LE ${item.price * item.qty}</span>
            </div>
          </div>
        </div>
      `,
      )
      .join("");
  };

  const openCartDrawer = () => {
    if (!cartDrawer) return;
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeCartDrawer = () => {
    if (!cartDrawer) return;
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  $("#cartBtn")?.addEventListener("click", openCartDrawer);
  $$("[data-close-cart]").forEach((el) =>
    el.addEventListener("click", closeCartDrawer),
  );

  $("#cartItemsContainer")?.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-index]");
    const qtyBtn = e.target.closest("[data-qty-delta]");

    if (removeBtn) {
      const idx = Number(removeBtn.dataset.removeIndex);
      cart.splice(idx, 1);
      saveCart();
      return;
    }

    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.itemIndex);
      const delta = Number(qtyBtn.dataset.qtyDelta);
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
      }
      saveCart();
    }
  });

  // --- Quick Order Modal ---
  let activeProduct = null;
  let selectedImageIndex = 0;
  let selectedSize = "M";
  let selectedQty = 1;

  const updateOrderModalTotal = () => {
    if (!activeProduct) return;
    const totalEl = $("#orderTotalBtn");
    if (totalEl)
      totalEl.textContent = `LE ${activeProduct.price * selectedQty}`;
  };

  const openOrderModal = (product, initialImageIndex = 0) => {
    if (!orderModal || !product) return;
    activeProduct = product;
    selectedImageIndex = initialImageIndex;
    selectedSize = "M";
    selectedQty = 1;

    $("#orderModalTitle").textContent = product.name;
    $("#orderModalPrice").textContent = `LE ${product.price}`;
    $("#orderModalImg").src =
      product.image[selectedImageIndex] || product.image[0];
    $("#selectedColorLabel").textContent = `Style ${selectedImageIndex + 1}`;
    $("#orderQty").textContent = "1";

    const colorsContainer = $("#orderModalColors");
    colorsContainer.innerHTML = product.image
      .map(
        (img, idx) => `
        <button
          type="button"
          class="modal-color-btn ${idx === selectedImageIndex ? "is-selected" : ""}"
          data-modal-img-idx="${idx}"
          aria-label="Select style ${idx + 1}"
        >
          <img src="${img}" alt="" />
        </button>
      `,
      )
      .join("");

    $$(".size-btn", orderModal).forEach((btn) => {
      btn.classList.toggle("is-selected", btn.dataset.size === "M");
    });

    updateOrderModalTotal();
    orderModal.classList.add("is-open");
    orderModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeOrderModal = () => {
    if (!orderModal) return;
    orderModal.classList.remove("is-open");
    orderModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  $$("[data-close-order]").forEach((el) =>
    el.addEventListener("click", closeOrderModal),
  );

  $("#orderModalColors")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".modal-color-btn");
    if (!btn || !activeProduct) return;

    selectedImageIndex = Number(btn.dataset.modalImgIdx);
    $("#orderModalImg").src = activeProduct.image[selectedImageIndex];
    $("#selectedColorLabel").textContent = `Style ${selectedImageIndex + 1}`;

    $$(".modal-color-btn", orderModal).forEach((b) =>
      b.classList.toggle("is-selected", b === btn),
    );
  });

  $("#orderModalSizes")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".size-btn");
    if (!btn) return;
    selectedSize = btn.dataset.size;
    $$(".size-btn", orderModal).forEach((b) =>
      b.classList.toggle("is-selected", b === btn),
    );
  });

  $("#qtyMinus")?.addEventListener("click", () => {
    if (selectedQty > 1) {
      selectedQty--;
      $("#orderQty").textContent = String(selectedQty);
      updateOrderModalTotal();
    }
  });

  $("#qtyPlus")?.addEventListener("click", () => {
    selectedQty++;
    $("#orderQty").textContent = String(selectedQty);
    updateOrderModalTotal();
  });

  const bumpCart = () => {
    const el = $("#cartCount");
    if (!el) return;
    el.classList.remove("is-bump");
    void el.offsetWidth;
    el.classList.add("is-bump");
  };

  // --- Shared add-to-cart (card button, quick view modal, product page) ---
  const addToCart = (product, { imageIndex = 0, size = "M", qty = 1 } = {}) => {
    const chosenImage = product.image[imageIndex] || product.image[0];
    const colorLabel = `Style ${imageIndex + 1}`;

    const existingItem = cart.find(
      (item) =>
        item.id === product._id &&
        item.size === size &&
        item.image === chosenImage,
    );

    if (existingItem) {
      existingItem.qty += qty;
    } else {
      cart.push({
        id: product._id,
        name: product.name,
        price: product.price,
        image: chosenImage,
        colorLabel,
        size,
        qty,
      });
    }

    saveCart();
    bumpCart();
    showNotification(`"${product.name}" added to your bag!`);
  };

  // A bundle is stored as ONE cart line at the bundle price (qty = number of bundles)
  const addBundleToCart = (item) => {
    cart.push({ ...item, bundle: true, qty: 1 });
    saveCart();
    bumpCart();
    showNotification(`"${item.name}" added to your bag!`);
  };

  $("#confirmAddToCart")?.addEventListener("click", () => {
    if (!activeProduct) return;
    addToCart(activeProduct, {
      imageIndex: selectedImageIndex,
      size: selectedSize,
      qty: selectedQty,
    });
    closeOrderModal();
  });

  updateCartUI();

  //=======================
  // 7. Search (open / close)
  //=======================
  const openSearch = () => {
    searchOpen = true;
    searchPanel.hidden = false;
    searchInput.focus();
    renderHeader();
  };

  const closeSearch = () => {
    searchOpen = false;
    searchPanel.hidden = true;
    renderHeader();
  };

  $("#searchToggle")?.addEventListener("click", () =>
    searchOpen ? closeSearch() : openSearch(),
  );
  $("#searchClose")?.addEventListener("click", closeSearch);
  $("#searchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput?.value.trim();
    if (q && !$("#catalogGrid")) {
      window.location.href = `products.html?search=${encodeURIComponent(q)}`;
    }
  });

  //=======================
  // 8. Mobile menu (open / close)
  //=======================
  const openMenu = () => {
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeMenu = () => {
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  $("#openMenu")?.addEventListener("click", openMenu);
  $$("[data-close-menu]").forEach((el) =>
    el.addEventListener("click", closeMenu),
  );
  $$(
    ".mobile-link:not(.mobile-accordion__btn), .mobile-sublink, .mobile-login",
  ).forEach((el) => el.addEventListener("click", closeMenu));

  //=======================
  // 9. Auth Modal (UI Only)
  //=======================
  const authModal = $("#authModal");
  const authTriggerBtn = $("#authTriggerBtn");
  const mobileAuthTrigger = $("#mobileAuthTrigger");
  const loginForm = $("#loginForm");
  const registerForm = $("#registerForm");

  const switchAuthTab = (tabName) => {
    const isLogin = tabName === "login";
    $$(".auth-tab", authModal).forEach((tab) => {
      const active = tab.dataset.authTab === tabName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (loginForm) loginForm.hidden = !isLogin;
    if (registerForm) registerForm.hidden = isLogin;

    const titleEl = $("#authModalTitle");
    const subEl = $("#authModalSubtitle");
    if (titleEl)
      titleEl.textContent = isLogin ? "Welcome Back" : "Create Account";
    if (subEl)
      subEl.textContent = isLogin
        ? "Sign in to access your bag and faster checkout."
        : "Join WANDA for exclusive drops and easy order tracking.";
  };

  const openAuthModal = (defaultTab = "login") => {
    if (!authModal) return;
    switchAuthTab(defaultTab);
    authModal.classList.add("is-open");
    authModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeAuthModal = () => {
    if (!authModal) return;
    authModal.classList.remove("is-open");
    authModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  $$(".auth-tab", authModal).forEach((tab) => {
    tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
  });

  $$("[data-close-auth]").forEach((el) =>
    el.addEventListener("click", closeAuthModal),
  );

  authTriggerBtn?.addEventListener("click", () => openAuthModal("login"));

  mobileAuthTrigger?.addEventListener("click", (e) => {
    e.preventDefault();
    closeMenu();
    openAuthModal("login");
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    loginForm.reset();
    closeAuthModal();
    showNotification("Signed in successfully!");
  });

  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    registerForm.reset();
    closeAuthModal();
    showNotification("Account created successfully!");
  });

  // --- Global Escape key handler ---
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (mobileMenu?.classList.contains("open")) closeMenu();
    if (searchOpen) closeSearch();
    if (saleModal?.classList.contains("is-open")) closeSaleModal();
    if (orderModal?.classList.contains("is-open")) closeOrderModal();
    if (cartDrawer?.classList.contains("is-open")) closeCartDrawer();
    if (authModal?.classList.contains("is-open")) closeAuthModal();
  });

  //=======================
  // 10. Promo Banner Slider
  //=======================
  (() => {
    const track = document.getElementById("promoTrack");
    const dots = document.querySelectorAll(".promo-dot");

    if (!track || dots.length === 0) return;

    let currentIndex = 0;
    const slideCount = dots.length;

    const goToSlide = (index) => {
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const index = Number(dot.dataset.index);
        goToSlide(index);
        resetTimer();
      });
    });

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % slideCount;
      goToSlide(currentIndex);
    };

    let timer = setInterval(nextSlide, 4500);

    const resetTimer = () => {
      clearInterval(timer);
      timer = setInterval(nextSlide, 4500);
    };
  })();

  //=======================
  // 11. Products Rendering (Home & Catalog Filter)
  //=======================
  const products = window.WANDA_PRODUCTS || [];

  const createProductCard = (product) => {
    const maxVisible = 2;
    const hasMultipleImages = product.image.length > 1;
    const primaryImg = product.image[0];
    const secondaryImg = hasMultipleImages ? product.image[1] : primaryImg;

    const visibleImages = product.image.slice(0, maxVisible);
    const remainingCount = product.image.length - maxVisible;

    const badgeList = [];
    if (product.badge) {
      badgeList.push(
        `<span class="product-badge product-badge--${String(product.badge).toLowerCase().replace(/\s+/g, "-")}">${product.badge}</span>`,
      );
    } else if (product.oldPrice > product.price) {
      const pct = Math.round((1 - product.price / product.oldPrice) * 100);
      badgeList.push(
        `<span class="product-badge product-badge--sale">-${pct}%</span>`,
      );
    }
    if (product.bundle) {
      badgeList.push(
        `<span class="product-badge product-badge--bundle">${product.bundle.badge || "Bundle"}</span>`,
      );
    }

    return `
      <article class="product-card" data-product-id="${product._id}">
        <div class="product-card__image-wrap">
          ${badgeList.length ? `<div class="product-badges">${badgeList.join("")}</div>` : ""}
          <a class="product-card__link" href="product.html?id=${product._id}" aria-label="View ${product.name}">
            <img
              class="product-card__image product-card__image--primary"
              src="${primaryImg}"
              alt="${product.name}"
              loading="lazy"
            />
            <img
              class="product-card__image product-card__image--secondary"
              src="${secondaryImg}"
              alt="${product.name} alternate view"
              loading="lazy"
            />
          </a>
          <button class="product-card__quick-view" type="button" data-action="quick-view" aria-label="Quick view ${product.name}">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>

        <h3 class="product-card__name" title="${product.name}"><a href="product.html?id=${product._id}">${product.name}</a></h3>

        <p class="product-card__price">
          <span class="product-card__current-price">LE ${product.price}</span>
          ${product.oldPrice > product.price ? `<s class="product-card__old-price">LE ${product.oldPrice}</s>` : ""}
        </p>

        <div class="product-card__colors" data-expanded="false" aria-label="Product images">
          ${visibleImages
            .map(
              (image, index) => `
                <button
                  class="product-card__color ${index === 0 ? "is-selected" : ""}"
                  type="button"
                  data-image-index="${index}"
                  aria-label="Show image ${index + 1}"
                  aria-pressed="${index === 0}"
                >
                  <img src="${image}" alt="" loading="lazy" />
                </button>
              `,
            )
            .join("")}

          ${
            remainingCount > 0
              ? `
                <button
                  class="product-card__more-colors"
                  type="button"
                  data-action="show-more"
                  aria-label="Show ${remainingCount} more images"
                >
                  +${remainingCount}
                </button>
              `
              : ""
          }
        </div>

        <button class="product-card__add-to-cart" type="button">
          Add To Cart
        </button>
      </article>
    `;
  };

  // --- Home Page Grids ---
  const bestSellersGrid = $(".best-sellers__grid");
  const newArrivalsGrid = $(".new-arrivals__grid");
  const relatedGrid = $("#relatedGrid");

  if (bestSellersGrid) {
    bestSellersGrid.innerHTML = products
      .filter((p) => p.bestseller)
      .map(createProductCard)
      .join("");
  }

  if (newArrivalsGrid) {
    newArrivalsGrid.innerHTML = products.map(createProductCard).join("");
  }

  const prevBtn = $(".best-sellers__arrow--left");
  const nextBtn = $(".best-sellers__arrow--right");

  if (bestSellersGrid && prevBtn && nextBtn) {
    const scrollProducts = (direction) => {
      const card = bestSellersGrid.querySelector(".product-card");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(bestSellersGrid).columnGap) || 0;
      const distance = card.getBoundingClientRect().width + gap;
      bestSellersGrid.scrollBy({
        left: direction * distance,
        behavior: "smooth",
      });
    };

    prevBtn.addEventListener("click", () => scrollProducts(-1));
    nextBtn.addEventListener("click", () => scrollProducts(1));
  }

  // --- Catalog Page (products.html) Filter & Sort Logic ---
  const catalogGrid = $("#catalogGrid");
  const catalogTitle = $("#catalogTitle");
  const catalogCount = $("#catalogCount");
  const sortSelect = $("#sortSelect");

  if (catalogGrid) {
    const params = new URLSearchParams(window.location.search);
    let currentCategory = (params.get("category") || "all").toLowerCase();
    let currentBrand = (params.get("brand") || "all").toLowerCase();
    let currentSearch = (params.get("search") || "").toLowerCase();
    let currentSort = "featured";

    if (currentSearch && searchInput) {
      searchInput.value = currentSearch;
    }

    const categoryLabels = {
      all: "ALL PRODUCTS",
      hoodies: "HOODIES",
      "t-shirts": "T-SHIRTS & SHIRTS",
      jackets: "JACKETS",
      pullover: "PULLOVERS",
      pants: "PANTS",
      shoes: "SHOES",
      bags: "BAGS",
      accessories: "ACCESSORIES",
    };

    // --- Circles strip (categories <-> brands) ---
    const shopStripRow = $("#shopStripRow");
    const shopStripTitle = $("#shopStripTitle");
    const catalogCrumbs = $("#catalogCrumbs");
    const catalogSidebar = $("#catalogSidebar");
    const sidebarCategories = $("#sidebarCategories");
    const sidebarBrands = $("#sidebarBrands");
    const sidebarSearch = $("#sidebarSearch");
    const sidebarSearchForm = $("#sidebarSearchForm");
    const filterToggle = $("#filterToggle");
    let lastStripMode = "";

    const categoryNames = {
      hoodies: "Hoodies",
      "t-shirts": "T-Shirts & Shirts",
      jackets: "Jackets",
      pullover: "Pullovers",
      pants: "Pants",
      shoes: "Shoes",
      bags: "Bags",
      accessories: "Accessories",
    };

    const categoryIcons = {
      hoodies: "fa-shirt",
      "t-shirts": "fa-shirt",
      jackets: "fa-shirt",
      pullover: "fa-shirt",
      pants: "fa-shirt",
      shoes: "fa-shoe-prints",
      bags: "fa-bag-shopping",
      accessories: "fa-glasses",
    };

    const categoryImages = {
      hoodies: "./assets/c1.webp",
      "t-shirts": "./assets/c3.webp",
      jackets: "./assets/c4.webp",
      pullover: "./assets/c5.webp",
      pants: "./assets/c6.webp",
      shoes: "./assets/c2.webp",
      bags: "./assets/c7.webp",
      accessories: "./assets/c8.webp",
    };

    const brandLogos = {
      nike: "./assets/brands/nike.png",
      adidas: "./assets/brands/adidas.png",
      puma: "./assets/brands/puma.png",
      zara: "./assets/brands/zara.png",
      "new balance": "./assets/brands/new-balance.png",
      "the north face": "./assets/brands/the-north-face.png",
      converse: "./assets/brands/converse.png",
    };

    const titleCase = (str) => str.replace(/\b\w/g, (c) => c.toUpperCase());

    const brandsOfCategory = (cat) => {
      const seen = [];
      products.forEach((p) => {
        if ((p.category || "").toLowerCase() !== cat) return;
        const b = (p.brand || "").toLowerCase();
        if (b && !seen.includes(b)) seen.push(b);
      });
      return seen;
    };

    const circleHTML = ({ kind, value, label, active, disc }) => `
      <button type="button" class="shop-circle${active ? " is-active" : ""}"
        data-kind="${kind}" data-value="${value}" aria-pressed="${active}">
        <span class="shop-circle__disc">${disc}</span>
        <span class="shop-circle__label">${label}</span>
      </button>`;

    const renderStrip = () => {
      if (!shopStripRow) return;
      const mode = currentCategory === "all" ? "categories" : "brands";
      let html = "";

      if (mode === "categories") {
        if (shopStripTitle) shopStripTitle.textContent = "Categories";
        html += circleHTML({
          kind: "cat",
          value: "all",
          label: "All",
          active: true,
          disc: `<span class="shop-circle__all">All</span>`,
        });
        Object.keys(categoryNames).forEach((cat) => {
          const sample = products.find(
            (p) => (p.category || "").toLowerCase() === cat,
          );
          const img =
            categoryImages[cat] || (sample && sample.image && sample.image[0]);
          html += circleHTML({
            kind: "cat",
            value: cat,
            label: categoryNames[cat],
            active: false,
            disc: img
              ? `<img class="shop-circle__img" src="${img}" alt="${categoryNames[cat]}" />`
              : `<i class="fa-solid ${categoryIcons[cat] || "fa-shirt"}"></i>`,
          });
        });
      } else {
        if (shopStripTitle) {
          shopStripTitle.textContent = `Brands — ${categoryNames[currentCategory] || currentCategory}`;
        }
        html += circleHTML({
          kind: "brand",
          value: "all",
          label: "All Brands",
          active: currentBrand === "all",
          disc: `<span class="shop-circle__all">All<br />Brands</span>`,
        });
        brandsOfCategory(currentCategory).forEach((b) => {
          const name = titleCase(b);
          const logo = brandLogos[b];
          html += circleHTML({
            kind: "brand",
            value: b,
            label: name,
            active: currentBrand === b,
            disc: logo
              ? `<img class="shop-circle__logo" src="${logo}" alt="${name}"
                  onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'shop-circle__text',textContent:this.alt}))" />`
              : `<span class="shop-circle__text">${name}</span>`,
          });
        });
      }

      shopStripRow.innerHTML = html;
      if (lastStripMode !== mode) {
        shopStripRow.scrollLeft = 0;
        lastStripMode = mode;
      }
    };

    const renderCrumbs = () => {
      if (!catalogCrumbs) return;
      const trail = [{ label: "Shop", cat: "all", brand: "all" }];
      if (currentCategory !== "all") {
        trail.push({
          label: categoryNames[currentCategory] || titleCase(currentCategory),
          cat: currentCategory,
          brand: "all",
        });
      }
      if (currentBrand !== "all") {
        trail.push({
          label: titleCase(currentBrand),
          cat: currentCategory,
          brand: currentBrand,
        });
      }
      catalogCrumbs.innerHTML = trail
        .map((step, i) => {
          const isLast = i === trail.length - 1;
          const sep =
            i > 0
              ? `<i class="fa-solid fa-chevron-right catalog-crumbs__sep" aria-hidden="true"></i>`
              : "";
          const item = isLast
            ? `<span class="catalog-crumbs__current" aria-current="page">${step.label}</span>`
            : `<button type="button" class="catalog-crumbs__link" data-cat="${step.cat}" data-brand="${step.brand}">${step.label}</button>`;
          return sep + item;
        })
        .join("");
    };

    const sidebarItem = ({
      kind,
      value,
      label,
      count,
      active,
      back,
      child,
    }) => `
      <li>
        <button type="button"
          class="sidebar-link${active ? " is-active" : ""}${back ? " is-back" : ""}${child ? " is-child" : ""}"
          data-kind="${kind}" data-value="${value}">
          ${back ? `<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>` : ""}
          <span class="sidebar-link__label">${label}</span>
          ${count != null ? `<span class="sidebar-link__count">${count}</span>` : ""}
        </button>
      </li>`;

    const productBrand = (p) => (p.brand || "").toLowerCase();
    const productCat = (p) => (p.category || "").toLowerCase();

    const renderSidebar = () => {
      if (sidebarCategories) {
        let html = sidebarItem({
          kind: "cat",
          value: "all",
          label: "All Categories",
          count: products.length,
          active: currentCategory === "all",
        });
        Object.keys(categoryNames).forEach((cat) => {
          html += sidebarItem({
            kind: "cat",
            value: cat,
            label: categoryNames[cat],
            count: products.filter((p) => productCat(p) === cat).length,
            active: currentCategory === cat,
          });
        });
        sidebarCategories.innerHTML = html;
      }

      if (sidebarBrands) {
        const pool = products.filter(
          (p) => currentCategory === "all" || productCat(p) === currentCategory,
        );
        const brands = [];
        pool.forEach((p) => {
          const b = productBrand(p);
          if (b && !brands.includes(b)) brands.push(b);
        });

        let html = sidebarItem({
          kind: "brand",
          value: "all",
          label: "All Brands",
          count: pool.length,
          active: currentBrand === "all",
        });
        brands.forEach((b) => {
          html += sidebarItem({
            kind: "brand",
            value: b,
            label: titleCase(b),
            count: pool.filter((p) => productBrand(p) === b).length,
            active: currentBrand === b,
          });
        });
        sidebarBrands.innerHTML = html;
      }

      if (sidebarSearch && document.activeElement !== sidebarSearch) {
        sidebarSearch.value = currentSearch;
      }
    };

    const onCategoryChange = () => {
      if (
        currentCategory !== "all" &&
        currentBrand !== "all" &&
        !brandsOfCategory(currentCategory).includes(currentBrand)
      ) {
        currentBrand = "all";
      }
    };

    const syncUrl = () => {
      const url = new URL(window.location.href);
      if (currentCategory === "all") url.searchParams.delete("category");
      else url.searchParams.set("category", currentCategory);

      if (currentBrand === "all") url.searchParams.delete("brand");
      else url.searchParams.set("brand", currentBrand);

      if (!currentSearch) url.searchParams.delete("search");
      window.history.replaceState({}, "", url);
    };

    const renderCatalog = () => {
      let filtered = [...products];

      if (currentCategory !== "all") {
        filtered = filtered.filter(
          (p) => (p.category || "").toLowerCase() === currentCategory,
        );
      }

      if (currentBrand !== "all") {
        filtered = filtered.filter(
          (p) => (p.brand || "").toLowerCase() === currentBrand,
        );
      }

      if (currentSearch) {
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(currentSearch) ||
            (p.brand || "").toLowerCase().includes(currentSearch),
        );
      }

      if (currentSort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (currentSort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
      }

      if (catalogTitle) {
        if (currentBrand !== "all" && currentCategory === "all") {
          catalogTitle.textContent = currentBrand.toUpperCase();
        } else if (currentBrand !== "all" && currentCategory !== "all") {
          catalogTitle.textContent = `${currentBrand.toUpperCase()} — ${categoryLabels[currentCategory] || currentCategory.toUpperCase()}`;
        } else {
          catalogTitle.textContent =
            categoryLabels[currentCategory] || currentCategory.toUpperCase();
        }
      }

      if (catalogCount) {
        catalogCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
      }

      renderStrip();
      renderCrumbs();
      renderSidebar();

      if (filtered.length === 0) {
        catalogGrid.innerHTML = `
          <div class="catalog-empty">
            <p>No products found matching this filter yet. Check back soon!</p>
          </div>
        `;
        return;
      }

      catalogGrid.innerHTML = filtered.map(createProductCard).join("");
    };

    catalogCrumbs?.addEventListener("click", (e) => {
      const link = e.target.closest(".catalog-crumbs__link");
      if (!link) return;
      currentCategory = link.dataset.cat;
      currentBrand = link.dataset.brand;
      currentSearch = "";
      if (searchInput) searchInput.value = "";
      syncUrl();
      renderCatalog();
    });

    const applyFilter = (kind, value) => {
      if (kind === "cat") {
        currentCategory = value;
        onCategoryChange();
      } else {
        currentBrand = value;
      }
      currentSearch = "";
      if (searchInput) searchInput.value = "";
      syncUrl();
      renderCatalog();
    };

    shopStripRow?.addEventListener("click", (e) => {
      const btn = e.target.closest(".shop-circle");
      if (!btn) return;
      applyFilter(btn.dataset.kind, btn.dataset.value);
    });

    [sidebarCategories, sidebarBrands].forEach((list) => {
      list?.addEventListener("click", (e) => {
        const btn = e.target.closest(".sidebar-link");
        if (!btn) return;
        applyFilter(btn.dataset.kind, btn.dataset.value);
      });
    });

    sidebarSearch?.addEventListener("input", (e) => {
      currentSearch = e.target.value.trim().toLowerCase();
      if (searchInput) searchInput.value = e.target.value;
      renderCatalog();
    });

    sidebarSearchForm?.addEventListener("submit", (e) => e.preventDefault());

    filterToggle?.addEventListener("click", () => {
      const open = catalogSidebar.classList.toggle("is-open");
      filterToggle.setAttribute("aria-expanded", String(open));
    });

    sortSelect?.addEventListener("change", (e) => {
      currentSort = e.target.value;
      renderCatalog();
    });

    searchInput?.addEventListener("input", (e) => {
      currentSearch = e.target.value.trim().toLowerCase();
      renderCatalog();
    });

    renderCatalog();
  }

  // --- Shared Product Card Interactions (Home & Catalog) ---
  [bestSellersGrid, newArrivalsGrid, catalogGrid, relatedGrid].forEach(
    (grid) => {
      if (!grid) return;

      grid.addEventListener("click", (event) => {
        const card = event.target.closest(".product-card");
        if (!card) return;

        const productId = card.dataset.productId;
        const product = products.find((item) => item._id === productId);
        if (!product) return;

        const selectedThumb = card.querySelector(
          ".product-card__color.is-selected",
        );
        const initialIdx = selectedThumb
          ? Number(selectedThumb.dataset.imageIndex)
          : 0;

        // Eye button -> quick view popup
        if (event.target.closest("[data-action='quick-view']")) {
          openOrderModal(product, initialIdx);
          return;
        }

        // Add To Cart -> adds directly (size M, qty 1, selected style)
        if (event.target.closest(".product-card__add-to-cart")) {
          addToCart(product, { imageIndex: initialIdx });
          return;
        }

        const moreBtn = event.target.closest("[data-action='show-more']");
        const lessBtn = event.target.closest("[data-action='show-less']");
        const imageButton = event.target.closest(".product-card__color");
        const colorOptions = card.querySelector(".product-card__colors");

        if (moreBtn) {
          colorOptions.innerHTML =
            product.image
              .map(
                (image, index) => `
              <button
                class="product-card__color ${index === 0 ? "is-selected" : ""}"
                type="button"
                data-image-index="${index}"
                aria-label="Show image ${index + 1}"
                aria-pressed="${index === 0}"
              >
                <img src="${image}" alt="" loading="lazy" />
              </button>
            `,
              )
              .join("") +
            `
            <button
              class="product-card__less-colors"
              type="button"
              data-action="show-less"
              aria-label="Show less images"
            >
              Show Less
            </button>
          `;
          return;
        }

        if (lessBtn) {
          const visibleImages = product.image.slice(0, 2);
          const remainingCount = product.image.length - 2;

          colorOptions.innerHTML =
            visibleImages
              .map(
                (image, index) => `
              <button
                class="product-card__color ${index === 0 ? "is-selected" : ""}"
                type="button"
                data-image-index="${index}"
                aria-label="Show image ${index + 1}"
                aria-pressed="${index === 0}"
              >
                <img src="${image}" alt="" loading="lazy" />
              </button>
            `,
              )
              .join("") +
            `
            <button
              class="product-card__more-colors"
              type="button"
              data-action="show-more"
              aria-label="Show ${remainingCount} more images"
            >
              +${remainingCount}
            </button>
          `;
          return;
        }

        if (!imageButton) return;

        const imageIndex = Number(imageButton.dataset.imageIndex);
        const primaryImgEl = card.querySelector(
          ".product-card__image--primary",
        );
        const secondaryImgEl = card.querySelector(
          ".product-card__image--secondary",
        );

        if (primaryImgEl && product.image[imageIndex]) {
          primaryImgEl.src = product.image[imageIndex];
        }

        if (secondaryImgEl) {
          const nextImg = product.image[imageIndex + 1] || product.image[0];
          secondaryImgEl.src = nextImg;
        }

        card.querySelectorAll(".product-card__color").forEach((button) => {
          const selected = button === imageButton;
          button.classList.toggle("is-selected", selected);
          button.setAttribute("aria-pressed", String(selected));
        });
      });
    },
  );

  //=======================
  // 16. Product Page (product.html?id=...)
  //=======================
  const productPage = $("#productPage");

  if (productPage) {
    const esc = (v) =>
      String(v).replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );

    const pid = new URLSearchParams(window.location.search).get("id");
    const product = products.find((p) => p._id === pid);

    if (!product) {
      productPage.innerHTML = `
        <div class="container pp-missing">
          <h1>Product not found</h1>
          <p>This product doesn't exist or was removed.</p>
          <a class="pp-btn" href="products.html">Back to shop</a>
        </div>`;
      $(".pp-related")?.setAttribute("hidden", "");
    } else {
      document.title = `WANDA — ${product.name}`;

      let imgIdx = 0;
      let size = "M";
      let qty = 1;

      const catName = titleCaseSafe(product.category);
      function titleCaseSafe(str) {
        return String(str || "").replace(/\b\w/g, (c) => c.toUpperCase());
      }
      const brandName = titleCaseSafe(product.brand);

      // Optional fields in products-data.js: description, details[], video
      const shortDesc =
        product.shortDescription ||
        `${product.name} by ${brandName}. Designed for everyday comfort with a clean, easy fit.`;
      const longDesc =
        product.description ||
        `The ${product.name.toLowerCase()} from ${brandName} is built to be worn on repeat. Soft, breathable fabric, careful stitching and a relaxed silhouette make it easy to style for work, weekends or anything in between. Machine wash cold and dry flat to keep the shape and color.`;
      const details = product.details || [
        `Brand: ${brandName}`,
        `Category: ${catName}`,
        "Fabric: soft breathable cotton blend",
        "Care: machine wash cold, do not bleach",
      ];

      // ---------- Reviews storage ----------
      const reviewsKey = `wandaReviews_${product._id}`;
      const loadReviews = () => {
        try {
          const r = JSON.parse(localStorage.getItem(reviewsKey));
          return Array.isArray(r) ? r : [];
        } catch {
          return [];
        }
      };
      const saveReviews = (list) => {
        try {
          localStorage.setItem(reviewsKey, JSON.stringify(list));
        } catch {}
      };
      const stars = (n) =>
        [1, 2, 3, 4, 5]
          .map(
            (i) =>
              `<i class="fa-${i <= Math.round(n) ? "solid" : "regular"} fa-star" aria-hidden="true"></i>`,
          )
          .join("");

      // ---------- Urgency: countdown, stock, viewers ----------
      const offerEndTs = product.offerEnds
        ? new Date(product.offerEnds).getTime()
        : NaN;
      const hasStock = Number.isFinite(product.stock) && product.stock > 0;
      const maxQty = hasStock ? product.stock : Infinity;
      const viewers =
        product.viewers ?? 8 + (((Number(product._id) || 1) * 7) % 17);
      const cdBox = (id, label) =>
        `<div class="pp-cd__box"><span class="pp-cd__num" id="${id}">00</span><span class="pp-cd__lbl">${label}</span></div>`;

      const urgencyHTML = `
        <div class="pp-urgency">
          ${
            Number.isFinite(offerEndTs)
              ? `
          <div class="pp-cd" id="ppCountdown">
            <span class="pp-cd__title"><i class="fa-regular fa-clock" aria-hidden="true"></i> Offer ends in</span>
            <div class="pp-cd__boxes" role="timer" aria-live="off">
              ${cdBox("cdD", "Days")}<span class="pp-cd__sep">:</span>${cdBox("cdH", "Hours")}<span class="pp-cd__sep">:</span>${cdBox("cdM", "Min")}<span class="pp-cd__sep">:</span>${cdBox("cdS", "Sec")}
            </div>
          </div>`
              : ""
          }
          ${
            hasStock
              ? `
          <div class="pp-stock${product.stock <= 3 ? " is-critical" : ""}">
            <span class="pp-stock__text"><i class="fa-solid fa-fire-flame-curved" aria-hidden="true"></i> ${product.stock <= 10 ? `Only <b>${product.stock}</b> left in stock` : "In stock"}</span>
            <div class="pp-stock__bar"><span style="width:${Math.min(100, product.stock * 10)}%"></span></div>
          </div>`
              : ""
          }
          <p class="pp-viewers"><span class="pp-viewers__dot" aria-hidden="true"></span><b>${viewers}</b> people are viewing this right now</p>
        </div>`;

      // ---------- Badges + bundle markup ----------
      const badgesHTML = [
        product.badge
          ? `<span class="product-badge product-badge--${String(product.badge).toLowerCase().replace(/\s+/g, "-")}">${esc(product.badge)}</span>`
          : "",
        product.bundle
          ? `<span class="product-badge product-badge--bundle">${esc(product.bundle.badge || "Bundle")}</span>`
          : "",
      ].join("");

      const bundle = product.bundle || null;
      const bQty = bundle ? bundle.qty || 2 : 0;
      const gifts = bundle
        ? (bundle.giftIds || [])
            .map((id) => products.find((p) => p._id === id))
            .filter(Boolean)
        : [];
      const sizeOptions = (sel) =>
        ["S", "M", "L", "XL"]
          .map(
            (z) =>
              `<option value="${z}"${z === sel ? " selected" : ""}>${z}</option>`,
          )
          .join("");

      const bundleHTML = bundle
        ? `
        <div class="pp-bundle bp" id="ppBundle">
          <div class="bp-head">
            <span class="bp-tag">Bundle offer</span>
            <strong class="bp-title">Buy ${bQty} for LE ${bundle.price}${gifts.length ? " + free gift" : ""}</strong>
            <span class="bp-save"><s>LE ${product.price * bQty}</s> Save LE ${product.price * bQty - bundle.price}</span>
          </div>
          <div class="bp-progress" aria-hidden="true"><span id="bpBar"></span></div>
          <div class="bp-slots" id="bpSlots"></div>
          <div class="bp-panel-wrap" id="bpPanel" aria-live="polite"></div>
          <div class="bp-foot" id="bpFoot"></div>
        </div>`
        : "";

      productPage.innerHTML = `
        <div class="container">
          <nav class="pp-crumbs" aria-label="Breadcrumb">
            <a href="products.html">Shop</a>
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            <a href="products.html?category=${encodeURIComponent(product.category)}">${esc(catName)}</a>
            <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            <span aria-current="page">${esc(product.name)}</span>
          </nav>

          <section class="pp-top">
            <!-- Gallery (left) -->
            <div class="pp-gallery">
              <div class="pp-thumbs" id="ppThumbs" role="tablist" aria-label="Product images">
                ${product.image
                  .map(
                    (img, i) => `
                  <button type="button" class="pp-thumb${i === 0 ? " is-active" : ""}" data-idx="${i}" aria-label="Show image ${i + 1}" aria-selected="${i === 0}">
                    <img src="${img}" alt="" loading="lazy" />
                  </button>`,
                  )
                  .join("")}
              </div>
              <div class="pp-stage" id="ppStage">
                <img id="ppMainImg" src="${product.image[0]}" alt="${esc(product.name)}" />
                ${
                  product.image.length > 1
                    ? `
                  <button type="button" class="pp-arrow pp-arrow--prev" id="ppPrev" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>
                  <button type="button" class="pp-arrow pp-arrow--next" id="ppNext" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>
                  <span class="pp-counter" id="ppCounter">1 / ${product.image.length}</span>`
                    : ""
                }
              </div>
            </div>

            <!-- Info (right) -->
            <div class="pp-info">
              <p class="pp-brand">${esc(brandName)}</p>
              <h1 class="pp-title">${esc(product.name)}</h1>
              <a class="pp-rating" href="#reviews" id="ppRatingLink"></a>
              ${badgesHTML ? `<div class="pp-badges">${badgesHTML}</div>` : ""}
              <p class="pp-price">LE ${product.price}${product.oldPrice > product.price ? ` <s>LE ${product.oldPrice}</s>` : ""}</p>
              ${urgencyHTML}
              <p class="pp-short">${esc(shortDesc)}</p>

              ${
                product.image.length > 1
                  ? `
              <div class="pp-group">
                <span class="pp-label">Style: <strong id="ppStyleLabel">Style 1</strong></span>
                <div class="pp-styles" id="ppStyles">
                  ${product.image
                    .map(
                      (img, i) => `
                    <button type="button" class="modal-color-btn${i === 0 ? " is-selected" : ""}" data-idx="${i}" aria-label="Select style ${i + 1}">
                      <img src="${img}" alt="" />
                    </button>`,
                    )
                    .join("")}
                </div>
              </div>`
                  : ""
              }

              <div class="pp-group">
                <span class="pp-label">Size</span>
                <div class="order-modal__sizes" id="ppSizes">
                  ${["S", "M", "L", "XL"]
                    .map(
                      (sz) =>
                        `<button type="button" class="size-btn${sz === "M" ? " is-selected" : ""}" data-size="${sz}">${sz}</button>`,
                    )
                    .join("")}
                </div>
              </div>

              <div class="pp-group">
                <span class="pp-label">Quantity</span>
                <div class="qty-selector">
                  <button type="button" class="qty-btn" id="ppQtyMinus" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
                  <span class="qty-value" id="ppQty">1</span>
                  <button type="button" class="qty-btn" id="ppQtyPlus" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
                </div>
              </div>

              <div class="pp-add-wrap">
                <button type="button" class="order-modal__submit pp-add" id="ppAdd">
                  <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
                  Add To Bag — <span id="ppTotal">LE ${product.price}</span>
                </button>
              </div>

              ${bundleHTML}

              <ul class="pp-details">
                ${details.map((d) => `<li>${esc(d)}</li>`).join("")}
              </ul>
            </div>
          </section>

          <!-- Video + Description (side by side) -->
          <section class="pp-section pp-media${product.videoOrientation === "portrait" ? " is-portrait" : ""}" id="ppMedia">
            <div class="pp-media__grid">
              <div class="pp-media__video">
                <div class="pp-video__frame" id="ppVideoFrame">
                  <video controls preload="metadata" playsinline poster="${product.image[0]}" id="ppVideo">
                    <source src="${esc(product.video || `./assets/videos/product-${product._id}.mp4`)}" type="video/mp4" />
                  </video>
                </div>
              </div>
              <div class="pp-media__text pp-desc">
                <h2 class="pp-h2">Description</h2>
                <p>${esc(longDesc)}</p>
              </div>
            </div>
          </section>

          <!-- Reviews -->
          <section class="pp-section pp-reviews" id="reviews">
            <h2 class="pp-h2">Customer reviews</h2>
            <div class="pp-reviews__grid">
              <div class="pp-reviews__summary" id="ppReviewSummary"></div>

              <form class="pp-review-form" id="ppReviewForm" novalidate>
                <h3>Write a review</h3>
                <div class="pp-stars-input" id="ppStarsInput" role="radiogroup" aria-label="Your rating">
                  ${[1, 2, 3, 4, 5]
                    .map(
                      (i) =>
                        `<button type="button" role="radio" aria-checked="false" aria-label="${i} star${i > 1 ? "s" : ""}" data-star="${i}"><i class="fa-regular fa-star"></i></button>`,
                    )
                    .join("")}
                </div>
                <div class="auth-field">
                  <label for="ppReviewName">Your name</label>
                  <input id="ppReviewName" type="text" maxlength="40" placeholder="Ahmed Mohamed" required />
                </div>
                <div class="auth-field">
                  <label for="ppReviewText">Your review</label>
                  <textarea id="ppReviewText" rows="4" maxlength="600" placeholder="How was the fit and quality?" required></textarea>
                </div>
                <p class="pp-form-error" id="ppReviewError" role="alert" hidden></p>
                <button type="submit" class="auth-submit">Submit review</button>
              </form>
            </div>
            <div class="pp-review-list" id="ppReviewList"></div>
          </section>
        </div>
      `;

      // ---------- Gallery ----------
      const mainImg = $("#ppMainImg");
      const counter = $("#ppCounter");
      const setImage = (i) => {
        const n = product.image.length;
        imgIdx = (i + n) % n;
        mainImg.src = product.image[imgIdx];
        mainImg.classList.remove("pp-swap");
        void mainImg.offsetWidth;
        mainImg.classList.add("pp-swap");
        if (counter) counter.textContent = `${imgIdx + 1} / ${n}`;
        $$(".pp-thumb").forEach((t, k) => {
          t.classList.toggle("is-active", k === imgIdx);
          t.setAttribute("aria-selected", String(k === imgIdx));
        });
        $$("#ppStyles .modal-color-btn").forEach((b, k) =>
          b.classList.toggle("is-selected", k === imgIdx),
        );
        const lbl = $("#ppStyleLabel");
        if (lbl) lbl.textContent = `Style ${imgIdx + 1}`;
      };

      $("#ppThumbs")?.addEventListener("click", (e) => {
        const b = e.target.closest(".pp-thumb");
        if (b) setImage(Number(b.dataset.idx));
      });
      $("#ppStyles")?.addEventListener("click", (e) => {
        const b = e.target.closest(".modal-color-btn");
        if (b) setImage(Number(b.dataset.idx));
      });
      $("#ppPrev")?.addEventListener("click", () => setImage(imgIdx - 1));
      $("#ppNext")?.addEventListener("click", () => setImage(imgIdx + 1));

      // swipe on touch screens
      let touchX = null;
      const stage = $("#ppStage");
      stage?.addEventListener(
        "touchstart",
        (e) => (touchX = e.touches[0].clientX),
        { passive: true },
      );
      stage?.addEventListener("touchend", (e) => {
        if (touchX === null || product.image.length < 2) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 40) setImage(imgIdx + (dx < 0 ? 1 : -1));
        touchX = null;
      });
      // hover zoom (mouse devices only)
      if (stage && window.matchMedia("(hover: hover)").matches) {
        stage.addEventListener("mousemove", (e) => {
          const r = stage.getBoundingClientRect();
          mainImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
          stage.classList.add("is-zoom");
        });
        stage.addEventListener("mouseleave", () =>
          stage.classList.remove("is-zoom"),
        );
      }
      document.addEventListener("keydown", (e) => {
        if (product.image.length < 2) return;
        if (e.target.closest("input, textarea, select")) return;
        if (e.key === "ArrowLeft") setImage(imgIdx - 1);
        if (e.key === "ArrowRight") setImage(imgIdx + 1);
      });

      // ---------- Size / qty / add ----------
      const updateTotal = () => {
        $("#ppQty").textContent = String(qty);
        $("#ppTotal").textContent = `LE ${product.price * qty}`;
      };
      $("#ppSizes")?.addEventListener("click", (e) => {
        const b = e.target.closest(".size-btn");
        if (!b) return;
        size = b.dataset.size;
        $$("#ppSizes .size-btn").forEach((x) =>
          x.classList.toggle("is-selected", x === b),
        );
      });
      $("#ppQtyMinus")?.addEventListener("click", () => {
        if (qty > 1) {
          qty--;
          updateTotal();
        }
      });
      $("#ppQtyPlus")?.addEventListener("click", () => {
        if (qty >= maxQty) {
          showNotification(`Only ${maxQty} left in stock.`);
          return;
        }
        qty++;
        updateTotal();
      });
      $("#ppAdd")?.addEventListener("click", () => {
        addToCart(product, { imageIndex: imgIdx, size, qty });
        openCartDrawer();
      });

      // ---------- Bundle logic (step by step) ----------
      if (bundle) {
        const pieces = Array.from({ length: bQty }, () => ({
          size: "M",
          idx: 0,
        }));
        const hasGift = gifts.length > 0;
        const stepCount = bQty + (hasGift ? 1 : 0);
        let gift = gifts[0] || null;
        let giftSize = "M";
        let giftIdx = 0;
        let step = 0;

        const root = $("#ppBundle");
        const slotsEl = $("#bpSlots");
        const panelEl = $("#bpPanel");
        const footEl = $("#bpFoot");
        const barEl = $("#bpBar");

        const sizeBtns = (sel) =>
          ["S", "M", "L", "XL"]
            .map(
              (z) =>
                `<button type="button" class="size-btn${z === sel ? " is-selected" : ""}" data-size="${z}">${z}</button>`,
            )
            .join("");

        const styleBtns = (p, sel) =>
          p.image
            .map(
              (img, i) => `
            <button type="button" class="bp-style${i === sel ? " is-selected" : ""}" data-idx="${i}" aria-label="Style ${i + 1}">
              <img src="${img}" alt="" />
              <i class="fa-solid fa-check bp-check" aria-hidden="true"></i>
            </button>`,
            )
            .join("");

        const renderSlots = () => {
          const items = pieces.map((pc, i) => ({
            label: `Piece ${i + 1}`,
            img: product.image[pc.idx],
            meta: `${pc.size}${product.image.length > 1 ? ` · Style ${pc.idx + 1}` : ""}`,
          }));
          if (hasGift && gift) {
            items.push({
              label: "Free gift",
              img: gift.image[giftIdx],
              meta: giftSize,
              gift: true,
            });
          }
          slotsEl.innerHTML = items
            .map(
              (it, i) => `
            <button type="button" class="bp-slot${i === step ? " is-active" : ""}${it.gift ? " is-gift" : ""}" data-step="${i}">
              <span class="bp-slot__img"><img src="${it.img}" alt="" /></span>
              <span class="bp-slot__label">${it.label}</span>
              <span class="bp-slot__meta">${it.meta}</span>
            </button>`,
            )
            .join("");
          barEl.style.width = `${((step + 1) / stepCount) * 100}%`;
        };

        const renderPanel = (animate) => {
          const cls = `bp-panel${animate ? " is-entering" : ""}`;
          if (step < bQty) {
            const pc = pieces[step];
            panelEl.innerHTML = `
              <div class="${cls}">
                <div class="bp-panel__top">
                  <h4>Choose piece ${step + 1}</h4>
                  ${step > 0 ? `<button type="button" class="bp-copy" data-copy>Same as piece ${step}</button>` : ""}
                </div>
                ${product.image.length > 1 ? `<span class="pp-label">Style</span><div class="bp-styles" id="bpStyles">${styleBtns(product, pc.idx)}</div>` : ""}
                <span class="pp-label">Size</span>
                <div class="order-modal__sizes" id="bpSizes">${sizeBtns(pc.size)}</div>
              </div>`;
          } else {
            panelEl.innerHTML = `
              <div class="${cls}">
                <div class="bp-panel__top"><h4>Pick your free gift</h4></div>
                <div class="bp-gifts" id="bpGifts">
                  ${gifts
                    .map(
                      (g) => `
                    <button type="button" class="bp-gift${g._id === gift._id ? " is-selected" : ""}" data-gift="${g._id}">
                      <span class="bp-gift__img"><img src="${g.image[0]}" alt="" loading="lazy" /></span>
                      <span class="bp-gift__name">${esc(g.name)}</span>
                      <span class="bp-gift__price"><s>LE ${g.price}</s> <b>FREE</b></span>
                      <i class="fa-solid fa-check bp-check" aria-hidden="true"></i>
                    </button>`,
                    )
                    .join("")}
                </div>
                ${gift.image.length > 1 ? `<span class="pp-label">Gift style</span><div class="bp-styles" id="bpStyles">${styleBtns(gift, giftIdx)}</div>` : ""}
                <span class="pp-label">Gift size</span>
                <div class="order-modal__sizes" id="bpSizes">${sizeBtns(giftSize)}</div>
              </div>`;
          }
        };

        const renderFoot = () => {
          const last = step === stepCount - 1;
          const nextLabel =
            step + 1 < bQty ? `Piece ${step + 2}` : "Choose gift";
          footEl.innerHTML = `
            ${step > 0 ? `<button type="button" class="bp-back" data-back><i class="fa-solid fa-arrow-left"></i> Back</button>` : "<span></span>"}
            <button type="button" class="bp-go${last ? " is-final" : ""}" data-next>
              ${last ? `Add bundle — LE ${bundle.price}` : `Next: ${nextLabel} <i class="fa-solid fa-arrow-right"></i>`}
            </button>`;
        };

        const goTo = (n) => {
          step = Math.max(0, Math.min(stepCount - 1, n));
          renderSlots();
          renderPanel(true);
          renderFoot();
          if (step < bQty) setImage(pieces[step].idx);
        };

        const addBundle = () => {
          addBundleToCart({
            id: `bundle-${product._id}-${Date.now()}`,
            name: `${product.name} — Bundle of ${bQty}`,
            price: bundle.price,
            image: product.image[pieces[0].idx] || product.image[0],
            colorLabel: "Bundle",
            size: pieces.map((p) => p.size).join(" + "),
            bundleSummary: `Bundle: ${pieces
              .map(
                (p, i) =>
                  `#${i + 1} ${p.size}${product.image.length > 1 ? `, Style ${p.idx + 1}` : ""}`,
              )
              .join(" • ")}`,
            gift: gift
              ? {
                  id: gift._id,
                  name: gift.name,
                  size: `${giftSize}${gift.image.length > 1 ? `, Style ${giftIdx + 1}` : ""}`,
                  image: gift.image[giftIdx],
                }
              : null,
          });
          openCartDrawer();
        };

        root.addEventListener("click", (e) => {
          const slot = e.target.closest(".bp-slot");
          if (slot) return goTo(Number(slot.dataset.step));
          if (e.target.closest("[data-back]")) return goTo(step - 1);
          if (e.target.closest("[data-next]")) {
            return step < stepCount - 1 ? goTo(step + 1) : addBundle();
          }
          if (e.target.closest("[data-copy]")) {
            pieces[step] = { ...pieces[step - 1] };
            setImage(pieces[step].idx);
            renderSlots();
            renderPanel(false);
            return;
          }

          const g = e.target.closest(".bp-gift");
          if (g) {
            gift = gifts.find((x) => x._id === g.dataset.gift) || gift;
            giftIdx = 0;
            renderSlots();
            renderPanel(false);
            return;
          }

          const st = e.target.closest(".bp-style");
          if (st) {
            const i = Number(st.dataset.idx);
            if (step < bQty) {
              pieces[step].idx = i;
              setImage(i);
            } else {
              giftIdx = i;
            }
            $$("#bpStyles .bp-style").forEach((b) =>
              b.classList.toggle("is-selected", b === st),
            );
            renderSlots();
            return;
          }

          const sz = e.target.closest("#bpSizes .size-btn");
          if (sz) {
            if (step < bQty) pieces[step].size = sz.dataset.size;
            else giftSize = sz.dataset.size;
            $$("#bpSizes .size-btn").forEach((b) =>
              b.classList.toggle("is-selected", b === sz),
            );
            renderSlots();
          }
        });

        renderSlots();
        renderPanel(false);
        renderFoot();
      }

      // ---------- Countdown ----------
      if (Number.isFinite(offerEndTs)) {
        const pad = (n) => String(n).padStart(2, "0");
        const set = (id, v) => {
          const el = $(id);
          if (el && el.textContent !== v) {
            el.textContent = v;
            el.classList.remove("is-tick");
            void el.offsetWidth;
            el.classList.add("is-tick");
          }
        };
        let cdTimer;
        const tick = () => {
          const diff = offerEndTs - Date.now();
          if (diff <= 0) {
            clearInterval(cdTimer);
            const box = $("#ppCountdown");
            if (box)
              box.innerHTML = `<span class="pp-cd__title">This offer has ended</span>`;
            return;
          }
          const sec = Math.floor(diff / 1000);
          set("#cdD", pad(Math.floor(sec / 86400)));
          set("#cdH", pad(Math.floor((sec % 86400) / 3600)));
          set("#cdM", pad(Math.floor((sec % 3600) / 60)));
          set("#cdS", pad(sec % 60));
        };
        tick();
        cdTimer = setInterval(tick, 1000);
      }

      // ---------- Add-to-bag attention shake (every few seconds) ----------
      const addBtn = $("#ppAdd");
      if (addBtn) {
        const attn = () => {
          if (document.hidden || addBtn.matches(":hover")) return;
          addBtn.classList.remove("is-attn");
          void addBtn.offsetWidth;
          addBtn.classList.add("is-attn");
        };
        addBtn.addEventListener("animationend", (e) => {
          if (e.animationName === "pp-attention")
            addBtn.classList.remove("is-attn");
        });
        setTimeout(attn, 2200);
        setInterval(attn, 4500);
      }

      // ---------- Video fallback ----------
      $("#ppVideo")
        ?.querySelector("source")
        ?.addEventListener("error", () => {
          const frame = $("#ppVideoFrame");
          if (!frame) return;
          frame.innerHTML = `
          <div class="pp-video__empty">
            <i class="fa-regular fa-circle-play" aria-hidden="true"></i>
            <p>Video coming soon</p>
          </div>`;
        });

      // ---------- Video orientation: reel (portrait) vs wide ----------
      const vidEl = $("#ppVideo");
      if (vidEl && !product.videoOrientation) {
        vidEl.addEventListener("loadedmetadata", () => {
          $("#ppMedia")?.classList.toggle(
            "is-portrait",
            vidEl.videoHeight > vidEl.videoWidth,
          );
        });
      }

      // ---------- Reviews ----------
      let rating = 0;
      const starButtons = $$("#ppStarsInput button");
      const paintStars = (n) =>
        starButtons.forEach((b, i) => {
          const on = i < n;
          b.querySelector("i").className =
            `fa-${on ? "solid" : "regular"} fa-star`;
          b.setAttribute("aria-checked", String(i + 1 === rating));
        });
      $("#ppStarsInput")?.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-star]");
        if (!b) return;
        rating = Number(b.dataset.star);
        paintStars(rating);
      });
      starButtons.forEach((b, i) => {
        b.addEventListener("mouseenter", () => paintStars(i + 1));
        b.addEventListener("mouseleave", () => paintStars(rating));
      });

      const renderReviews = () => {
        const list = loadReviews();
        const count = list.length;
        const avg = count ? list.reduce((a, r) => a + r.rating, 0) / count : 0;

        const ratingLink = $("#ppRatingLink");
        if (ratingLink) {
          ratingLink.innerHTML = count
            ? `<span class="pp-stars">${stars(avg)}</span> <span>${avg.toFixed(1)} (${count} ${count === 1 ? "review" : "reviews"})</span>`
            : `<span class="pp-stars">${stars(0)}</span> <span>No reviews yet</span>`;
        }

        const bars = [5, 4, 3, 2, 1]
          .map((n) => {
            const c = list.filter((r) => r.rating === n).length;
            const pct = count ? Math.round((c / count) * 100) : 0;
            return `<div class="pp-bar"><span>${n}</span><i class="fa-solid fa-star" aria-hidden="true"></i><div class="pp-bar__track"><div class="pp-bar__fill" style="width:${pct}%"></div></div><span class="pp-bar__n">${c}</span></div>`;
          })
          .join("");

        $("#ppReviewSummary").innerHTML = `
          <div class="pp-avg">
            <strong>${count ? avg.toFixed(1) : "–"}</strong>
            <div>
              <div class="pp-stars">${stars(avg)}</div>
              <span>${count} ${count === 1 ? "review" : "reviews"}</span>
            </div>
          </div>
          ${bars}`;

        $("#ppReviewList").innerHTML = count
          ? list
              .map(
                (r) => `
              <article class="pp-review">
                <header>
                  <strong>${esc(r.name)}</strong>
                  <time>${esc(r.date)}</time>
                </header>
                <div class="pp-stars">${stars(r.rating)}</div>
                <p>${esc(r.text)}</p>
              </article>`,
              )
              .join("")
          : `<p class="pp-review-empty">Be the first to review this product.</p>`;
      };
      renderReviews();

      $("#ppReviewForm")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("#ppReviewName").value.trim();
        const text = $("#ppReviewText").value.trim();
        const err = $("#ppReviewError");
        if (!rating || !name || !text) {
          err.textContent = !rating
            ? "Please choose a star rating."
            : "Please add your name and review.";
          err.hidden = false;
          return;
        }
        err.hidden = true;
        const list = loadReviews();
        list.unshift({
          name,
          text,
          rating,
          date: new Date().toLocaleDateString("en-GB"),
        });
        saveReviews(list);
        e.target.reset();
        rating = 0;
        paintStars(0);
        renderReviews();
        showNotification("Thanks! Your review was added.");
      });

      // ---------- Related products ----------
      if (relatedGrid) {
        const others = products.filter((p) => p._id !== product._id);
        const same = others.filter((p) => p.category === product.category);
        const rest = others.filter((p) => p.category !== product.category);
        const related = [...same, ...rest].slice(0, 4);
        relatedGrid.innerHTML = related.map(createProductCard).join("");
      }

      // reveal sections as they scroll into view
      const revealEls = $$(".pp-section, .pp-related");
      revealEls.forEach((el) => el.classList.add("reveal"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(
          (entries) =>
            entries.forEach((en) => {
              if (!en.isIntersecting) return;
              en.target.classList.add("is-in");
              io.unobserve(en.target);
            }),
          { threshold: 0.12 },
        );
        revealEls.forEach((el) => io.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add("is-in"));
      }
    }
  }

  //=======================
  // 12. Checkout & Orders Logic
  //=======================
  const checkoutForm = $("#checkoutForm");
  const checkoutItemsList = $("#checkoutItemsList");

  if (checkoutForm || checkoutItemsList) {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const checkoutTotal = $("#checkoutTotal");
    if (checkoutTotal) checkoutTotal.textContent = `LE ${subtotal}`;

    if (checkoutItemsList) {
      if (cart.length === 0) {
        checkoutItemsList.innerHTML = `<p class="checkout-empty-msg">Your cart is empty.</p>`;
      } else {
        checkoutItemsList.innerHTML = cart
          .map(
            (item) => `
          <div class="checkout-item-row">
            <img src="${item.image}" alt="${item.name}" class="checkout-item-img" />
            <div class="checkout-item-details">
              <strong>${item.name}</strong>
              <span class="checkout-item-meta">Qty: ${item.qty} &bull; Size: ${item.size}</span>
            </div>
            <strong>LE ${item.price * item.qty}</strong>
          </div>
        `,
          )
          .join("");
      }
    }

    checkoutForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      const name = $("#custName").value.trim();
      const phone = $("#custPhone").value.trim();
      const address = $("#custAddress").value.trim();

      const newOrder = {
        id: "WANDA-" + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString(),
        name,
        phone,
        address,
        items: [...cart],
        total: subtotal,
      };

      let orders = [];
      try {
        orders = JSON.parse(localStorage.getItem("wandaOrders")) || [];
      } catch {}

      orders.unshift(newOrder);
      localStorage.setItem("wandaOrders", JSON.stringify(orders));

      cart = [];
      localStorage.removeItem("wandaCart");

      window.location.href = "orders.html";
    });
  }

  //=======================
  // 13. Contact Form Logic
  //=======================
  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      showNotification("Your message has been sent! We'll reply soon.");
    });
  }

  //=======================
  // 15. Order Tracking & Details (track-order.html)
  //=======================
  const ORDER_STEPS = [
    { key: "in_preparation", label: "In Preparation", icon: "fa-box" },
    { key: "shipped", label: "Shipped", icon: "fa-people-carry-box" },
    { key: "in_delivery", label: "In Delivery", icon: "fa-truck" },
    { key: "delivered", label: "Delivered", icon: "fa-circle-check" },
  ];

  // نقطة الربط الوحيدة مع الـ Backend مستقبلاً: GET /api/orders/:code
  const fetchOrderByCode = async (rawCode) => {
    const code = String(rawCode || "")
      .trim()
      .toUpperCase();
    if (!code) return null;

    let localOrders = [];
    try {
      localOrders = JSON.parse(localStorage.getItem("wandaOrders")) || [];
    } catch {}

    const mockOrders = Array.isArray(window.WANDA_MOCK_ORDERS)
      ? window.WANDA_MOCK_ORDERS
      : [];

    const allOrders = [...localOrders, ...mockOrders];
    return (
      allOrders.find(
        (o) =>
          String(o.code || o.id || "")
            .trim()
            .toUpperCase() === code,
      ) || null
    );
  };

  const getCompletedStepIndex = (order) => {
    const status = String(order.status || "in_preparation").toLowerCase();
    if (status === "cancelled") {
      const idx = ORDER_STEPS.findIndex((s) => s.key === order.cancelledAtStep);
      return idx === -1 ? 0 : idx;
    }
    const idx = ORDER_STEPS.findIndex((s) => s.key === status);
    return idx === -1 ? 0 : idx;
  };

  const buildStepperHTML = (order) => {
    const status = String(order.status || "in_preparation").toLowerCase();
    const isCancelled = status === "cancelled";
    const completedUntil = getCompletedStepIndex(order);

    let html = `<div class="order-stepper" data-order-status="${status}">`;

    ORDER_STEPS.forEach((step, idx) => {
      const isDone = idx <= completedUntil;
      html += `
        <div class="order-step ${isDone ? "is-done" : ""}" data-step="${step.key}">
          <span class="order-step__oval">
            <i class="fa-solid ${step.icon}" aria-hidden="true"></i>
          </span>
          <span class="order-step__label">${step.label}</span>
        </div>
      `;

      if (idx < ORDER_STEPS.length - 1) {
        const nextIsDone = idx < completedUntil;
        const cancelConnector = isCancelled && idx === completedUntil;
        html += `<span class="order-step__connector ${nextIsDone ? "is-done" : ""} ${cancelConnector ? "is-cancelled" : ""}" aria-hidden="true"></span>`;
      }
    });

    // مرحلة الإلغاء / عدم الاستلام تظهر فقط إذا تم رفض أو إلغاء الطلب
    if (isCancelled) {
      html += `
        <span class="order-step__connector is-cancelled" aria-hidden="true"></span>
        <div class="order-step is-cancelled" data-step="cancelled">
          <span class="order-step__oval">
            <i class="fa-solid fa-circle-xmark" aria-hidden="true"></i>
          </span>
          <span class="order-step__label">Cancelled</span>
        </div>
      `;
    }

    html += `</div>`;

    if (isCancelled && order.cancelReason) {
      html += `<p class="order-cancel-note">${order.cancelReason}</p>`;
    }

    return html;
  };

  // التحويل لصفحة track-order.html عند الضغط على Track Order
  $$("[data-track-redirect]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[name="code"]');
      const code = String(input?.value || "").trim();
      if (!code) return;
      window.location.href = `track-order.html?code=${encodeURIComponent(code)}`;
    });
  });

  // عرض المحتوى داخل صفحة track-order.html
  const trackContainer = $("#orderTrackingContent");
  if (trackContainer) {
    (async () => {
      const params = new URLSearchParams(window.location.search);
      const code = String(params.get("code") || "").trim();
      const input = $("#trackOrderInput");
      if (input && code) input.value = code;

      if (!code) {
        trackContainer.innerHTML = `
          <div class="order-empty-state">
            <i class="fa-solid fa-magnifying-glass order-empty-icon"></i>
            <p>Enter an order code above to view its tracking status and details.</p>
          </div>
        `;
        return;
      }

      const order = await fetchOrderByCode(code);

      if (!order) {
        trackContainer.innerHTML = `
          <div class="order-empty-state">
            <i class="fa-solid fa-box-open order-empty-icon"></i>
            <p>No order found with code <strong>${code}</strong>.</p>
          </div>
        `;
        return;
      }

      const displayCode = order.code || order.id;

      trackContainer.innerHTML = `
        <h2 class="order-detail-heading">Order #${displayCode}</h2>

        <div class="order-stepper-card">
          ${buildStepperHTML(order)}
        </div>

        <div class="order-card" data-order-code="${displayCode}">
          <div class="order-card-header">
            <span><strong>Order ID:</strong> ${displayCode}</span>
            <span><strong>Date:</strong> ${order.date || "-"}</span>
          </div>
          <p class="order-info-line">
            <strong>Recipient:</strong> ${order.recipientName || order.name || "-"} (${order.phone || "-"})
          </p>
          <p class="order-info-address">
            <strong>Address:</strong> ${order.address || "-"}
          </p>
          <div class="order-items-group">
            ${(order.items || [])
              .map(
                (item) => `
              <div class="checkout-item-row">
                <img src="${item.image}" alt="${item.name}" class="checkout-item-img" />
                <div class="checkout-item-details">
                  <span>${item.name}</span>
                  <span class="checkout-item-meta">Qty: ${item.qty} &bull; Size: ${item.size}${item.styleLabel ? ` &bull; ${item.styleLabel}` : ""}</span>
                </div>
                <strong>LE ${item.price * item.qty}</strong>
              </div>
            `,
              )
              .join("")}
          </div>
          <div class="checkout-total-row">
            <span>Total:</span>
            <span class="checkout-total-price">LE ${order.total}</span>
          </div>
        </div>
      `;
    })();
  }
})();

/* ==============================
  14. Catalog layout switcher
  بيغير عدد المنتجات فى الصف، والخيارات اللى مش ينفع تتعرض على الشاشة بتختفى
================================ */
(() => {
  const grid = document.getElementById("catalogGrid");
  const box = document.getElementById("layoutSwitch");
  if (!grid || !box) return;

  const OPTIONS = [6, 5, 4, 3, 2, 1];
  const KEY = "wanda_catalog_cols";
  const MIN_CARD = 216; // أقل عرض مريح للكارت + المسافة (px)

  let wanted = 4;
  try {
    wanted = Number(localStorage.getItem(KEY)) || 4;
  } catch (e) {}

  // أكبر عدد أعمدة ينفع يتعرض على عرض الشاشة الحالى
  const maxCols = () => {
    const w = window.innerWidth;
    if (w < 600) return 2;
    const inner = grid.clientWidth || Math.min(w, 1400) - 32;
    return Math.max(2, Math.min(6, Math.floor((inner + 16) / MIN_CARD)));
  };

  box.innerHTML = OPTIONS.map(
    (n) => `
      <button type="button" class="layout-btn" data-cols="${n}"
        aria-label="${n === 1 ? "List view" : n + " products per row"}" aria-pressed="false">
        <span class="layout-ico${n === 1 ? " is-list" : ""}">${"<i></i>".repeat(n === 1 ? 3 : n)}</span>
      </button>`,
  ).join("");

  const apply = () => {
    const max = maxCols();
    const cols = Math.min(wanted, max); // الاختيار بيرجع لوحده لما الشاشة تكبر
    box.querySelectorAll(".layout-btn").forEach((btn) => {
      const n = Number(btn.dataset.cols);
      const on = n === cols;
      btn.hidden = n > max;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    grid.style.setProperty("--cols", cols);
    grid.dataset.cols = cols;
  };

  box.addEventListener("click", (e) => {
    const btn = e.target.closest(".layout-btn");
    if (!btn) return;
    wanted = Number(btn.dataset.cols);
    try {
      localStorage.setItem(KEY, wanted);
    } catch (err) {}
    apply();
  });

  window.addEventListener("resize", apply);
  apply();
})();

//=======================
// 17. Recent Purchase Popup (Social Proof)
//=======================
(() => {
  const purchases = window.WANDA_RECENT_PURCHASES;
  const catalogProducts = Array.isArray(window.WANDA_PRODUCTS)
    ? window.WANDA_PRODUCTS
    : [];

  if (
    !Array.isArray(purchases) ||
    purchases.length === 0 ||
    catalogProducts.length === 0
  ) {
    return;
  }

  const DISPLAY_MS = 4000; // مدة ظهور الـ popup (6 ثواني)
  const INTERVAL_MS = 8000; // المدة بين كل مرة والتانية (14 ثانية)
  const INITIAL_DELAY_MS = 4500; // أول ظهور بعد فتح الصفحة

  const proof = document.createElement("aside");
  proof.className = "proof";
  proof.setAttribute("aria-live", "polite");
  proof.style.setProperty("--proof-ms", `${DISPLAY_MS}ms`);
  document.body.appendChild(proof);

  let index = 0;
  let hideTimer = null;
  let nextTimer = null;
  let dismissed = false;

  const formatTime = (mins) => {
    if (!mins || mins < 1) return "Just now";
    if (mins < 60) return `${mins} minutes ago`;
    const hrs = Math.floor(mins / 60);
    return `${hrs} ${hrs === 1 ? "hour" : "hours"} ago`;
  };

  const hide = () => {
    proof.classList.remove("is-visible", "is-paused");
    clearTimeout(hideTimer);
    if (!dismissed) {
      nextTimer = setTimeout(showNext, INTERVAL_MS);
    }
  };

  const showNext = () => {
    if (dismissed) return;

    const entry = purchases[index % purchases.length];
    index++;

    const product = catalogProducts.find((p) => p._id === entry.productId);
    if (!product) {
      nextTimer = setTimeout(showNext, 1000);
      return;
    }

    const buyer = entry.buyer || "Someone";
    const city = entry.city ? ` in ${entry.city}` : "";

    proof.innerHTML = `
      <a class="proof__link" href="product.html?id=${product._id}">
        <div class="proof__img">
          <img src="${product.image[0]}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="proof__body">
          <p class="proof__who"><b>${buyer}</b>${city} purchased</p>
          <p class="proof__name">${product.name}</p>
          <p class="proof__time"><i class="fa-solid fa-circle-check" aria-hidden="true"></i>${formatTime(entry.minutesAgo)}</p>
        </div>
      </a>
      <button type="button" class="proof__close" aria-label="Close notification">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
      <span class="proof__bar" aria-hidden="true"></span>
    `;

    // إعادة تشغيل أنيميشن الشريط السفلي
    void proof.offsetWidth;
    proof.classList.add("is-visible");

    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, DISPLAY_MS);
  };

  // إيقاف المؤقت مؤقتاً عند الوقوف بالماوس على الـ popup
  proof.addEventListener("mouseenter", () => {
    proof.classList.add("is-paused");
    clearTimeout(hideTimer);
  });

  proof.addEventListener("mouseleave", () => {
    if (!proof.classList.contains("is-visible")) return;
    proof.classList.remove("is-paused");
    hideTimer = setTimeout(hide, 2500);
  });

  // زر الإغلاق
  proof.addEventListener("click", (e) => {
    if (!e.target.closest(".proof__close")) return;
    e.preventDefault();
    dismissed = true;
    clearTimeout(nextTimer);
    hide();
  });

  nextTimer = setTimeout(showNext, INITIAL_DELAY_MS);
})();
