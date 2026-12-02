/* ======================
  table of contents
=========================
  1. Catalog data & gram pricing config
  2. Store (cart in grams, toast, fly animation & wishlist)
  3. Helpers & shared DOM refs
  4. Scroll listener & static links
  5. Cart badge & mobile drawer
  6. Best sellers carousel
  7. Special Offers Auto Slider + Add Offer To Cart
  7b. Combo Bundles (Multi-Item Offers)
  8. Products catalog & filters (products.html)
  9. Single product & related products (product.html)
  10. Cart page & checkout in grams (cart.html)
  11. Wishlist drawer, language switcher, reels & contact form
  12. Preloader & Sale Popup
  13. Shop layout switcher
  14. Orders History & Order Tracking (orders.html & track.html)
  15. Auth Popup Modal (Sign In & Create Account)
  16. Quick view popup (eye button on product cards)
  17. Recent Purchase Popup (Social Proof)
========================= */

/* =========================
   1. Catalog data & gram pricing config (All Categories + Subcategories)
========================= */
const GRAM_CONFIG = {
  baseGrams: 100,
  defaultGrams: 100,
  minGrams: 50,
  maxGrams: 5000,
  stepGrams: 50,
  presets: [100, 250, 500, 1000],
};

/* كل قسم رئيسي له أنواع فرعية خاصة به */
const CATEGORIES = [
  {
    id: "tea",
    name: "Tea",
    subCats: [
      { id: "black", name: "Black Tea" },
      { id: "green", name: "Green Tea" },
      { id: "oolong", name: "Oolong Tea" },
      { id: "matcha", name: "Matcha" },
    ],
  },
  {
    id: "herbs",
    name: "Herbs & Flowers",
    subCats: [
      { id: "calming", name: "Calming Herbs" },
      { id: "floral", name: "Dried Flowers" },
      { id: "mint", name: "Mint & Leaves" },
    ],
  },
  {
    id: "spices",
    name: "Spices & Seeds",
    subCats: [
      { id: "whole-spices", name: "Whole Spices" },
      { id: "seeds", name: "Aromatic Seeds" },
      { id: "pepper", name: "Pepper & Warmers" },
    ],
  },
  {
    id: "powders",
    name: "Powders & Extracts",
    subCats: [
      { id: "superfood", name: "Superfood Powders" },
      { id: "herbal-powder", name: "Ground Botanicals" },
    ],
  },
];

/* كل منتج يحدد cat (القسم الرئيسي) و subCat (النوع الفرعي داخل القسم) */
const PRODUCTS = [
  {
    id: "1",
    name: "Original Ceylon Tea",
    cat: "tea",
    subCat: "black",
    price: 120,
    offerEnds: "2026-12-05T23:59:59",
    stockGrams: 1500,
    viewers: 12,
    // video: "videos/ceylon-tea.mp4",
    // videoOrientation: "portrait", // or "landscape" (auto-detected if omitted)
    // longDesc: "...",
    bundle: {
      picks: 2, // how many products the customer chooses
      grams: 250, // grams of each pick
      price: 520, // bundle price (EGP) for all picks together
      pickIds: ["1", "3", "7", "5"], // products the customer can choose from
      giftIds: ["8", "14", "13"], // free gift choices
      giftGrams: 50,
      badge: "Buy 2 + Gift",
    },
    defaultGrams: 100,
    image: "images/product/1 original tea.webp",
    desc: "Rich, full-bodied loose black tea leaves with a warm malty aroma.",
  },
  {
    id: "2",
    name: "Classic Green Tea",
    cat: "tea",
    subCat: "green",
    price: 140,
    badge: "Sale",
    oldPrice: 165,
    offerEnds: "2026-12-03T23:59:59",
    stockGrams: 600,
    defaultGrams: 100,
    image: "images/product/2 green tea.webp",
    desc: "Delicate unfermented green leaves packed with natural antioxidants.",
  },
  {
    id: "3",
    name: "Amber Leaf Tea",
    cat: "tea",
    subCat: "black",
    price: 125,
    defaultGrams: 100,
    image: "images/product/3 prlack tea.webp",
    desc: "Smooth signature blend crafted for daily morning and afternoon rituals.",
  },
  {
    id: "4",
    name: "Chamomile & Mint Blend",
    cat: "herbs",
    subCat: "calming",
    price: 145,
    defaultGrams: 100,
    image: "images/product/4 herbal tea.webp",
    desc: "Caffeine-free botanical infusion blended for calm and balance.",
  },
  {
    id: "5",
    name: "High Mountain Oolong",
    cat: "tea",
    subCat: "oolong",
    price: 180,
    badge: "Offer",
    oldPrice: 210,
    stockGrams: 2500,
    defaultGrams: 100,
    image: "images/product/5 oolong tea.webp",
    desc: "Semi-oxidized whole leaves offering floral notes and a lingering finish.",
  },
  {
    id: "6",
    name: "Rose & Hibiscus Petals",
    cat: "herbs",
    subCat: "floral",
    price: 145,
    defaultGrams: 100,
    image: "images/product/6 floral tea.webp",
    desc: "Aromatic flower petals and gentle botanicals for a soothing infusion.",
  },
  {
    id: "7",
    name: "Rishi Black Blend",
    cat: "tea",
    subCat: "black",
    price: 162,
    defaultGrams: 100,
    image: "images/product/7 Rishi Tea.webp",
    desc: "Hand-selected tea leaves with deep character and aromatic warmth.",
  },
  {
    id: "8",
    name: "Ceremonial Matcha",
    cat: "tea",
    subCat: "matcha",
    price: 135,
    defaultGrams: 100,
    image: "images/product/8 Matcha.webp",
    desc: "Finely stone-milled green tea powder with vibrant color and umami.",
  },
  {
    id: "9",
    name: "Whole Cloves",
    cat: "spices",
    subCat: "whole-spices",
    price: 240,
    defaultGrams: 100,
    image: "images/product/9 clove.webp",
    desc: "Whole sun-dried clove buds with intense sweet-spicy fragrance.",
  },
  {
    id: "10",
    name: "Attara Spice Mix",
    cat: "spices",
    subCat: "whole-spices",
    price: 210,
    defaultGrams: 100,
    image: "images/product/10 spices.webp",
    desc: "Traditional whole spice blend freshly packed for rich flavor.",
  },
  {
    id: "11",
    name: "Coriander & Fennel Seeds",
    cat: "spices",
    subCat: "seeds",
    price: 170,
    defaultGrams: 100,
    image: "images/product/11 master seeds.webp",
    desc: "Pure aromatic seeds ideal for teas, infusions, and kitchen blends.",
  },
  {
    id: "12",
    name: "Star & Sweet Anise",
    cat: "herbs",
    subCat: "mint",
    price: 190,
    defaultGrams: 100,
    image: "images/product/12 anise.webp",
    desc: "Sweet licorice-scented botanicals prized in warm herbal brews.",
  },
  {
    id: "13",
    name: "Black Peppercorns",
    cat: "spices",
    subCat: "pepper",
    price: 120,
    defaultGrams: 100,
    image: "images/product/13 black paper.webp",
    desc: "Bold whole peppercorns harvested for sharp warmth and aroma.",
  },
  {
    id: "14",
    name: "Habbat Al Baraka (Black Seeds)",
    cat: "powders",
    subCat: "superfood",
    price: 110,
    defaultGrams: 100,
    image: "images/product/14 black seeds.webp",
    desc: "Traditional nigella / black seeds with crisp nutty depth.",
  },
];

/* =========================
   2. Store (cart in grams, toast, fly animation & wishlist)
========================= */
(() => {
  const KEY = "harvest_tea_cart";
  const byId = (id) => PRODUCTS.find((p) => String(p.id) === String(id));
  const money = (n) => Number(n || 0).toFixed(2) + " EGP";
  const catName = (id) =>
    (CATEGORIES.find((c) => c.id === id) || {}).name || "";

  const clampGrams = (g) => {
    const num = parseInt(g, 10);
    if (Number.isNaN(num)) return GRAM_CONFIG.defaultGrams;
    return Math.max(GRAM_CONFIG.minGrams, Math.min(GRAM_CONFIG.maxGrams, num));
  };

  const formatGrams = (g) => {
    const val = Number(g) || 0;
    return val >= 1000
      ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 2)} kg (${val}g)`
      : `${val}g`;
  };

  const priceForGrams = (product, grams) => {
    if (!product) return 0;
    return (product.price / GRAM_CONFIG.baseGrams) * Number(grams || 0);
  };

  const defaultGramsFor = (product) =>
    clampGrams(product?.defaultGrams ?? GRAM_CONFIG.defaultGrams);

  const productUrl = (id) => `product.html?id=${encodeURIComponent(id)}`;

  function get() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY)) || [];
      return raw.map((item) => ({
        id: String(item.id),
        offerId: item.offerId || null,
        offerLabel: item.offerLabel || null,
        locked: !!item.locked,
        bundleId: item.bundleId || null,
        customPrice:
          item.customPrice !== undefined && item.customPrice !== null
            ? Number(item.customPrice)
            : null,
        grams: clampGrams(
          item.grams !== undefined
            ? item.grams
            : (item.qty || 1) * GRAM_CONFIG.defaultGrams,
        ),
      }));
    } catch (e) {
      return [];
    }
  }

  function save(c) {
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch (e) {}
    window.dispatchEvent(new Event("cart:change"));
  }

  const totalGrams = () => get().reduce((s, i) => s + clampGrams(i.grams), 0);
  const count = () => get().length;

  function add(id, grams) {
    const p = byId(id);
    const addGrams = clampGrams(
      grams !== undefined ? grams : defaultGramsFor(p),
    );
    const c = get();
    const it = c.find((i) => String(i.id) === String(id) && !i.offerId);
    if (it) {
      it.grams = clampGrams(it.grams + addGrams);
    } else {
      c.push({ id: String(id), grams: addGrams });
    }
    save(c);
    return addGrams;
  }

  function addOffer(offer) {
    if (!offer) return 0;
    const prodId = String(offer.productId);
    const offerGrams = clampGrams(offer.grams);
    const offerPrice = Number(offer.offerPrice);
    const c = get();
    const existing = c.find(
      (item) => String(item.id) === prodId && item.offerId === offer.id,
    );

    if (existing) {
      existing.grams = clampGrams(existing.grams + offerGrams);
      existing.customPrice = Number(existing.customPrice || 0) + offerPrice;
      existing.offerLabel = offer.title || "Special Offer";
    } else {
      c.push({
        id: prodId,
        offerId: offer.id,
        offerLabel: offer.title || "Special Offer",
        grams: offerGrams,
        customPrice: offerPrice,
      });
    }
    save(c);
    return offerGrams;
  }

  /* Bundle = several locked lines (paid picks + free gift) sharing one bundleId.
     b: { id, title, lines: [{ productId, grams, price, free? }] } */
  function addBundle(b) {
    if (!b || !Array.isArray(b.lines)) return 0;
    const c = get();
    b.lines.forEach((ln, k) => {
      const offerId = `${b.id}:${k}`;
      const g = clampGrams(ln.grams);
      const existing = c.find((i) => i.offerId === offerId);
      if (existing) {
        existing.grams = clampGrams(existing.grams + g);
        existing.customPrice = Number(
          (Number(existing.customPrice || 0) + Number(ln.price || 0)).toFixed(
            2,
          ),
        );
      } else {
        c.push({
          id: String(ln.productId),
          offerId,
          offerLabel: ln.free ? "Free gift" : b.title || "Bundle",
          locked: true,
          bundleId: b.id,
          grams: g,
          customPrice: Number(Number(ln.price || 0).toFixed(2)),
        });
      }
    });
    save(c);
    return b.lines.length;
  }

  function setGrams(id, grams, offerId = null) {
    const g = clampGrams(grams);
    const updated = get().map((i) => {
      const match = offerId
        ? i.offerId === offerId
        : String(i.id) === String(id) && !i.offerId;
      if (!match || i.locked) return i;
      const next = { ...i, grams: g };
      if (next.customPrice !== null && next.customPrice !== undefined) {
        const p = byId(i.id);
        if (p) {
          next.customPrice = Number(priceForGrams(p, g).toFixed(2));
        }
      }
      return next;
    });
    save(updated);
  }

  const remove = (id, offerId = null) => {
    const all = get();
    // removing one line of a bundle removes the whole bundle (picks + gift)
    const target = offerId ? all.find((i) => i.offerId === offerId) : null;
    if (target && target.bundleId) {
      return save(all.filter((i) => i.bundleId !== target.bundleId));
    }
    save(
      all.filter((i) =>
        offerId
          ? i.offerId !== offerId
          : !(String(i.id) === String(id) && !i.offerId),
      ),
    );
  };

  const clear = () => save([]);

  /* ---------- Toast ---------- */
  let box;
  function toast(msg, opt = {}) {
    if (!box) {
      box = document.createElement("div");
      box.className = "toasts";
      box.setAttribute("aria-live", "polite");
      document.body.appendChild(box);
    }

    const t = document.createElement("div");
    t.className = "toast" + (opt.type === "error" ? " toast--error" : "");
    const visual = opt.img
      ? `<img class="toast__img" src="${opt.img}" alt="" />`
      : `<span class="toast__icon"><i class="fa-solid ${opt.type === "error" ? "fa-triangle-exclamation" : "fa-leaf"}"></i></span>`;

    t.innerHTML = `${visual}<div class="toast__text"><strong></strong>${
      opt.sub ? "<small></small>" : ""
    }</div>${
      opt.link
        ? `<a class="toast__link" href="${opt.link}">${opt.linkText || "View"}</a>`
        : ""
    }<span class="toast__bar"></span>`;

    t.querySelector("strong").textContent = msg;
    if (opt.sub) t.querySelector("small").textContent = opt.sub;
    box.appendChild(t);

    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => {
      t.classList.remove("show");
      setTimeout(() => t.remove(), 350);
    }, opt.time || 3200);
  }

  /* ---------- Fly to cart ---------- */
  function fly(imgEl) {
    const target = document.getElementById("cartBtn");
    if (
      !target ||
      !imgEl ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const a = imgEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const size = Math.min(a.width, 110);
    const el = document.createElement("img");
    el.src = imgEl.currentSrc || imgEl.src;
    el.className = "fly-img";

    Object.assign(el.style, {
      left: a.left + a.width / 2 - size / 2 + "px",
      top: a.top + a.height / 2 - size / 2 + "px",
      width: size + "px",
      height: size + "px",
    });

    document.body.appendChild(el);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);

    const anim = el.animate(
      [
        {
          transform: "translate(0,0) scale(1) rotate(0)",
          opacity: 1,
          borderRadius: "10px",
        },
        {
          transform: `translate(${dx * 0.45}px,${dy * 0.45 - 90}px) scale(.65) rotate(120deg)`,
          opacity: 0.95,
          borderRadius: "50%",
          offset: 0.5,
        },
        {
          transform: `translate(${dx}px,${dy}px) scale(.1) rotate(300deg)`,
          opacity: 0.3,
          borderRadius: "50%",
        },
      ],
      { duration: 900, easing: "cubic-bezier(.55,.05,.7,.35)" },
    );

    anim.onfinish = () => {
      el.remove();
      target.classList.remove("cart-bump");
      void target.offsetWidth;
      target.classList.add("cart-bump");
    };
  }

  /* ---------- Badge sync ---------- */
  function sync() {
    if (window.setCartCount) window.setCartCount(count(), totalGrams());
  }
  window.addEventListener("cart:change", sync);
  window.addEventListener("storage", sync);
  document.addEventListener("DOMContentLoaded", sync);

  /* ---------- Add to cart ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".product-card__add");
    if (!btn) return;
    const card = btn.closest(".product-card");
    const p = card && byId(card.dataset.id);
    if (!p) return;

    const addedGrams = add(p.id);
    fly(card.querySelector(".product-card__image"));
    toast(`${p.name} (${addedGrams}g) added to cart`, {
      img: p.image,
      sub: `Total weight in cart: ${formatGrams(totalGrams())}`,
      link: "cart.html",
      linkText: "View cart",
    });

    btn.classList.add("is-added");
    btn.textContent = `Added (${addedGrams}g)`;
    setTimeout(() => {
      btn.classList.remove("is-added");
      btn.textContent = `Add To Cart (${defaultGramsFor(p)}g)`;
    }, 1200);
  });

  /* ---------- Wishlist ---------- */
  const WKEY = "harvest_tea_wish";
  const wishGet = () => {
    try {
      return JSON.parse(localStorage.getItem(WKEY)) || [];
    } catch (e) {
      return [];
    }
  };

  function wishSave(l) {
    try {
      localStorage.setItem(WKEY, JSON.stringify(l));
    } catch (e) {}
    window.dispatchEvent(new Event("wish:change"));
  }

  function wishToggle(id) {
    const l = wishGet(),
      i = l.indexOf(String(id));
    i > -1 ? l.splice(i, 1) : l.push(String(id));
    wishSave(l);
    return i === -1;
  }

  function paintWish() {
    const l = wishGet();
    document.querySelectorAll(".product-card[data-id]").forEach((c) => {
      const w = c.querySelector(".product-card__wish");
      if (!w) return;
      const on = l.includes(String(c.dataset.id));
      w.classList.toggle("is-liked", on);
      w.setAttribute("aria-pressed", String(on));
      const icon = w.querySelector("i");
      if (icon) {
        icon.className = on ? "fa-solid fa-heart" : "fa-regular fa-heart";
      }
    });

    const badge = document.getElementById("wlBadge");
    if (badge) {
      badge.textContent = l.length;
      badge.hidden = l.length === 0;
    }
  }

  window.addEventListener("wish:change", paintWish);
  window.addEventListener("storage", paintWish);
  document.addEventListener("DOMContentLoaded", paintWish);

  document.addEventListener("click", (e) => {
    const w = e.target.closest(".product-card__wish");
    if (!w) return;
    const card = w.closest(".product-card"),
      p = card && byId(card.dataset.id);
    if (!p) return;

    const on = wishToggle(p.id);
    toast(
      on ? `${p.name} saved to wishlist` : `${p.name} removed from wishlist`,
      { img: p.image, sub: `${wishGet().length} item(s) in your wishlist` },
    );
  });

  window.Store = {
    config: GRAM_CONFIG,
    clampGrams,
    formatGrams,
    priceForGrams,
    defaultGramsFor,
    productUrl,
    totalGrams,
    fly,
    wishGet,
    wishToggle,
    paintWish,
    money,
    byId,
    catName,
    get,
    count,
    add,
    addOffer,
    addBundle,
    setGrams,
    remove,
    clear,
    toast,
  };
})();

/* =========================
   3. Helpers & shared DOM refs
========================= */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* badge text: custom badge, or auto "-25%" when oldPrice is set */
const badgesFor = (p) => {
  const list = [];
  if (p.badge) list.push({ text: p.badge, kind: p.badge });
  else if (p.oldPrice > p.price) {
    list.push({
      text: `-${Math.round((1 - p.price / p.oldPrice) * 100)}%`,
      kind: "sale",
    });
  }
  if (p.bundle) list.push({ text: p.bundle.badge || "Bundle", kind: "bundle" });
  return list
    .map(
      (b) =>
        `<span class="pc-badge pc-badge--${String(b.kind)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}">${b.text}</span>`,
    )
    .join("");
};

const renderProductCard = (p) => {
  const defGrams = Store.defaultGramsFor(p);
  const url = Store.productUrl(p.id);
  return `
    <article class="product-card" data-id="${p.id}">
      <button
        class="product-card__wish"
        type="button"
        aria-label="Add ${p.name} to wishlist"
        aria-pressed="false"
      >
        <i class="fa-regular fa-heart"></i>
      </button>

      ${badgesFor(p) ? `<div class="pc-badges">${badgesFor(p)}</div>` : ""}
      <button
        class="pc-eye"
        type="button"
        data-quick-view
        aria-label="Quick view ${p.name}"
      >
        <i class="fa-regular fa-eye"></i>
      </button>

      <a href="${url}" class="product-card__image-wrap">
        <img
          class="product-card__image"
          src="${p.image}"
          alt="${p.name}"
          loading="lazy"
        />
      </a>

      <div class="product-card__body">
        <h3 class="product-card__name"><a href="${url}">${p.name}</a></h3>

        <p class="product-card__type">${Store.catName(p.cat)}</p>
        <p class="product-card__price">${p.price.toFixed(2)} EGP ${p.oldPrice > p.price ? `<s class="pc-old">${p.oldPrice.toFixed(2)}</s>` : ""}<small>/ ${Store.config.baseGrams}g</small></p>
      </div>

      <button class="btn btn--primary btn--sm product-card__add" type="button">
        Add To Cart (${defGrams}g)
      </button>
    </article>
  `;
};

/* =========================
   4. Scroll listener & static links
========================= */
(() => {
  const navbar = $("#navbar");

  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href="#"]');
    if (!link) return;
    e.preventDefault();

    if (link.matches(".navbar__link, .drawer__link")) {
      const group = link.closest("nav");
      $$(".navbar__link, .drawer__link", group).forEach((l) =>
        l.classList.toggle("active", l === link),
      );
    }
  });
})();

/* =========================
   5. Cart badge & mobile drawer
========================= */
(() => {
  const drawer = $("#drawer");
  const cartBadge = $("#cartBadge");
  const cartBtn = $("#cartBtn");
  let cartCount = 0;
  let cartGrams = 0;

  const renderCart = () => {
    if (!cartBadge) return;
    cartBadge.textContent = cartCount;

    cartBadge.classList.remove("pop");
    void cartBadge.offsetWidth;
    cartBadge.classList.add("pop");

    if (cartBtn) {
      cartBtn.setAttribute(
        "aria-label",
        `Shopping cart, ${cartCount} items (${Store.formatGrams(cartGrams)})`,
      );
      cartBtn.title = `${Store.formatGrams(cartGrams)} in cart`;
    }
  };

  window.setCartCount = (n, grams = Store.totalGrams()) => {
    cartCount = Number(n) || 0;
    cartGrams = Number(grams) || 0;
    renderCart();
  };

  renderCart();

  cartBtn?.addEventListener("click", () => {
    window.location.href = "cart.html";
  });

  const openMenu = () => {
    if (!drawer) return;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeMenu = () => {
    if (!drawer) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  $("#openMenu")?.addEventListener("click", openMenu);
  $$("[data-close-menu]").forEach((el) =>
    el.addEventListener("click", closeMenu),
  );
  $$(".drawer a").forEach((el) => el.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // ---------- Search (navbar + mobile drawer) ----------
  const navSearch = $("#navSearch");
  const navSearchInput = $("#navSearchInput");
  const navSearchTrigger = $("#navSearchTrigger");
  const onCatalogPage = !!$("#grid");

  const openSearch = () => {
    navSearch?.classList.add("is-open");
    navSearchTrigger?.setAttribute("aria-expanded", "true");
    navSearchInput?.focus();
  };
  const closeSearch = () => {
    navSearch?.classList.remove("is-open");
    navSearchTrigger?.setAttribute("aria-expanded", "false");
  };

  navSearchTrigger?.addEventListener("click", openSearch);
  $("#navSearchClose")?.addEventListener("click", closeSearch);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSearch();
  });
  document.addEventListener("click", (e) => {
    if (
      navSearch?.classList.contains("is-open") &&
      !navSearch.contains(e.target) &&
      !navSearchTrigger?.contains(e.target)
    ) {
      closeSearch();
    }
  });

  // On products.html it filters live; on other pages Enter opens the shop
  const goToSearch = (value) => {
    const v = value.trim();
    location.href = v
      ? `products.html?q=${encodeURIComponent(v)}`
      : "products.html";
  };
  [
    ["#navSearch", "#navSearchInput"],
    ["#drawerSearchForm", "#drawerSearchInput"],
  ].forEach(([formSel, inputSel]) => {
    $(formSel)?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (onCatalogPage) {
        closeMenu();
        closeSearch();
      } else {
        goToSearch($(inputSel).value);
      }
    });
  });
})();

/* =========================
   6. Best sellers carousel
========================= */
(() => {
  const grid = $("#bestSellersGrid");
  if (!grid) return;

  const BEST_SELLERS_LIMIT = 10; // غيّر الرقم ده لعدد المنتجات اللي تحب تظهر في index
  const visibleProducts = PRODUCTS.slice(0, BEST_SELLERS_LIMIT);

  grid.innerHTML = visibleProducts.map(renderProductCard).join("");
  Store.paintWish();
})();

/* =========================
   7. Special Offers Auto Slider + Add Offer To Cart
========================= */
(() => {
  const track = $("#offersTrack");
  const dotsWrap = $("#offersDots");
  const prevBtn = $("#offersPrev");
  const nextBtn = $("#offersNext");
  const sliderBox = $("#offersSlider");

  if (!track || !dotsWrap || typeof Store === "undefined") return;

  const SPECIAL_OFFERS = [
    {
      id: "offer-250g-1",
      productId: "1",
      badge: "Save 25%",
      title: "250g Bundle Deal",
      grams: 250,
      offerPrice: 250,
      originalPrice: 340,
      note: "Freshly weighed 250g pack — limited time special bundle.",
    },
    {
      id: "offer-250g-2",
      productId: "2",
      badge: "Hot Deal",
      title: "250g Morning Pack",
      grams: 250,
      offerPrice: 220,
      originalPrice: 300,
      note: "Rich aroma & full flavor in a 250g value pack.",
    },
    {
      id: "offer-500g-3",
      productId: "3",
      badge: "Best Value",
      title: "500g Family Pack",
      grams: 500,
      offerPrice: 390,
      originalPrice: 520,
      note: "Double portion 500g pack at a special bundle price.",
    },
    {
      id: "offer-250g-4",
      productId: "4",
      badge: "Bundle Offer",
      title: "250g Wellness Pack",
      grams: 250,
      offerPrice: 195,
      originalPrice: 260,
      note: "Soothing natural blend weighed fresh for your daily routine.",
    },
  ];

  const offers = SPECIAL_OFFERS.map((offer) => {
    const prod =
      (typeof Store.byId === "function" && Store.byId(offer.productId)) ||
      (typeof PRODUCTS !== "undefined" && PRODUCTS[0]) ||
      {};
    return {
      ...offer,
      productId: String(prod.id || offer.productId),
      name: prod.name || "Harvest Tea Blend",
      cat: prod.cat || "tea",
      image: prod.image || "images/product 1.jpg",
    };
  });

  if (!offers.length) return;

  const AUTOPLAY_MS = 4500;
  let activeIndex = 0;
  let timerId = null;

  const formatGramsLabel = (g) =>
    typeof Store.formatGrams === "function"
      ? Store.formatGrams(g)
      : g >= 1000
        ? `${g / 1000}kg`
        : `${g}g`;

  const formatMoney = (val) =>
    typeof Store.money === "function" ? Store.money(val) : `${val} EGP`;

  track.innerHTML = offers
    .map(
      (offer, idx) => `
      <article class="offer-slide" data-offer-index="${idx}">
        <div class="offer-slide__media">
          <span class="offer-slide__badge">${offer.badge}</span>
          <img
            src="${offer.image}"
            alt="${offer.name} — ${formatGramsLabel(offer.grams)}"
            loading="${idx === 0 ? "eager" : "lazy"}"
          />
        </div>

        <div class="offer-slide__body">
          <span class="offer-slide__eyebrow">${offer.title}</span>
          <h3 class="offer-slide__name">${offer.name}</h3>
          <p class="offer-slide__desc">${offer.note}</p>

          <div class="offer-slide__meta">
            <span class="offer-slide__weight">
              <i class="fa-solid fa-scale-balanced"></i>
              ${formatGramsLabel(offer.grams)}
            </span>

            <div class="offer-slide__prices">
              <strong class="offer-slide__price">${formatMoney(offer.offerPrice)}</strong>
              ${
                offer.originalPrice
                  ? `<del class="offer-slide__old">${formatMoney(offer.originalPrice)}</del>`
                  : ""
              }
            </div>
          </div>

          <div class="offer-slide__actions">
            <button
              type="button"
              class="btn btn--primary offer-slide__add"
              data-add-offer="${idx}"
            >
              Add Offer To Cart <i class="fa-solid fa-bag-shopping"></i>
            </button>
            <a
              href="product.html?id=${encodeURIComponent(offer.productId)}"
              class="btn btn--outline"
            >
              Details
            </a>
          </div>
        </div>
      </article>
    `,
    )
    .join("");

  dotsWrap.innerHTML = offers
    .map(
      (_, idx) => `
      <button
        type="button"
        class="offers-slider__dot${idx === 0 ? " is-active" : ""}"
        data-offer-dot="${idx}"
        aria-label="Go to offer ${idx + 1}"
        aria-selected="${idx === 0 ? "true" : "false"}"
        role="tab"
      ></button>
    `,
    )
    .join("");

  const dots = $$("[data-offer-dot]", dotsWrap);

  const goTo = (index, resetTimer = false) => {
    activeIndex = (index + offers.length) % offers.length;
    track.style.transform = `translate3d(-${activeIndex * 100}%, 0, 0)`;

    dots.forEach((dot, idx) => {
      const isCurrent = idx === activeIndex;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });

    if (resetTimer) restartAutoplay();
  };

  const stopAutoplay = () => {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerId = setInterval(() => {
      goTo(activeIndex + 1, false);
    }, AUTOPLAY_MS);
  };

  const restartAutoplay = () => {
    stopAutoplay();
    startAutoplay();
  };

  prevBtn?.addEventListener("click", () => goTo(activeIndex - 1, true));
  nextBtn?.addEventListener("click", () => goTo(activeIndex + 1, true));

  dotsWrap.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-offer-dot]");
    if (!dot) return;
    goTo(+dot.dataset.offerDot, true);
  });

  track.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-offer]");
    if (!btn) return;

    const offer = offers[+btn.dataset.addOffer];
    if (!offer) return;

    const slideImg = btn.closest(".offer-slide")?.querySelector("img");
    if (typeof Store.fly === "function" && slideImg) {
      Store.fly(slideImg);
    }

    const addedGrams = Store.addOffer(offer);

    btn.classList.add("is-added");
    setTimeout(() => btn.classList.remove("is-added"), 650);

    if (typeof Store.toast === "function") {
      Store.toast(
        `${offer.name} (${formatGramsLabel(addedGrams)} — ${formatMoney(offer.offerPrice)}) added`,
        {
          img: offer.image,
          sub: `${offer.title} added to cart`,
          link: "cart.html",
          linkText: "View cart",
        },
      );
    }
  });

  sliderBox?.addEventListener("mouseenter", stopAutoplay);
  sliderBox?.addEventListener("mouseleave", startAutoplay);
  sliderBox?.addEventListener("focusin", stopAutoplay);
  sliderBox?.addEventListener("focusout", startAutoplay);

  let touchStartX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
      stopAutoplay();
    },
    { passive: true },
  );

  track.addEventListener(
    "touchend",
    (e) => {
      const diffX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diffX) > 45) {
        goTo(activeIndex + (diffX < 0 ? 1 : -1), false);
      }
      startAutoplay();
    },
    { passive: true },
  );

  goTo(0, false);
  startAutoplay();
})();

/* =========================
   7b. Combo Bundles (Multi-Item Offers)
========================= */
(() => {
  const wrap = $("#comboBundlesGrid");
  if (
    !wrap ||
    typeof Store === "undefined" ||
    typeof PRODUCTS === "undefined"
  ) {
    return;
  }

  const COMBO_BUNDLES = [
    {
      id: "combo-harvest-royal",
      badge: "Save 200 EGP",
      title: "Harvest Family Tea & Herbs Box",
      subtitle: "1kg + 500g + 250g + 250g",
      image: "images/product/1 original tea.webp",
      offerPrice: 900,
      comparePrice: 1100,
      items: [
        { productId: "1", grams: 1000 }, // 1kg Original Ceylon Tea
        { productId: "2", grams: 500 }, // 500g Classic Green Tea
        { productId: "4", grams: 250 }, // 250g Chamomile & Mint Blend
        { productId: "9", grams: 250 }, // 250g Whole Cloves
      ],
    },
    {
      id: "combo-morning-wellness",
      badge: "Bundle Deal",
      title: "Daily Ritual & Spice Bundle",
      subtitle: "500g + 500g + 250g",
      image: "images/product/5 oolong tea.webp",
      offerPrice: 650,
      comparePrice: 790,
      items: [
        { productId: "5", grams: 500 }, // 500g High Mountain Oolong
        { productId: "3", grams: 500 }, // 500g Amber Leaf Tea
        { productId: "11", grams: 250 }, // 250g Coriander & Fennel Seeds
      ],
    },
    {
      id: "combo-botanical-box",
      badge: "Limited Box",
      title: "Floral & Herbal Collection",
      subtitle: "500g + 250g + 250g",
      image: "images/product/6 floral tea.webp",
      offerPrice: 520,
      comparePrice: 640,
      items: [
        { productId: "6", grams: 500 }, // 500g Rose & Hibiscus Petals
        { productId: "8", grams: 250 }, // 250g Ceremonial Matcha
        { productId: "12", grams: 250 }, // 250g Star & Sweet Anise
      ],
    },
  ];

  const bundles = COMBO_BUNDLES.map((b) => {
    const resolvedItems = (b.items || [])
      .map((it) => {
        const prod = Store.byId(it.productId);
        if (!prod) return null;
        const grams = Store.clampGrams(it.grams);
        const regularLinePrice = Store.priceForGrams(prod, grams);
        return {
          productId: String(prod.id),
          name: prod.name,
          image: prod.image,
          grams,
          regularLinePrice,
        };
      })
      .filter(Boolean);

    const calcRegular = resolvedItems.reduce(
      (sum, i) => sum + i.regularLinePrice,
      0,
    );
    const totalGrams = resolvedItems.reduce((sum, i) => sum + i.grams, 0);
    const oldPrice =
      b.comparePrice && b.comparePrice > b.offerPrice
        ? Number(b.comparePrice)
        : calcRegular > b.offerPrice
          ? Number(calcRegular.toFixed(2))
          : null;
    const saved = oldPrice
      ? Math.max(0, Number((oldPrice - b.offerPrice).toFixed(2)))
      : 0;

    return {
      ...b,
      resolvedItems,
      totalGrams,
      oldPrice,
      saved,
    };
  }).filter((b) => b.resolvedItems.length > 0);

  if (!bundles.length) return;

  const splitBundlePrice = (items, targetPrice) => {
    const weights = items.map((i) => i.regularLinePrice || 1);
    const totalW = weights.reduce((a, b) => a + b, 0) || 1;
    let allocated = 0;

    return items.map((item, idx) => {
      const share =
        idx === items.length - 1
          ? Number((targetPrice - allocated).toFixed(2))
          : Number(((targetPrice * weights[idx]) / totalW).toFixed(2));
      allocated += share;
      return {
        productId: item.productId,
        grams: item.grams,
        price: share,
      };
    });
  };

  wrap.innerHTML = bundles
    .map(
      (b, idx) => `
      <article class="combo-card" data-bundle-index="${idx}">
        <div class="combo-card__media">
          <span class="combo-card__badge">${b.badge || "Bundle"}</span>
          <img src="${b.image}" alt="${b.title}" loading="lazy" />
        </div>

        <div class="combo-card__body">
          <div class="combo-card__top">
            <span class="combo-card__weight">
              <i class="fa-solid fa-scale-balanced"></i>
              Total: ${Store.formatGrams(b.totalGrams)}
            </span>
            ${b.saved > 0 ? `<span class="combo-card__save">Save ${Store.money(b.saved)}</span>` : ""}
          </div>

          <h3 class="combo-card__title">${b.title}</h3>

          <ul class="combo-card__items">
            ${b.resolvedItems
              .map(
                (it) => `
              <li>
                <span class="combo-card__item-name">${it.name}</span>
                <strong class="combo-card__item-qty">${Store.formatGrams(it.grams)}</strong>
              </li>
            `,
              )
              .join("")}
          </ul>

          <div class="combo-card__foot">
            <div class="combo-card__prices">
              <strong class="combo-card__price">${Store.money(b.offerPrice)}</strong>
              ${b.oldPrice ? `<del class="combo-card__old">${Store.money(b.oldPrice)}</del>` : ""}
            </div>

            <button
              type="button"
              class="btn btn--primary btn--sm combo-card__add"
              data-add-combo="${idx}"
            >
              Add Bundle <i class="fa-solid fa-bag-shopping"></i>
            </button>
          </div>
        </div>
      </article>
    `,
    )
    .join("");

  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-combo]");
    if (!btn) return;

    const bundle = bundles[+btn.dataset.addCombo];
    if (!bundle || typeof Store.addBundle !== "function") return;

    const img = btn
      .closest(".combo-card")
      ?.querySelector(".combo-card__media img");
    if (typeof Store.fly === "function" && img) {
      Store.fly(img);
    }

    const lines = splitBundlePrice(bundle.resolvedItems, bundle.offerPrice);
    Store.addBundle({
      id: `${bundle.id}-${Date.now()}`,
      title: bundle.title,
      lines,
    });

    btn.classList.add("is-added");
    const origHtml = btn.innerHTML;
    btn.textContent = "Added!";
    setTimeout(() => {
      btn.classList.remove("is-added");
      btn.innerHTML = origHtml;
    }, 1100);

    if (typeof Store.toast === "function") {
      Store.toast(`${bundle.title} added to cart`, {
        img: bundle.image,
        sub: `${Store.formatGrams(bundle.totalGrams)} • ${Store.money(bundle.offerPrice)}`,
        link: "cart.html",
        linkText: "View cart",
      });
    }
  });
})();

/* =========================
   8. Products catalog & filters (products.html)
========================= */
(() => {
  const grid = $("#grid");
  if (!grid) return;

  const catList = $("#catList");
  const q = $("#q");
  const sort = $("#sort");
  const price = $("#price");
  const priceOut = $("#priceOut");
  const count = $("#count");
  const empty = $("#empty");
  const filtersBox = $("#filters");
  const shopStripRow = $("#shopStripRow");
  const shopStripTitle = $("#shopStripTitle");
  const params = new URLSearchParams(location.search);

  const findCatById = (id) => CATEGORIES.find((c) => c.id === id) || null;
  const findCatBySubId = (subId) =>
    CATEGORIES.find((c) => (c.subCats || []).some((s) => s.id === subId)) ||
    null;

  // صور أو أيقونات اختيارية لدواير الأقسام الرئيسية
  const categoryCircleImages = {
    tea: "images/product/1 original tea.webp",
    herbs: "images/product/4 herbal tea.webp",
    spices: "images/product/9 clove.webp",
    powders: "images/product/14 black seeds.webp",
  };

  const categoryCircleIcons = {
    tea: "fa-mug-hot",
    herbs: "fa-leaf",
    spices: "fa-seedling",
    powders: "fa-mortar-pestle",
  };

  // إنشاء حاوية الـ Subcategories داخل الـ Sidebar
  let subBox = $("#subCatBox");
  if (!subBox && filtersBox) {
    subBox = document.createElement("div");
    subBox.className = "fbox fbox--sub";
    subBox.id = "subCatBox";
    subBox.hidden = true;
    subBox.innerHTML = `
      <div class="fsub-head">
        <h2 class="fbox__title" id="subCatTitle">Subcategories</h2>
        <span class="fsub-badge" id="subCatParentName"></span>
      </div>
      <div class="fsubcats" id="subCatList"></div>
    `;
    const firstBox = $(".fbox", filtersBox);
    firstBox?.insertAdjacentElement("afterend", subBox);
  }
  const subCatList = $("#subCatList");
  const subCatParentName = $("#subCatParentName");

  const prices = PRODUCTS.map((p) => p.price);
  const MAX = Math.max(...prices);
  if (price) {
    price.min = Math.floor(Math.min(...prices) / 10) * 10;
    price.max = MAX;
    price.value = MAX;
  }

  const rawParam = (params.get("cat") || "").toLowerCase();
  const matchedMainCat = findCatById(rawParam);
  const matchedParentCat = !matchedMainCat ? findCatBySubId(rawParam) : null;

  const state = {
    cat: matchedMainCat
      ? matchedMainCat.id
      : matchedParentCat
        ? matchedParentCat.id
        : "all",
    subCat: matchedParentCat ? rawParam : "all",
    q: (params.get("q") || "").trim().toLowerCase(),
    sort: "default",
    max: MAX,
  };

  // navbar + drawer search inputs share the same filter as the sidebar #q
  const navInputs = [$("#navSearchInput"), $("#drawerSearchInput")].filter(
    Boolean,
  );
  const setSearchText = (value) => {
    if (q) q.value = value;
    navInputs.forEach((input) => (input.value = value));
  };
  setSearchText((params.get("q") || "").trim());

  let lastStripMode = "";

  function getFilteredList() {
    return PRODUCTS.filter((p) => {
      const matchCat = state.cat === "all" || p.cat === state.cat;
      const matchSub =
        state.cat === "all" ||
        state.subCat === "all" ||
        p.subCat === state.subCat;
      const matchPrice = p.price <= state.max;
      const matchSearch = p.name.toLowerCase().includes(state.q);
      return matchCat && matchSub && matchPrice && matchSearch;
    });
  }

  const circleHTML = ({ kind, value, label, active, disc }) => `
    <button type="button" class="shop-circle${active ? " is-active" : ""}"
      data-kind="${kind}" data-value="${value}" aria-pressed="${active}">
      <span class="shop-circle__disc">${disc}</span>
      <span class="shop-circle__label">${label}</span>
    </button>
  `;

  function renderStrip() {
    if (!shopStripRow) return;
    const activeCatObj = findCatById(state.cat);
    const hasSubCats = Boolean(
      activeCatObj && (activeCatObj.subCats || []).length,
    );
    const mode = state.cat !== "all" && hasSubCats ? "subcats" : "categories";
    let html = "";

    if (mode === "categories") {
      if (shopStripTitle) shopStripTitle.textContent = "Categories";
      html += circleHTML({
        kind: "cat",
        value: "all",
        label: "All",
        active: state.cat === "all",
        disc: `<span class="shop-circle__all">All</span>`,
      });

      CATEGORIES.forEach((c) => {
        const sample = PRODUCTS.find((p) => p.cat === c.id);
        const img = categoryCircleImages[c.id] || (sample && sample.image);
        html += circleHTML({
          kind: "cat",
          value: c.id,
          label: c.name,
          active: state.cat === c.id,
          disc: img
            ? `<img class="shop-circle__img" src="${img}" alt="${c.name}" />`
            : `<i class="fa-solid ${categoryCircleIcons[c.id] || "fa-leaf"}"></i>`,
        });
      });
    } else {
      if (shopStripTitle) {
        shopStripTitle.textContent = `${activeCatObj.name} — Types`;
      }
      html += circleHTML({
        kind: "subcat",
        value: "all",
        label: `All ${activeCatObj.name}`,
        active: state.subCat === "all",
        disc: `<span class="shop-circle__all">All<br />Types</span>`,
      });

      (activeCatObj.subCats || []).forEach((sub) => {
        const sample = PRODUCTS.find(
          (p) => p.cat === state.cat && p.subCat === sub.id,
        );
        html += circleHTML({
          kind: "subcat",
          value: sub.id,
          label: sub.name,
          active: state.subCat === sub.id,
          disc: sample?.image
            ? `<img class="shop-circle__img" src="${sample.image}" alt="${sub.name}" />`
            : `<span class="shop-circle__text">${sub.name}</span>`,
        });
      });
    }

    shopStripRow.innerHTML = html;
    if (lastStripMode !== mode) {
      shopStripRow.scrollLeft = 0;
      lastStripMode = mode;
    }
  }

  function renderCats() {
    if (!catList) return;
    const all = [{ id: "all", name: "All Attara", subCats: [] }, ...CATEGORIES];

    catList.innerHTML = all
      .map((c) => {
        const n =
          c.id === "all"
            ? PRODUCTS.length
            : PRODUCTS.filter((p) => p.cat === c.id).length;
        const subCount = (c.subCats || []).length;
        return `
          <button type="button" class="fcat${state.cat === c.id ? " active" : ""}" data-cat="${c.id}">
            <span class="fcat__label">
              <span>${c.name}</span>
              ${subCount ? `<em class="fcat__tag">${subCount} types</em>` : ""}
            </span>
            <small>${n}</small>
          </button>
        `;
      })
      .join("");

    const activeCategoryObj = findCatById(state.cat);
    const activeSubCats = activeCategoryObj?.subCats || [];

    if (subBox && subCatList) {
      const shouldShow = state.cat !== "all" && activeSubCats.length > 0;
      subBox.hidden = !shouldShow;

      if (shouldShow) {
        if (subCatParentName) {
          subCatParentName.textContent = activeCategoryObj.name;
        }

        const subOptions = [
          { id: "all", name: `All ${activeCategoryObj.name}` },
          ...activeSubCats,
        ];

        subCatList.innerHTML = subOptions
          .map((sub) => {
            const n =
              sub.id === "all"
                ? PRODUCTS.filter((p) => p.cat === state.cat).length
                : PRODUCTS.filter(
                    (p) => p.cat === state.cat && p.subCat === sub.id,
                  ).length;
            const isActive = state.subCat === sub.id;
            return `
              <button
                type="button"
                class="fsubcat${isActive ? " active" : ""}"
                data-subcat="${sub.id}"
                aria-pressed="${isActive}"
              >
                <span class="fsubcat__name">${sub.name}</span>
                <span class="fsubcat__count">${n}</span>
              </button>
            `;
          })
          .join("");
      }
    }
  }

  function render() {
    const list = getFilteredList();
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    if (state.sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.map(renderProductCard).join("");
    if (empty) empty.hidden = list.length > 0;
    if (count) {
      count.textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    }
    if (priceOut) {
      priceOut.textContent = `Up to ${state.max} EGP / ${Store.config.baseGrams}g`;
    }

    const activeCatObj = findCatById(state.cat);
    let headingName = "All Attara";
    if (activeCatObj) {
      if (state.subCat === "all") {
        headingName = activeCatObj.name;
      } else {
        const subObj = (activeCatObj.subCats || []).find(
          (s) => s.id === state.subCat,
        );
        headingName = subObj
          ? `${activeCatObj.name} — ${subObj.name}`
          : activeCatObj.name;
      }
    }

    if ($("#pageTitle")) $("#pageTitle").textContent = headingName;
    if ($("#crumbCat")) $("#crumbCat").textContent = headingName;
    document.title = `${headingName} | Harvest`;

    renderStrip();
    renderCats();
    Store.paintWish();
  }

  const syncCatUrl = () => {
    const url = new URL(location.href);
    state.cat === "all"
      ? url.searchParams.delete("cat")
      : url.searchParams.set("cat", state.cat);
    history.replaceState(null, "", url);
  };

  shopStripRow?.addEventListener("click", (e) => {
    const btn = e.target.closest(".shop-circle");
    if (!btn) return;
    if (btn.dataset.kind === "cat") {
      state.cat = btn.dataset.value;
      state.subCat = "all";
      syncCatUrl();
    } else if (btn.dataset.kind === "subcat") {
      state.subCat = btn.dataset.value;
    }
    render();
  });

  catList?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    state.subCat = "all";
    syncCatUrl();
    render();
  });

  subCatList?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-subcat]");
    if (!b) return;
    state.subCat = b.dataset.subcat;
    render();
  });

  [q, ...navInputs].forEach((input) =>
    input?.addEventListener("input", () => {
      state.q = input.value.trim().toLowerCase();
      [q, ...navInputs].forEach((other) => {
        if (other && other !== input) other.value = input.value;
      });
      render();
    }),
  );

  sort?.addEventListener("change", () => {
    state.sort = sort.value;
    render();
  });

  price?.addEventListener("input", () => {
    state.max = +price.value;
    render();
  });

  $("#resetFilters")?.addEventListener("click", () => {
    Object.assign(state, {
      cat: "all",
      subCat: "all",
      q: "",
      sort: "default",
      max: MAX,
    });
    setSearchText("");
    if (sort) sort.value = "default";
    if (price) price.value = MAX;
    history.replaceState(null, "", location.pathname);
    render();
  });

  $("#filterBtn")?.addEventListener("click", () => {
    const filters = $("#filters");
    if (!filters) return;
    const open = filters.classList.toggle("open");
    $("#filterBtn").setAttribute("aria-expanded", open);
  });

  $("#resetFilters2")?.addEventListener("click", () =>
    $("#resetFilters")?.click(),
  );

  render();
})();

/* =========================
   9. Single product & related products (product.html)
========================= */
(() => {
  const detailWrap = $("#productDetail");
  if (!detailWrap) return;

  const params = new URLSearchParams(location.search);
  const product = Store.byId(params.get("id")) || PRODUCTS[0];
  if (!product) return;

  let selectedGrams = Store.defaultGramsFor(product);
  let selectedQty = 1;

  const clampQty = (q) => {
    const n = parseInt(q, 10);
    if (Number.isNaN(n)) return 1;
    return Math.max(1, Math.min(99, n));
  };

  const totalSelectionGrams = () => selectedGrams * selectedQty;
  const totalSelectionPrice = () =>
    Store.priceForGrams(product, selectedGrams) * selectedQty;

  const presetsHtml = Store.config.presets
    .map(
      (g) =>
        `<button type="button" class="gram-chip${selectedGrams === g ? " active" : ""}" data-grams="${g}">${g >= 1000 ? `${g / 1000}kg` : `${g}g`}</button>`,
    )
    .join("");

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

  /* ---------- Urgency (countdown / stock / viewers) + bundle markup ---------- */
  const hasOld = product.oldPrice > product.price;
  const offerEndTs = product.offerEnds
    ? new Date(product.offerEnds).getTime()
    : NaN;
  const hasStock =
    Number.isFinite(product.stockGrams) && product.stockGrams > 0;
  const cdBox = (id, label) =>
    `<div class="pp-cd__box"><span class="pp-cd__num" id="${id}">00</span><span class="pp-cd__lbl">${label}</span></div>`;

  const urgencyHTML =
    Number.isFinite(offerEndTs) || hasStock || product.viewers != null
      ? `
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
      <div class="pp-stock${product.stockGrams <= 1000 ? " is-critical" : ""}">
        <span class="pp-stock__text"><i class="fa-solid fa-fire-flame-curved" aria-hidden="true"></i> ${product.stockGrams <= 3000 ? `Only <b>${Store.formatGrams(product.stockGrams)}</b> left in stock` : "In stock"}</span>
        <div class="pp-stock__bar"><span style="width:${Math.min(100, (product.stockGrams / 3000) * 100)}%"></span></div>
      </div>`
          : ""
      }
      ${
        product.viewers != null
          ? `<p class="pp-viewers"><span class="pp-viewers__dot" aria-hidden="true"></span><b>${product.viewers}</b> people are viewing this right now</p>`
          : ""
      }
    </div>`
      : "";

  const bundle = product.bundle || null;
  const bPicks = bundle ? bundle.picks || 2 : 0;
  const bGrams = bundle ? bundle.grams || 100 : 0;
  const pickPool = bundle
    ? (bundle.pickIds && bundle.pickIds.length
        ? bundle.pickIds
        : [
            product.id,
            ...PRODUCTS.filter(
              (p) => p.id !== product.id && p.cat === product.cat,
            )
              .slice(0, 5)
              .map((p) => p.id),
          ]
      )
        .map((id) => Store.byId(id))
        .filter(Boolean)
    : [];
  const bGifts = bundle
    ? (bundle.giftIds || []).map((id) => Store.byId(id)).filter(Boolean)
    : [];
  const bGiftGrams = bundle ? bundle.giftGrams || 50 : 0;

  const bundleHTML = bundle
    ? `
    <div class="bp" id="ppBundle">
      <div class="bp-head">
        <span class="bp-tag">Bundle offer</span>
        <strong class="bp-title">Choose ${bPicks} × ${Store.formatGrams(bGrams)} for ${Store.money(bundle.price)}${bGifts.length ? " + free gift" : ""}</strong>
        <span class="bp-save" id="bpSave"></span>
      </div>
      <div class="bp-progress" aria-hidden="true"><span id="bpBar"></span></div>
      <div class="bp-slots" id="bpSlots"></div>
      <div class="bp-panel-wrap" id="bpPanel" aria-live="polite"></div>
      <div class="bp-foot" id="bpFoot"></div>
    </div>`
    : "";

  document.title = `${product.name} | Harvest`;
  if ($("#pdTitle")) $("#pdTitle").textContent = product.name;
  if ($("#pdCrumbCat")) {
    $("#pdCrumbCat").textContent = Store.catName(product.cat);
    $("#pdCrumbCat").href =
      `products.html?cat=${encodeURIComponent(product.cat)}`;
  }
  if ($("#pdCrumbName")) $("#pdCrumbName").textContent = product.name;

  detailWrap.innerHTML = `
    <div class="pd__grid">
      <div class="pd__media">
        <img id="pdImg" src="${product.image}" alt="${product.name}" />
      </div>

      <div class="pd__info">
        <span class="pd__cat">${Store.catName(product.cat)}</span>
        ${badgesFor(product) ? `<div class="pc-badges pc-badges--inline">${badgesFor(product)}</div>` : ""}
        <h2 class="pd__name">${product.name}</h2>
        <p class="pd__base-rate">Base price: <strong>${Store.money(product.price)}</strong> ${hasOld ? `<s class="pc-old">${Store.money(product.oldPrice)}</s> ` : ""}per ${Store.config.baseGrams}g</p>
        ${urgencyHTML}
        <p class="pd__desc">${product.desc || "Freshly sourced natural botanicals weighed to order."}</p>

        <div class="pd__grams-box">
          <div class="pd__field-group">
            <label for="pdGramsInput">Weight per pack (in grams)</label>
            <div class="pd__presets" id="pdPresets">${presetsHtml}</div>

            <div class="pd__stepper-row">
              <div class="qty qty--grams" role="group" aria-label="Weight in grams">
                <button type="button" id="pdDec" aria-label="Decrease grams">
                  <i class="fa-solid fa-minus"></i>
                </button>
                <input
                  type="number"
                  id="pdGramsInput"
                  min="${Store.config.minGrams}"
                  max="${Store.config.maxGrams}"
                  step="${Store.config.stepGrams}"
                  value="${selectedGrams}"
                />
                <span class="qty__unit">g</span>
                <button type="button" id="pdInc" aria-label="Increase grams">
                  <i class="fa-solid fa-plus"></i>
                </button>
              </div>

              <div class="pd__field-group pd__field-group--inline">
                <label for="pdQtyInput">Packs Qty</label>
                <div class="qty" role="group" aria-label="Number of packs">
                  <button type="button" id="pdQtyDec" aria-label="Decrease quantity">
                    <i class="fa-solid fa-minus"></i>
                  </button>
                  <input
                    type="number"
                    id="pdQtyInput"
                    min="1"
                    max="99"
                    value="${selectedQty}"
                  />
                  <button type="button" id="pdQtyInc" aria-label="Increase quantity">
                    <i class="fa-solid fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="pd__summary-bar">
            <div class="pd__total-weight">
              <span>Total Weight</span>
              <strong id="pdTotalWeight">${Store.formatGrams(totalSelectionGrams())}</strong>
            </div>
            <div class="pd__calc-price">
              <span>Total Price</span>
              <strong id="pdCalcPrice">${Store.money(totalSelectionPrice())}</strong>
            </div>
          </div>
        </div>

        <div class="pd__actions">
          <button type="button" class="btn btn--primary" id="pdAddBtn">
            Add To Cart (${Store.formatGrams(totalSelectionGrams())}) <i class="fa-solid fa-bag-shopping"></i>
          </button>
          <button type="button" class="btn btn--outline pd__wish-btn" id="pdWishBtn" aria-pressed="false">
            <i class="fa-regular fa-heart"></i> <span>Save</span>
          </button>
        </div>

        ${bundleHTML}
      </div>
    </div>
  `;

  /* ---------- Video + Description (side by side) and Reviews ---------- */
  const longDesc =
    product.longDesc ||
    product.desc ||
    "Freshly sourced natural botanicals weighed to order.";

  detailWrap.closest("section")?.insertAdjacentHTML(
    "afterend",
    `
    <section class="hv-block" id="hvMedia">
      <div class="container">
        <div class="hv-media${product.videoOrientation === "portrait" ? " is-portrait" : ""}" id="hvMediaBox">
          <div class="hv-media__grid">
            <div class="hv-media__video">
              <div class="hv-video" id="hvVideoFrame">
                <video controls preload="metadata" playsinline poster="${product.image}" id="hvVideo">
                  <source src="${esc(product.video || `videos/${product.id}.mp4`)}" type="video/mp4" />
                </video>
              </div>
            </div>
            <div class="hv-media__text">
              <h2 class="hv-h2">Description</h2>
              <p>${esc(longDesc)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="hv-block" id="reviews">
      <div class="container">
        <h2 class="hv-h2">Customer reviews</h2>
        <div class="hv-reviews__grid">
          <div id="rvSummary"></div>
          <form class="rv-form" id="rvForm" novalidate>
            <h3>Write a review</h3>
            <div class="rv-stars-input" id="rvStarsInput" role="radiogroup" aria-label="Your rating">
              ${[1, 2, 3, 4, 5]
                .map(
                  (i) =>
                    `<button type="button" role="radio" aria-checked="false" aria-label="${i} star${i > 1 ? "s" : ""}" data-star="${i}"><i class="fa-regular fa-star"></i></button>`,
                )
                .join("")}
            </div>
            <label class="rv-field">Your name
              <input id="rvName" type="text" maxlength="40" placeholder="Your name" required />
            </label>
            <label class="rv-field">Your review
              <textarea id="rvText" rows="4" maxlength="600" placeholder="How was the taste and quality?" required></textarea>
            </label>
            <p class="rv-error" id="rvError" role="alert" hidden></p>
            <button type="submit" class="btn btn--primary rv-submit">Submit review</button>
          </form>
        </div>
        <div class="rv-list" id="rvList"></div>
      </div>
    </section>`,
  );

  const gramsInput = $("#pdGramsInput");
  const qtyInput = $("#pdQtyInput");
  const totalWeightEl = $("#pdTotalWeight");
  const calcPriceEl = $("#pdCalcPrice");
  const addBtn = $("#pdAddBtn");
  const wishBtn = $("#pdWishBtn");

  const syncSelectionUI = (g = selectedGrams, q = selectedQty) => {
    selectedGrams = Store.clampGrams(g);
    selectedQty = clampQty(q);

    if (gramsInput) gramsInput.value = selectedGrams;
    if (qtyInput) qtyInput.value = selectedQty;

    const fullGrams = totalSelectionGrams();
    if (totalWeightEl) {
      totalWeightEl.textContent = Store.formatGrams(fullGrams);
    }
    if (calcPriceEl) {
      calcPriceEl.textContent = Store.money(totalSelectionPrice());
    }
    if (addBtn) {
      addBtn.innerHTML = `Add To Cart (${Store.formatGrams(fullGrams)}) <i class="fa-solid fa-bag-shopping"></i>`;
    }
    $$("#pdPresets .gram-chip").forEach((chip) => {
      chip.classList.toggle("active", +chip.dataset.grams === selectedGrams);
    });
  };

  const syncSingleWish = () => {
    if (!wishBtn) return;
    const isLiked = Store.wishGet().includes(product.id);
    wishBtn.classList.toggle("is-liked", isLiked);
    wishBtn.setAttribute("aria-pressed", String(isLiked));
    const ic = wishBtn.querySelector("i");
    if (ic)
      ic.className = isLiked ? "fa-solid fa-heart" : "fa-regular fa-heart";
  };

  $("#pdPresets")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-grams]");
    if (!chip) return;
    syncSelectionUI(+chip.dataset.grams, selectedQty);
  });

  $("#pdDec")?.addEventListener("click", () => {
    syncSelectionUI(selectedGrams - Store.config.stepGrams, selectedQty);
  });

  $("#pdInc")?.addEventListener("click", () => {
    syncSelectionUI(selectedGrams + Store.config.stepGrams, selectedQty);
  });

  gramsInput?.addEventListener("change", () => {
    syncSelectionUI(gramsInput.value, selectedQty);
  });

  $("#pdQtyDec")?.addEventListener("click", () => {
    syncSelectionUI(selectedGrams, selectedQty - 1);
  });

  $("#pdQtyInc")?.addEventListener("click", () => {
    syncSelectionUI(selectedGrams, selectedQty + 1);
  });

  qtyInput?.addEventListener("change", () => {
    syncSelectionUI(selectedGrams, qtyInput.value);
  });

  addBtn?.addEventListener("click", () => {
    const fullGrams = totalSelectionGrams();
    if (hasStock && fullGrams > product.stockGrams) {
      Store.toast(
        `Only ${Store.formatGrams(product.stockGrams)} left in stock`,
        {
          type: "error",
        },
      );
      return;
    }
    const added = Store.add(product.id, fullGrams);
    Store.fly($("#pdImg"));
    Store.toast(`${product.name} (${Store.formatGrams(added)}) added to cart`, {
      img: product.image,
      sub: `Total weight in cart: ${Store.formatGrams(Store.totalGrams())}`,
      link: "cart.html",
      linkText: "View cart",
    });
  });

  wishBtn?.addEventListener("click", () => {
    const on = Store.wishToggle(product.id);
    syncSingleWish();
    Store.toast(
      on
        ? `${product.name} saved to wishlist`
        : `${product.name} removed from wishlist`,
      { img: product.image },
    );
  });

  window.addEventListener("wish:change", syncSingleWish);
  syncSingleWish();

  /* ---------- Countdown ---------- */
  if (Number.isFinite(offerEndTs)) {
    const pad = (n) => String(n).padStart(2, "0");
    const setCd = (id, v) => {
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
      setCd("#cdD", pad(Math.floor(sec / 86400)));
      setCd("#cdH", pad(Math.floor((sec % 86400) / 3600)));
      setCd("#cdM", pad(Math.floor((sec % 3600) / 60)));
      setCd("#cdS", pad(sec % 60));
    };
    tick();
    cdTimer = setInterval(tick, 1000);
  }

  /* ---------- Add-to-cart attention shake ---------- */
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

  /* ---------- Bundle builder (pick products, then a free gift) ---------- */
  if (bundle && pickPool.length) {
    const hasGift = bGifts.length > 0;
    const stepCount = bPicks + (hasGift ? 1 : 0);
    const picks = Array.from(
      { length: bPicks },
      (_, i) => pickPool[i % pickPool.length].id,
    );
    let gift = bGifts[0] || null;
    let step = 0;

    const root = $("#ppBundle");
    const slotsEl = $("#bpSlots");
    const panelEl = $("#bpPanel");
    const footEl = $("#bpFoot");
    const barEl = $("#bpBar");
    const saveEl = $("#bpSave");

    const normalTotal = () =>
      picks.reduce(
        (s, id) => s + Store.priceForGrams(Store.byId(id), bGrams),
        0,
      );

    const renderSlots = () => {
      const items = picks.map((id, i) => {
        const p = Store.byId(id);
        return {
          label: `Pick ${i + 1}`,
          img: p.image,
          meta: `${p.name} · ${bGrams}g`,
        };
      });
      if (hasGift && gift) {
        items.push({
          label: "Free gift",
          img: gift.image,
          meta: `${gift.name} · ${bGiftGrams}g`,
          gift: true,
        });
      }
      slotsEl.innerHTML = items
        .map(
          (it, i) => `
        <button type="button" class="bp-slot${i === step ? " is-active" : ""}${it.gift ? " is-gift" : ""}" data-step="${i}">
          <span class="bp-slot__img"><img src="${it.img}" alt="" /></span>
          <span class="bp-slot__label">${it.label}</span>
          <span class="bp-slot__meta">${esc(it.meta)}</span>
        </button>`,
        )
        .join("");
      barEl.style.width = `${((step + 1) / stepCount) * 100}%`;
      const saved = normalTotal() - bundle.price;
      saveEl.innerHTML =
        saved > 0
          ? `<s>${Store.money(normalTotal())}</s> Save ${Store.money(saved)}`
          : "";
    };

    const tile = (p, selected, dataAttr, priceHtml) => `
      <button type="button" class="bp-gift${selected ? " is-selected" : ""}" ${dataAttr}="${p.id}">
        <span class="bp-gift__img"><img src="${p.image}" alt="" loading="lazy" /></span>
        <span class="bp-gift__name">${esc(p.name)}</span>
        <span class="bp-gift__price">${priceHtml}</span>
        <i class="fa-solid fa-check bp-check" aria-hidden="true"></i>
      </button>`;

    const renderPanel = (animate) => {
      const cls = `bp-panel${animate ? " is-entering" : ""}`;
      if (step < bPicks) {
        panelEl.innerHTML = `
          <div class="${cls}">
            <div class="bp-panel__top">
              <h4>Choose product ${step + 1} (${Store.formatGrams(bGrams)})</h4>
              ${step > 0 ? `<button type="button" class="bp-copy" data-copy>Same as pick ${step}</button>` : ""}
            </div>
            <div class="bp-gifts" id="bpPicks">
              ${pickPool
                .map((p) =>
                  tile(
                    p,
                    p.id === picks[step],
                    "data-pick",
                    `${Store.money(Store.priceForGrams(p, bGrams))}`,
                  ),
                )
                .join("")}
            </div>
          </div>`;
      } else {
        panelEl.innerHTML = `
          <div class="${cls}">
            <div class="bp-panel__top"><h4>Pick your free gift (${Store.formatGrams(bGiftGrams)})</h4></div>
            <div class="bp-gifts" id="bpGifts">
              ${bGifts
                .map((g) =>
                  tile(
                    g,
                    g.id === gift.id,
                    "data-gift",
                    `<s>${Store.money(Store.priceForGrams(g, bGiftGrams))}</s> <b>FREE</b>`,
                  ),
                )
                .join("")}
            </div>
          </div>`;
      }
    };

    const renderFoot = () => {
      const last = step === stepCount - 1;
      const nextLabel = step + 1 < bPicks ? `Pick ${step + 2}` : "Choose gift";
      footEl.innerHTML = `
        ${step > 0 ? `<button type="button" class="bp-back" data-back><i class="fa-solid fa-arrow-left"></i> Back</button>` : "<span></span>"}
        <button type="button" class="bp-go${last ? " is-final" : ""}" data-next>
          ${last ? `Add bundle — ${Store.money(bundle.price)}` : `Next: ${nextLabel} <i class="fa-solid fa-arrow-right"></i>`}
        </button>`;
    };

    const goTo = (n) => {
      step = Math.max(0, Math.min(stepCount - 1, n));
      renderSlots();
      renderPanel(true);
      renderFoot();
    };

    const addBundle = () => {
      // split the bundle price across picks by their regular price
      const regs = picks.map((id) =>
        Store.priceForGrams(Store.byId(id), bGrams),
      );
      const sum = regs.reduce((a, b) => a + b, 0) || 1;
      let used = 0;
      const lines = picks.map((id, i) => {
        const price =
          i === picks.length - 1
            ? Number((bundle.price - used).toFixed(2))
            : Number(((bundle.price * regs[i]) / sum).toFixed(2));
        used += price;
        return { productId: id, grams: bGrams, price };
      });
      if (gift)
        lines.push({
          productId: gift.id,
          grams: bGiftGrams,
          price: 0,
          free: true,
        });

      Store.addBundle({
        id: `bundle-${product.id}-${picks.join("+")}-${gift ? gift.id : "x"}`,
        title: `Bundle: ${bundle.badge || `Buy ${bPicks}`}`,
        lines,
      });
      Store.fly($("#pdImg"));
      Store.toast(`Bundle added to cart`, {
        img: product.image,
        sub: `${bPicks} × ${Store.formatGrams(bGrams)}${gift ? ` + free ${gift.name}` : ""}`,
        link: "cart.html",
        linkText: "View cart",
      });
    };

    root.addEventListener("click", (e) => {
      const slot = e.target.closest(".bp-slot");
      if (slot) return goTo(Number(slot.dataset.step));
      if (e.target.closest("[data-back]")) return goTo(step - 1);
      if (e.target.closest("[data-next]")) {
        return step < stepCount - 1 ? goTo(step + 1) : addBundle();
      }
      if (e.target.closest("[data-copy]")) {
        picks[step] = picks[step - 1];
        renderSlots();
        renderPanel(false);
        return;
      }
      const pk = e.target.closest("[data-pick]");
      if (pk) {
        picks[step] = pk.dataset.pick;
        $$("#bpPicks .bp-gift").forEach((b) =>
          b.classList.toggle("is-selected", b === pk),
        );
        renderSlots();
        return;
      }
      const g = e.target.closest("[data-gift]");
      if (g) {
        gift = bGifts.find((x) => x.id === g.dataset.gift) || gift;
        $$("#bpGifts .bp-gift").forEach((b) =>
          b.classList.toggle("is-selected", b === g),
        );
        renderSlots();
      }
    });

    renderSlots();
    renderPanel(false);
    renderFoot();
  }

  /* ---------- Video orientation: reel (portrait) vs wide ---------- */
  const hvVid = $("#hvVideo");
  if (hvVid) {
    hvVid.querySelector("source")?.addEventListener("error", () => {
      const frame = $("#hvVideoFrame");
      if (frame) {
        frame.innerHTML = `<div class="hv-video__empty"><i class="fa-regular fa-circle-play" aria-hidden="true"></i><p>Video coming soon</p></div>`;
      }
    });
    if (!product.videoOrientation) {
      hvVid.addEventListener("loadedmetadata", () => {
        $("#hvMediaBox")?.classList.toggle(
          "is-portrait",
          hvVid.videoHeight > hvVid.videoWidth,
        );
      });
    }
  }

  /* ---------- Reviews (saved in this browser; connect a backend later) ---------- */
  const rvKey = `harvestReviews_${product.id}`;
  const rvLoad = () => {
    try {
      const r = JSON.parse(localStorage.getItem(rvKey));
      return Array.isArray(r) ? r : [];
    } catch {
      return [];
    }
  };
  const rvSave = (list) => {
    try {
      localStorage.setItem(rvKey, JSON.stringify(list));
    } catch {}
  };
  const rvStars = (n) =>
    [1, 2, 3, 4, 5]
      .map(
        (i) =>
          `<i class="fa-${i <= Math.round(n) ? "solid" : "regular"} fa-star" aria-hidden="true"></i>`,
      )
      .join("");

  let rvRating = 0;
  const rvBtns = $$("#rvStarsInput button");
  const rvPaint = (n) =>
    rvBtns.forEach((b, i) => {
      b.querySelector("i").className =
        `fa-${i < n ? "solid" : "regular"} fa-star`;
      b.setAttribute("aria-checked", String(i + 1 === rvRating));
    });
  $("#rvStarsInput")?.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-star]");
    if (!b) return;
    rvRating = Number(b.dataset.star);
    rvPaint(rvRating);
  });
  rvBtns.forEach((b, i) => {
    b.addEventListener("mouseenter", () => rvPaint(i + 1));
    b.addEventListener("mouseleave", () => rvPaint(rvRating));
  });

  const rvRender = () => {
    const list = rvLoad();
    const count = list.length;
    const avg = count ? list.reduce((a, r) => a + r.rating, 0) / count : 0;
    const bars = [5, 4, 3, 2, 1]
      .map((n) => {
        const c = list.filter((r) => r.rating === n).length;
        const pct = count ? Math.round((c / count) * 100) : 0;
        return `<div class="rv-bar"><span>${n}</span><i class="fa-solid fa-star" aria-hidden="true"></i><div class="rv-bar__track"><div class="rv-bar__fill" style="width:${pct}%"></div></div><span class="rv-bar__n">${c}</span></div>`;
      })
      .join("");
    $("#rvSummary").innerHTML = `
      <div class="rv-avg">
        <strong>${count ? avg.toFixed(1) : "–"}</strong>
        <div><div class="rv-stars">${rvStars(avg)}</div><span>${count} ${count === 1 ? "review" : "reviews"}</span></div>
      </div>
      ${bars}`;
    $("#rvList").innerHTML = count
      ? list
          .map(
            (r) => `
          <article class="rv-item">
            <header><strong>${esc(r.name)}</strong><time>${esc(r.date)}</time></header>
            <div class="rv-stars">${rvStars(r.rating)}</div>
            <p>${esc(r.text)}</p>
          </article>`,
          )
          .join("")
      : `<p class="rv-empty">Be the first to review this product.</p>`;
  };
  rvRender();

  $("#rvForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#rvName").value.trim();
    const text = $("#rvText").value.trim();
    const err = $("#rvError");
    if (!rvRating || !name || !text) {
      err.textContent = !rvRating
        ? "Please choose a star rating."
        : "Please add your name and review.";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const list = rvLoad();
    list.unshift({
      name,
      text,
      rating: rvRating,
      date: new Date().toLocaleDateString("en-GB"),
    });
    rvSave(list);
    e.target.reset();
    rvRating = 0;
    rvPaint(0);
    rvRender();
    Store.toast("Thank you!", { sub: "Your review was added." });
  });

  /* ---------- Reveal sections on scroll ---------- */
  const revealEls = [...$$(".hv-block"), ...$$(".related-products")];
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

  /* ---------- Related Products ---------- */
  const relatedGrid = $("#relatedGrid");
  if (relatedGrid) {
    const sameCat = PRODUCTS.filter(
      (p) => p.id !== product.id && p.cat === product.cat,
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.cat !== product.cat,
    );
    const relatedList = [...sameCat, ...others].slice(0, 6);

    relatedGrid.innerHTML = relatedList.map(renderProductCard).join("");
    Store.paintWish();
  }
})();

/* =========================
   10. Cart page & checkout in grams (cart.html)
========================= */
(() => {
  const cartList = $("#cartList");
  if (!cartList) return;

  const S = Store;
  const FREE_FROM = 500,
    SHIP_FEE = 40,
    COUPONS = { TEA10: 0.1 };

  let coupon = null;
  try {
    coupon = localStorage.getItem("harvest_tea_coupon");
  } catch (e) {}
  if (!COUPONS[coupon]) coupon = null;

  const saveCoupon = (c) => {
    try {
      c
        ? localStorage.setItem("harvest_tea_coupon", c)
        : localStorage.removeItem("harvest_tea_coupon");
    } catch (e) {}
  };

  function totals() {
    const items = S.get()
      .map((i) => {
        const prod = S.byId(i.id);
        if (!prod) return null;
        const grams = S.clampGrams(i.grams);
        const linePrice =
          i.customPrice !== null && i.customPrice !== undefined
            ? Number(i.customPrice)
            : S.priceForGrams(prod, grams);
        return {
          ...prod,
          id: String(prod.id),
          offerId: i.offerId || null,
          offerLabel: i.offerLabel || null,
          locked: !!i.locked,
          grams,
          linePrice,
        };
      })
      .filter(Boolean);

    const sub = items.reduce((s, i) => s + i.linePrice, 0);
    const gramsTotal = items.reduce((s, i) => s + i.grams, 0);
    const ship = sub === 0 || sub >= FREE_FROM ? 0 : SHIP_FEE;
    const disc = coupon ? sub * COUPONS[coupon] : 0;
    return {
      items,
      sub,
      count: items.length,
      gramsTotal,
      ship,
      disc,
      total: sub + ship - disc,
    };
  }

  function render() {
    const t = totals();
    document.body.classList.toggle("cart-is-empty", t.items.length === 0);

    cartList.innerHTML = t.items.length
      ? t.items
          .map(
            (p) => `
        <article class="ci" data-id="${p.id}" data-offer-id="${p.offerId || ""}">
          <a href="${S.productUrl(p.id)}" class="ci__img"><img src="${p.image}" alt="${p.name}" /></a>
          <div class="ci__info">
            <span class="ci__cat">${S.catName(p.cat)}${p.offerLabel ? ` • ${p.offerLabel}` : ""}</span>
            <h3><a href="${S.productUrl(p.id)}">${p.name}</a></h3>
            <span class="ci__unit">${
              p.offerLabel
                ? `Offer bundle (${p.grams}g)`
                : `${S.money(p.price)} per ${S.config.baseGrams}g`
            }</span>
          </div>
          ${
            p.locked
              ? `<div class="ci__locked"><i class="fa-solid fa-lock" aria-hidden="true"></i> ${p.grams}g</div>`
              : `          <div class="qty qty--grams" role="group" aria-label="Weight in grams">
            <button type="button" data-act="dec" aria-label="Decrease grams"><i class="fa-solid fa-minus"></i></button>
            <input
              type="number"
              min="${S.config.minGrams}"
              max="${S.config.maxGrams}"
              step="${S.config.stepGrams}"
              value="${p.grams}"
              aria-label="Grams"
            />
            <span class="qty__unit">g</span>
            <button type="button" data-act="inc" aria-label="Increase grams"><i class="fa-solid fa-plus"></i></button>
          </div>`
          }
          <strong class="ci__total">${p.linePrice === 0 ? "FREE" : S.money(p.linePrice)}</strong>
          <button type="button" class="ci__rm" data-act="rm"><i class="fa-regular fa-trash-can"></i><span>Remove</span></button>
        </article>`,
          )
          .join("")
      : `<div class="cart-empty"><i class="fa-solid fa-mug-hot"></i><h3>Your cart is empty</h3>
         <p>Add something from our collection and it will show up here.</p>
         <a class="btn btn--primary" href="products.html">Shop Now</a></div>`;

    if ($("#sItems")) {
      $("#sItems").textContent = `${t.count} (${S.formatGrams(t.gramsTotal)})`;
    }
    if ($("#sSub")) $("#sSub").textContent = S.money(t.sub);
    if ($("#sShip"))
      $("#sShip").textContent = t.ship ? S.money(t.ship) : "Free";
    if ($("#sDisc"))
      $("#sDisc").textContent = (t.disc ? "- " : "") + S.money(t.disc);
    if ($("#sTotal")) $("#sTotal").textContent = S.money(t.total);
    if ($("#couponInput")) $("#couponInput").value = coupon || "";

    const left = FREE_FROM - t.sub;
    if ($("#shipBar")) {
      $("#shipBar").style.width =
        Math.min(100, (t.sub / FREE_FROM) * 100) + "%";
    }
    if ($("#shipMsg")) {
      $("#shipMsg").textContent =
        t.sub === 0
          ? `Free delivery on orders over ${FREE_FROM} EGP`
          : left > 0
            ? `Add ${S.money(left)} more for free delivery`
            : "You've unlocked free delivery!";
    }

    if ($("#recap")) {
      $("#recap").innerHTML = t.items
        .map(
          (p) => `
        <li><img src="${p.image}" alt="" /><span>${p.name} <small>(${p.grams}g)</small></span><b>${p.linePrice === 0 ? "FREE" : S.money(p.linePrice)}</b></li>`,
        )
        .join("");
    }
    if ($("#coTotal")) $("#coTotal").textContent = S.money(t.total);
  }

  cartList.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const id = b.closest(".ci").dataset.id,
      p = S.byId(id);
    const it = S.get().find((i) => i.id === id);
    const gone = () =>
      S.toast(`${p.name} removed`, {
        img: p.image,
        sub: "Removed from your cart",
      });

    if (b.dataset.act === "rm") {
      S.remove(id, b.closest(".ci").dataset.offerId || null);
      gone();
    }
    if (b.dataset.act === "inc" && it) {
      S.setGrams(id, it.grams + S.config.stepGrams);
    }
    if (b.dataset.act === "dec" && it) {
      it.grams > S.config.minGrams
        ? S.setGrams(id, it.grams - S.config.stepGrams)
        : (S.remove(id), gone());
    }
  });

  cartList.addEventListener("change", (e) => {
    if (e.target.matches(".qty input")) {
      S.setGrams(e.target.closest(".ci").dataset.id, e.target.value);
    }
  });

  $("#clearCart")?.addEventListener("click", () => {
    if (!S.count()) return;
    S.clear();
    coupon = null;
    saveCoupon(null);
    S.toast("Cart cleared");
  });

  $("#couponForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = $("#couponInput").value.trim().toUpperCase();
    if (!COUPONS[code])
      return S.toast("Invalid coupon code", { type: "error" });
    coupon = code;
    saveCoupon(code);
    S.toast("Coupon applied", { sub: "10% off your order" });
    render();
  });

  $("#proceed")?.addEventListener("click", () => {
    if (!S.count())
      return S.toast("Your cart is empty", {
        type: "error",
        sub: "Add a product first",
      });
    $("#checkout")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#fullName")?.focus({ preventScroll: true }), 650);
  });

  $("#checkoutForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!S.count()) return S.toast("Your cart is empty", { type: "error" });
    const form = e.target;
    if (!form.checkValidity()) return form.reportValidity();

    const snap = totals();
    const fullName = $("#fullName").value.trim();
    const first = fullName.split(" ")[0];
    const phone =
      form.querySelector('[name="phone"]')?.value?.trim() || "+20 100 000 0000";
    const address =
      form.querySelector('[name="address"]')?.value?.trim() || "Cairo, Egypt";
    const orderId = "HRV-2026-" + Math.floor(1000 + Math.random() * 9000);

    if (window.OrderStore) {
      window.OrderStore.create({
        id: orderId,
        date: new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        status: "processing",
        customer: fullName,
        phone,
        address,
        subtotal: snap.sub,
        shipping: snap.ship,
        discount: snap.disc,
        total: snap.total,
        items: snap.items.map((it) => ({
          id: it.id,
          name: it.name,
          image: it.image,
          grams: it.grams,
          price: it.linePrice,
        })),
      });
    }

    S.clear();
    coupon = null;
    saveCoupon(null);
    form.querySelector("button[type=submit]").disabled = true;
    S.toast(`Order ${orderId} placed!`, {
      sub: `Thank you, ${first}! Redirecting to tracking...`,
      time: 2200,
    });
    setTimeout(
      () => (location.href = `track.html?order=${encodeURIComponent(orderId)}`),
      2200,
    );
  });

  window.addEventListener("cart:change", render);
  render();
})();

/* =========================
   11. Wishlist drawer, language switcher, reels & contact form
========================= */
(() => {
  /* ---------- Wishlist panel ---------- */
  const wl = $("#wl"),
    wlList = $("#wlList"),
    wlCount = $("#wlCount");

  function renderWL() {
    if (!wlList) return;
    const items = Store.wishGet().map(Store.byId).filter(Boolean);
    if (wlCount) wlCount.textContent = items.length ? `(${items.length})` : "";

    wlList.innerHTML = items.length
      ? items
          .map(
            (p) => `
        <div class="wli" data-id="${p.id}">
          <a href="${Store.productUrl(p.id)}"><img src="${p.image}" alt="${p.name}" /></a>
          <div class="wli__info">
            <span>${Store.catName(p.cat)}</span>
            <h3><a href="${Store.productUrl(p.id)}">${p.name}</a></h3>
            <strong>${Store.money(p.price)} <small>/ ${Store.config.baseGrams}g</small></strong>
          </div>
          <button type="button" class="wli__rm" data-act="rm" aria-label="Remove ${p.name}"><i class="fa-regular fa-trash-can"></i></button>
          <button type="button" class="btn btn--primary btn--sm wli__add" data-act="add">Add To Cart (${Store.defaultGramsFor(p)}g)</button>
        </div>`,
          )
          .join("")
      : `<div class="wl__empty"><i class="fa-regular fa-heart"></i><p>Your wishlist is empty</p>
         <a class="btn btn--primary btn--sm" href="products.html">Browse Products</a></div>`;
  }

  function openWL() {
    if (!wl) return;
    renderWL();
    wl.classList.add("open");
    wl.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeWL() {
    if (!wl) return;
    wl.classList.remove("open");
    wl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-wl]")) {
      e.preventDefault();
      openWL();
    } else if (e.target.closest("[data-close-wl]")) {
      closeWL();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeWL();
  });

  window.addEventListener("wish:change", () => {
    if (wl?.classList.contains("open")) renderWL();
  });

  wlList?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const row = b.closest(".wli"),
      p = Store.byId(row.dataset.id);
    if (!p) return;

    if (b.dataset.act === "rm") {
      Store.wishToggle(p.id);
      Store.toast(`${p.name} removed from wishlist`, { img: p.image });
    } else {
      const addedGrams = Store.add(p.id);
      Store.fly(row.querySelector("img"));
      Store.toast(`${p.name} (${addedGrams}g) added to cart`, {
        img: p.image,
        sub: `Total weight in cart: ${Store.formatGrams(Store.totalGrams())}`,
        link: "cart.html",
        linkText: "View cart",
      });
    }
  });

  /* ---------- Language (شكل بس - من غير ترجمة) ---------- */
  const lang = $("#lang");
  if (lang) {
    const btn = $(".lang__btn", lang);
    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = lang.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });

    document.addEventListener("click", () => {
      lang.classList.remove("open");
      btn?.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lang.classList.remove("open");
    });
  }

  $$(".lang__opt").forEach((opt) =>
    opt.addEventListener("click", () => {
      const v = opt.dataset.lang;
      $$(".lang__cur").forEach((el) => (el.textContent = v));
      $$(".lang__opt").forEach((o) =>
        o.classList.toggle("active", o.dataset.lang === v),
      );
      if (lang) lang.classList.remove("open");
    }),
  );

  /* ---------- Reels ---------- */
  const reels = $$(".reel-card");
  function setPlaying(target, play) {
    reels.forEach((card) => {
      const v = $("video", card),
        ic = $(".reel-play i", card);
      if (card === target && play) {
        card.classList.add("playing");
        if (ic) ic.className = "fa-solid fa-pause";
        v?.play().catch(() => {});
      } else {
        card.classList.remove("playing");
        if (ic) ic.className = "fa-solid fa-play";
        if (v && !v.paused) v.pause();
      }
    });
  }

  reels.forEach((card) => {
    const v = $("video", card);
    $(".reel-play", card)?.addEventListener("click", (e) => {
      e.stopPropagation();
      setPlaying(card, v?.paused);
    });
    v?.addEventListener("click", () => {
      if (!v.paused) setPlaying(card, false);
    });
  });

  /* ---------- Contact form ---------- */
  const cf = $("#contactForm");
  if (cf) {
    cf.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!cf.checkValidity()) return cf.reportValidity();
      const first = cf.elements.name.value.trim().split(" ")[0];
      Store.toast(`Thank you, ${first}!`, {
        sub: "Your message has been sent. We will reply soon.",
      });
      cf.reset();
    });
  }
})();

/* =========================
   12. Preloader & Sale Popup
========================= */
(() => {
  const preloader = $("#preloader");
  const salePopup = $("#salePopup");
  const POPUP_DELAY_MS = 900;
  let shownOnceOnLoad = false;

  const hidePreloader = () => {
    if (!preloader) return;
    preloader.classList.add("is-hidden");
    setTimeout(() => {
      preloader.hidden = true;
    }, 450);
  };

  const openSalePopup = () => {
    if (!salePopup || shownOnceOnLoad) return;
    shownOnceOnLoad = true;
    salePopup.hidden = false;
    requestAnimationFrame(() => {
      salePopup.classList.add("is-open");
      document.body.classList.add("no-scroll");
    });
  };

  const closeSalePopup = () => {
    if (!salePopup || salePopup.hidden) return;
    salePopup.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      salePopup.hidden = true;
    }, 320);
  };

  let initHandled = false;
  const onInitialReady = () => {
    if (initHandled) return;
    initHandled = true;
    hidePreloader();
    if (salePopup && !shownOnceOnLoad) {
      setTimeout(openSalePopup, POPUP_DELAY_MS);
    }
  };

  if (document.readyState === "complete") {
    onInitialReady();
  } else {
    window.addEventListener("load", onInitialReady, { once: true });
    setTimeout(onInitialReady, 2500);
  }

  $$("[data-close-sale]").forEach((el) => {
    el.addEventListener("click", closeSalePopup);
  });

  $("#saleShopNowBtn")?.addEventListener("click", closeSalePopup);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && salePopup && !salePopup.hidden) {
      closeSalePopup();
    }
  });

  $("#copySaleCodeBtn")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    const code = btn.dataset.code || "TEA10";
    try {
      await navigator.clipboard?.writeText(code);
    } catch (_) {}

    if (window.Store?.toast) {
      window.Store.toast(`Coupon "${code}" copied!`, {
        sub: "Apply it in the cart page for 10% off.",
      });
    }
  });
})();

/* ======================
  13. Shop layout switcher
  بيغير عدد المنتجات فى الصف، والأيقونات اللى مش ينفع تتعرض على عرض الصفحة بتختفى
========================= */
(() => {
  const grid = document.getElementById("grid");
  const box = document.getElementById("layoutSwitch");
  if (!grid || !box) return;

  const OPTIONS = [6, 5, 4, 3, 2, 1]; // 1 = list view
  const KEY = "harvest_shop_cols";
  const MIN_CARD = 155; // أقل عرض مريح للكارت (px)
  const GAP = 14;

  let wanted = 3;
  try {
    wanted = Number(localStorage.getItem(KEY)) || 3;
  } catch (e) {}

  // أكبر عدد أعمدة ينفع يتعرض على عرض منطقة المنتجات الفعلى (بعد الـ sidebar)
  const maxCols = () => {
    const width = grid.parentElement.clientWidth || window.innerWidth;
    return Math.max(
      2,
      Math.min(6, Math.floor((width + GAP) / (MIN_CARD + GAP))),
    );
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
    const cols = Math.min(wanted, max); // الاختيار بيرجع لوحده لما المساحة تكبر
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
  if ("ResizeObserver" in window)
    new ResizeObserver(apply).observe(grid.parentElement);
  apply();
})();

/* =====================================================================
   14. Orders History & Order Tracking (orders.html & track.html)
   ===================================================================== */
(() => {
  const ORDERS_KEY = "harvest_tea_orders";

  const SAMPLE_ORDERS = [
    {
      id: "HRV-2026-1042",
      date: "27 Nov 2026",
      status: "transit",
      eta: "Tomorrow, 2:00 PM - 6:00 PM",
      customer: "Ahmed Hassan",
      phone: "+20 100 234 5678",
      address: "18 El-Tahrir St, Dokki, Giza",
      subtotal: 410,
      shipping: 40,
      discount: 0,
      total: 450,
      items: [
        {
          id: "1",
          name: "Original Ceylon Tea",
          image: "images/product/1 original tea.webp",
          grams: 250,
          price: 300,
        },
        {
          id: "4",
          name: "Chamomile & Mint Blend",
          image: "images/product/4 herbal tea.webp",
          grams: 100,
          price: 145,
        },
      ],
    },
    {
      id: "HRV-2026-1038",
      date: "19 Nov 2026",
      status: "delivered",
      eta: "Delivered on 21 Nov 2026",
      customer: "Ahmed Hassan",
      phone: "+20 100 234 5678",
      address: "18 El-Tahrir St, Dokki, Giza",
      subtotal: 540,
      shipping: 0,
      discount: 54,
      total: 486,
      items: [
        {
          id: "5",
          name: "High Mountain Oolong",
          image: "images/product/5 oolong tea.webp",
          grams: 200,
          price: 360,
        },
        {
          id: "8",
          name: "Ceremonial Matcha",
          image: "images/product/8 Matcha.webp",
          grams: 150,
          price: 202.5,
        },
      ],
    },
    {
      id: "HRV-2026-1045",
      date: "29 Nov 2026",
      status: "processing",
      eta: "Estimated within 48 hours",
      customer: "Ahmed Hassan",
      phone: "+20 100 234 5678",
      address: "18 El-Tahrir St, Dokki, Giza",
      subtotal: 240,
      shipping: 40,
      discount: 0,
      total: 280,
      items: [
        {
          id: "9",
          name: "Whole Cloves",
          image: "images/product/9 clove.webp",
          grams: 100,
          price: 240,
        },
      ],
    },
  ];

  function getOrders() {
    try {
      const saved = JSON.parse(localStorage.getItem(ORDERS_KEY));
      if (Array.isArray(saved) && saved.length) return saved;
      localStorage.setItem(ORDERS_KEY, JSON.stringify(SAMPLE_ORDERS));
      return SAMPLE_ORDERS;
    } catch (e) {
      return SAMPLE_ORDERS;
    }
  }

  function createOrder(newOrder) {
    const list = getOrders();
    list.unshift({
      eta: "Estimated within 48 hours",
      ...newOrder,
    });
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  const STATUS_META = {
    processing: {
      label: "Processing",
      icon: "fa-scale-balanced",
      cls: "order-badge--processing",
      stepIndex: 1,
    },
    transit: {
      label: "In Transit",
      icon: "fa-truck-fast",
      cls: "order-badge--transit",
      stepIndex: 2,
    },
    delivered: {
      label: "Delivered",
      icon: "fa-circle-check",
      cls: "order-badge--delivered",
      stepIndex: 3,
    },
  };

  window.OrderStore = { getAll: getOrders, create: createOrder };

  /* ---------- A. Orders Page (orders.html) ---------- */
  const ordersListEl = $("#ordersList");
  if (ordersListEl) {
    let activeStatus = "all";
    let searchTerm = "";

    const renderOrders = () => {
      const all = getOrders();
      const filtered = all.filter((ord) => {
        const matchStatus =
          activeStatus === "all" || ord.status === activeStatus;
        const q = searchTerm.toLowerCase();
        const matchQuery =
          !q ||
          ord.id.toLowerCase().includes(q) ||
          ord.items.some((it) => it.name.toLowerCase().includes(q));
        return matchStatus && matchQuery;
      });

      if ($("#ordersCount")) {
        $("#ordersCount").textContent =
          `${filtered.length} order${filtered.length === 1 ? "" : "s"} found`;
      }

      if (!filtered.length) {
        ordersListEl.innerHTML = `
          <div class="cart-empty">
            <i class="fa-solid fa-box-open"></i>
            <h3>No orders found</h3>
            <p>No orders match your current filter. Start exploring our fresh teas &amp; herbs.</p>
            <a href="products.html" class="btn btn--primary">Browse Teas</a>
          </div>
        `;
        return;
      }

      ordersListEl.innerHTML = filtered
        .map((ord) => {
          const meta = STATUS_META[ord.status] || STATUS_META.processing;
          const totalGrams = ord.items.reduce(
            (sum, i) => sum + Number(i.grams || 0),
            0,
          );

          return `
            <article class="order-card">
              <div class="order-card__head">
                <div class="order-card__meta">
                  <div class="order-card__meta-item">
                    <span>Order ID</span>
                    <strong>${ord.id}</strong>
                  </div>
                  <div class="order-card__meta-item">
                    <span>Order Date</span>
                    <strong>${ord.date}</strong>
                  </div>
                  <div class="order-card__meta-item">
                    <span>Total Weight</span>
                    <strong>${Store.formatGrams(totalGrams)}</strong>
                  </div>
                  <div class="order-card__meta-item">
                    <span>Total Paid</span>
                    <strong>${Store.money(ord.total)}</strong>
                  </div>
                </div>

                <span class="order-badge ${meta.cls}">
                  <i class="fa-solid ${meta.icon}"></i> ${meta.label}
                </span>
              </div>

              <div class="order-card__items">
                ${ord.items
                  .map(
                    (it) => `
                  <div class="order-item">
                    <img src="${it.image}" alt="${it.name}" />
                    <div class="order-item__info">
                      <h4><a href="${Store.productUrl(it.id)}">${it.name}</a></h4>
                      <p>Weight: <strong>${Store.formatGrams(it.grams)}</strong></p>
                    </div>
                    <span class="order-item__price">${Store.money(it.price)}</span>
                  </div>
                `,
                  )
                  .join("")}
              </div>

              <div class="order-card__foot">
                <p class="order-card__address">
                  <i class="fa-solid fa-location-dot"></i>
                  <span>${ord.address}</span>
                </p>

                <div class="order-card__actions">
                  <button
                    type="button"
                    class="btn btn--outline btn--sm"
                    data-reorder="${ord.id}"
                  >
                    <i class="fa-solid fa-rotate-right"></i> Reorder
                  </button>
                  <a
                    href="track.html?order=${encodeURIComponent(ord.id)}"
                    class="btn btn--primary btn--sm"
                  >
                    Track Order <i class="fa-solid fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    };

    $("#orderStatusTabs")?.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-status]");
      if (!tab) return;
      activeStatus = tab.dataset.status;
      $$("#orderStatusTabs .orders-tab").forEach((t) =>
        t.classList.toggle("is-active", t === tab),
      );
      renderOrders();
    });

    $("#orderSearch")?.addEventListener("input", (e) => {
      searchTerm = e.target.value.trim();
      renderOrders();
    });

    ordersListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-reorder]");
      if (!btn) return;
      const ord = getOrders().find((o) => o.id === btn.dataset.reorder);
      if (!ord) return;

      ord.items.forEach((it) => {
        if (Store.byId(it.id)) Store.add(it.id, it.grams);
      });

      Store.toast(`Items from ${ord.id} added to cart`, {
        sub: "All weights restored to your shopping bag",
        link: "cart.html",
        linkText: "View cart",
      });
    });

    renderOrders();
  }

  /* ---------- B. Track Page (track.html) ---------- */
  const trackResultEl = $("#trackResult");
  const trackForm = $("#trackForm");
  const trackInput = $("#trackOrderId");
  const trackSamples = $("#trackSamples");

  if (trackResultEl && trackForm && trackInput) {
    const allOrders = getOrders();

    if (trackSamples) {
      trackSamples.innerHTML =
        `<span>Quick test orders:</span>` +
        allOrders
          .slice(0, 3)
          .map(
            (o) =>
              `<button type="button" class="track-sample-btn" data-sample-id="${o.id}">${o.id}</button>`,
          )
          .join("");
    }

    const renderTracking = (rawId) => {
      const cleanId = String(rawId || "")
        .trim()
        .toUpperCase();
      if (!cleanId) return;

      trackInput.value = cleanId;
      const order = getOrders().find((o) => o.id.toUpperCase() === cleanId);

      if (!order) {
        trackResultEl.innerHTML = `
          <div class="cart-empty" style="max-width:780px;margin:0 auto;">
            <i class="fa-solid fa-circle-question"></i>
            <h3>Order "${cleanId}" not found</h3>
            <p>Please check the order number in your confirmation message or view your order history.</p>
            <a href="orders.html" class="btn btn--primary">View My Orders</a>
          </div>
        `;
        return;
      }

      const meta = STATUS_META[order.status] || STATUS_META.processing;
      const steps = [
        {
          title: "Order Placed",
          sub: order.date,
          icon: "fa-receipt",
        },
        {
          title: "Weighed & Packed",
          sub: "Freshly sealed by gram",
          icon: "fa-scale-balanced",
        },
        {
          title: "Out for Delivery",
          sub: "Courier on the way",
          icon: "fa-truck-fast",
        },
        {
          title: "Delivered",
          sub: "Enjoy your tea!",
          icon: "fa-mug-hot",
        },
      ];

      trackResultEl.innerHTML = `
        <div class="track-card">
          <div class="track-card__top">
            <div>
              <small>Tracking Shipment</small>
              <h3>Order #${order.id}</h3>
            </div>
            <div class="track-eta">
              <span>Status: ${meta.label}</span>
              <strong>${order.eta || "In Progress"}</strong>
            </div>
          </div>

          <div class="track-stepper">
            ${steps
              .map((st, idx) => {
                const isDone = idx <= meta.stepIndex;
                const isCurrent = idx === meta.stepIndex;
                return `
                  <div class="track-step${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}">
                    <div class="track-step__icon">
                      <i class="fa-solid ${st.icon}"></i>
                    </div>
                    <div>
                      <strong>${st.title}</strong>
                      <small style="display:block;">${st.sub}</small>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="track-details">
            <div class="track-box">
              <h4>Packed Items</h4>
              <div class="order-card__items" style="padding:0;">
                ${order.items
                  .map(
                    (it) => `
                  <div class="order-item">
                    <img src="${it.image}" alt="${it.name}" />
                    <div class="order-item__info">
                      <h4>${it.name}</h4>
                      <p>Packed weight: <strong>${Store.formatGrams(it.grams)}</strong></p>
                    </div>
                    <span class="order-item__price">${Store.money(it.price)}</span>
                  </div>
                `,
                  )
                  .join("")}
              </div>
            </div>

            <div class="track-box">
              <h4>Delivery Details</h4>
              <ul class="track-info-list">
                <li><span>Recipient</span><strong>${order.customer}</strong></li>
                <li><span>Phone</span><strong>${order.phone}</strong></li>
                <li><span>Address</span><strong>${order.address}</strong></li>
                <li><span>Shipping</span><strong>${order.shipping ? Store.money(order.shipping) : "Free"}</strong></li>
                <li><span>Total</span><strong>${Store.money(order.total)}</strong></li>
              </ul>
            </div>
          </div>
        </div>
      `;
    };

    trackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = trackInput.value.trim();
      if (!id) return;
      const url = new URL(location.href);
      url.searchParams.set("order", id.toUpperCase());
      history.replaceState(null, "", url);
      renderTracking(id);
    });

    trackSamples?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sample-id]");
      if (!btn) return;
      renderTracking(btn.dataset.sampleId);
    });

    const initialOrder =
      new URLSearchParams(location.search).get("order") || allOrders[0]?.id;
    if (initialOrder) renderTracking(initialOrder);
  }
})();

/* =====================================================================
   15. Auth Popup Modal (Sign In & Create Account)
   ===================================================================== */
(() => {
  const USERS_KEY = "harvest_tea_users";
  const SESSION_KEY = "harvest_tea_current_user";

  const injectAuthPopupIfMissing = () => {
    if (document.getElementById("authPopup")) return;
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="auth-popup" id="authPopup" role="dialog" aria-modal="true" aria-labelledby="authPopupTitle" hidden>
        <div class="auth-popup__backdrop" data-close-auth></div>
        <div class="auth-popup__dialog">
          <button class="auth-popup__close" type="button" id="closeAuthPopup" data-close-auth aria-label="Close account modal">
            <i class="fa-solid fa-xmark"></i>
          </button>

          <div class="auth-popup__head">
            <div class="logo">
              <span class="logo__text">HARVEST</span>
              <span class="logo__tagline">NATURALLY YOURS</span>
            </div>
            <p class="auth-popup__eyebrow" id="authPopupEyebrow">Harvest Member Club</p>
            <h2 class="auth-popup__title" id="authPopupTitle">Welcome Back</h2>
            <p class="auth-popup__sub" id="authPopupSub">Sign in to access your tea orders, saved blends, and faster checkout.</p>
          </div>

          <div class="auth-tabs" role="tablist" id="authTabs">
            <button type="button" class="auth-tab is-active" role="tab" aria-selected="true" data-auth-tab="login">Sign In</button>
            <button type="button" class="auth-tab" role="tab" aria-selected="false" data-auth-tab="register">Create Account</button>
          </div>

          <form class="auth-form" id="loginForm" novalidate>
            <div class="auth-field">
              <label for="loginEmail">Email Address</label>
              <input type="email" id="loginEmail" name="email" placeholder="you@example.com" autocomplete="email" required />
            </div>
            <div class="auth-field">
              <label for="loginPassword">Password</label>
              <input type="password" id="loginPassword" name="password" placeholder="••••••••" autocomplete="current-password" required />
            </div>
            <p class="auth-error" id="loginError" hidden></p>
            <button type="submit" class="btn btn--primary auth-submit">
              Sign In <i class="fa-solid fa-arrow-right"></i>
            </button>
            <p class="auth-switch">
              Don't have an account?
              <button type="button" data-switch-auth="register">Create one</button>
            </p>
          </form>

          <form class="auth-form" id="registerForm" hidden novalidate>
            <div class="auth-field">
              <label for="regName">Full Name</label>
              <input type="text" id="regName" name="name" placeholder="e.g. Sarah Ahmed" autocomplete="name" required />
            </div>
            <div class="auth-field">
              <label for="regEmail">Email Address</label>
              <input type="email" id="regEmail" name="email" placeholder="you@example.com" autocomplete="email" required />
            </div>
            <div class="auth-field">
              <label for="regPhone">Phone Number</label>
              <input type="tel" id="regPhone" name="phone" placeholder="+20 100 000 0000" autocomplete="tel" required />
            </div>
            <div class="auth-field">
              <label for="regPassword">Password</label>
              <input type="password" id="regPassword" name="password" placeholder="At least 6 characters" autocomplete="new-password" required />
            </div>
            <p class="auth-error" id="registerError" hidden></p>
            <button type="submit" class="btn btn--primary auth-submit">
              Create Account <i class="fa-solid fa-user-plus"></i>
            </button>
            <p class="auth-switch">
              Already have an account?
              <button type="button" data-switch-auth="login">Sign In</button>
            </p>
          </form>

          <div class="auth-profile" id="authProfileBox" hidden>
            <div class="auth-profile__card">
              <div class="auth-profile__avatar"><i class="fa-solid fa-leaf"></i></div>
              <div>
                <strong id="authUserName">Member Name</strong>
                <span id="authUserEmail">you@example.com</span>
              </div>
            </div>
            <div class="auth-profile__actions">
              <a href="orders.html" class="btn btn--primary" data-close-auth>
                View My Orders <i class="fa-solid fa-arrow-right"></i>
              </a>
              <button type="button" class="btn btn--outline" id="logoutBtn">
                <i class="fa-solid fa-right-from-bracket"></i> Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
      `,
    );
  };

  injectAuthPopupIfMissing();

  const authPopup = $("#authPopup");
  if (!authPopup) return;

  const authBtn = $("#authBtn");
  const authDot = $("#authDot");
  const drawerAuthLabel = $("#drawerAuthLabel");
  const titleEl = $("#authPopupTitle");
  const subEl = $("#authPopupSub");
  const tabsWrap = $("#authTabs");
  const loginForm = $("#loginForm");
  const registerForm = $("#registerForm");
  const profileBox = $("#authProfileBox");
  const loginError = $("#loginError");
  const registerError = $("#registerError");

  const readUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const writeUsers = (users) => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {}
  };

  const getCurrentUser = () => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch {
      return null;
    }
  };

  const setCurrentUser = (user) => {
    try {
      if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      else localStorage.removeItem(SESSION_KEY);
    } catch {}
    syncAuthHeaderUI();
    syncModalView();
  };

  const syncAuthHeaderUI = () => {
    const user = getCurrentUser();
    if (authDot) authDot.hidden = !user;
    if (authBtn) {
      authBtn.title = user
        ? `Signed in as ${user.name}`
        : "Sign in or create account";
    }
    if (drawerAuthLabel) {
      drawerAuthLabel.textContent = user ? user.name : "Sign In / Register";
    }
  };

  const switchAuthTab = (mode) => {
    const isRegister = mode === "register";
    if (loginError) loginError.hidden = true;
    if (registerError) registerError.hidden = true;

    $$(".auth-tab", tabsWrap).forEach((tab) => {
      const active = tab.dataset.authTab === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (loginForm) loginForm.hidden = isRegister;
    if (registerForm) registerForm.hidden = !isRegister;

    if (titleEl) {
      titleEl.textContent = isRegister ? "Create Account" : "Welcome Back";
    }
    if (subEl) {
      subEl.textContent = isRegister
        ? "Join Harvest to save your favorite loose-leaf blends and track orders."
        : "Sign in to access your tea orders, saved blends, and faster checkout.";
    }
  };

  const syncModalView = () => {
    const user = getCurrentUser();
    if (user) {
      if (tabsWrap) tabsWrap.hidden = true;
      if (loginForm) loginForm.hidden = true;
      if (registerForm) registerForm.hidden = true;
      if (profileBox) profileBox.hidden = false;
      if (titleEl) titleEl.textContent = "My Account";
      if (subEl) subEl.textContent = "You are signed in to Harvest.";
      if ($("#authUserName")) $("#authUserName").textContent = user.name;
      if ($("#authUserEmail")) $("#authUserEmail").textContent = user.email;
    } else {
      if (tabsWrap) tabsWrap.hidden = false;
      if (profileBox) profileBox.hidden = true;
      const activeTab =
        $(".auth-tab.is-active", tabsWrap)?.dataset.authTab || "login";
      switchAuthTab(activeTab);
    }
  };

  const openAuthPopup = (defaultTab = "login") => {
    syncModalView();
    if (!getCurrentUser()) switchAuthTab(defaultTab);
    authPopup.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => {
      authPopup.classList.add("is-open");
    });
  };

  const closeAuthPopup = () => {
    if (authPopup.hidden) return;
    authPopup.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      if (!authPopup.classList.contains("is-open")) {
        authPopup.hidden = true;
      }
    }, 320);
  };

  authBtn?.addEventListener("click", () => openAuthPopup("login"));

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-auth]")) {
      e.preventDefault();
      openAuthPopup("login");
    } else if (e.target.closest("[data-close-auth]")) {
      closeAuthPopup();
    }
  });

  tabsWrap?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-auth-tab]");
    if (tab) switchAuthTab(tab.dataset.authTab);
  });

  authPopup.addEventListener("click", (e) => {
    const sw = e.target.closest("[data-switch-auth]");
    if (sw) switchAuthTab(sw.dataset.switchAuth);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !authPopup.hidden) closeAuthPopup();
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = ($("#loginEmail")?.value || "").trim().toLowerCase();
    const password = ($("#loginPassword")?.value || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (loginError) {
        loginError.textContent = "Please enter a valid email address.";
        loginError.hidden = false;
      }
      return;
    }
    if (password.length < 4) {
      if (loginError) {
        loginError.textContent = "Please enter your password.";
        loginError.hidden = false;
      }
      return;
    }

    const users = readUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password,
    );

    const session = matched
      ? { name: matched.name, email: matched.email, phone: matched.phone || "" }
      : { name: email.split("@")[0] || "Harvest Member", email, phone: "" };

    setCurrentUser(session);
    loginForm.reset();
    closeAuthPopup();
    window.Store?.toast?.(`Welcome back, ${session.name}!`, {
      sub: "Signed in to your Harvest account",
    });
  });

  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = ($("#regName")?.value || "").trim();
    const email = ($("#regEmail")?.value || "").trim().toLowerCase();
    const phone = ($("#regPhone")?.value || "").trim();
    const password = ($("#regPassword")?.value || "").trim();

    if (name.length < 2) {
      if (registerError) {
        registerError.textContent = "Please enter your full name.";
        registerError.hidden = false;
      }
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (registerError) {
        registerError.textContent = "Please enter a valid email address.";
        registerError.hidden = false;
      }
      return;
    }
    if (password.length < 6) {
      if (registerError) {
        registerError.textContent = "Password must be at least 6 characters.";
        registerError.hidden = false;
      }
      return;
    }

    const users = readUsers();
    const newUser = { name, email, phone, password };
    const idx = users.findIndex((u) => u.email.toLowerCase() === email);
    if (idx > -1) users[idx] = newUser;
    else users.push(newUser);
    writeUsers(users);

    setCurrentUser({ name, email, phone });
    registerForm.reset();
    closeAuthPopup();
    window.Store?.toast?.(`Welcome to Harvest, ${name}!`, {
      sub: "Your account has been created",
    });
  });

  $("#logoutBtn")?.addEventListener("click", () => {
    setCurrentUser(null);
    window.Store?.toast?.("Signed out", {
      sub: "You have been signed out of your account.",
    });
  });

  syncAuthHeaderUI();
  window.AuthStore = {
    open: openAuthPopup,
    close: closeAuthPopup,
    user: getCurrentUser,
  };
})();

/* =========================
   16. Quick view popup (eye button on product cards)
========================= */
(() => {
  let el = null;
  let st = null; // { p, grams }

  const maxFor = (p) =>
    Number.isFinite(p.stockGrams)
      ? Math.min(Store.config.maxGrams, p.stockGrams)
      : Store.config.maxGrams;
  const clampQv = (p, g) => {
    const n = parseInt(g, 10);
    const base = Number.isNaN(n) ? Store.defaultGramsFor(p) : n;
    return Math.max(Store.config.minGrams, Math.min(maxFor(p), base));
  };

  const render = () => {
    const { p, grams } = st;
    $("#qvGrams").value = grams;
    $("#qvTotal").textContent = Store.money(Store.priceForGrams(p, grams));
    $("#qvWeight").textContent = Store.formatGrams(grams);
    $$("#qvChips .gram-chip").forEach((c) =>
      c.classList.toggle("active", +c.dataset.grams === grams),
    );
  };

  const build = () => {
    el = document.createElement("div");
    el.className = "qv";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `
      <div class="qv__backdrop" data-qv-close></div>
      <div class="qv__card">
        <button type="button" class="qv__close" data-qv-close aria-label="Close quick view">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="qv__media"><div class="qv__stage"><img id="qvImg" src="" alt="" /></div></div>
        <div class="qv__info">
          <div class="pc-badges pc-badges--inline" id="qvBadges"></div>
          <span class="qv__brand" id="qvCat"></span>
          <h3 class="qv__name" id="qvName"></h3>
          <p class="qv__price" id="qvPrice"></p>
          <p class="qv__desc" id="qvDesc"></p>
          <div class="qv__group">
            <span class="qv__label">Weight</span>
            <div class="pd__presets" id="qvChips"></div>
            <div class="qv__stepper">
              <div class="qty qty--grams" role="group" aria-label="Weight in grams">
                <button type="button" id="qvDec" aria-label="Decrease grams"><i class="fa-solid fa-minus"></i></button>
                <input type="number" id="qvGrams" min="${Store.config.minGrams}" max="${Store.config.maxGrams}" step="${Store.config.stepGrams}" />
                <span class="qty__unit">g</span>
                <button type="button" id="qvInc" aria-label="Increase grams"><i class="fa-solid fa-plus"></i></button>
              </div>
              <span class="qv__weight" id="qvWeight"></span>
            </div>
          </div>
          <button type="button" class="qv__add" id="qvAdd">
            <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
            Add To Cart — <span id="qvTotal"></span>
          </button>
          <a class="qv__more" id="qvMore" href="#">View full details <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>`;
    document.body.appendChild(el);

    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-qv-close]")) return close();
      const chip = e.target.closest("[data-grams]");
      if (chip) {
        st.grams = clampQv(st.p, chip.dataset.grams);
        return render();
      }
      if (e.target.closest("#qvDec")) {
        st.grams = clampQv(st.p, st.grams - Store.config.stepGrams);
        return render();
      }
      if (e.target.closest("#qvInc")) {
        st.grams = clampQv(st.p, st.grams + Store.config.stepGrams);
        return render();
      }
      if (e.target.closest("#qvAdd")) {
        const { p, grams } = st;
        const img = $("#qvImg");
        Store.fly(img);
        close();
        const added = Store.add(p.id, grams);
        Store.toast(`${p.name} (${Store.formatGrams(added)}) added to cart`, {
          img: p.image,
          sub: `Total weight in cart: ${Store.formatGrams(Store.totalGrams())}`,
          link: "cart.html",
          linkText: "View cart",
        });
      }
    });
    $("#qvGrams").addEventListener("change", (e) => {
      st.grams = clampQv(st.p, e.target.value);
      render();
    });
  };

  const open = (p) => {
    if (!el) build();
    st = { p, grams: clampQv(p, Store.defaultGramsFor(p)) };
    const hasOld = p.oldPrice > p.price;
    $("#qvImg").src = p.image;
    $("#qvImg").alt = p.name;
    $("#qvBadges").innerHTML = badgesFor(p);
    $("#qvCat").textContent = Store.catName(p.cat);
    $("#qvName").textContent = p.name;
    $("#qvPrice").innerHTML =
      `${Store.money(p.price)} <small>/ ${Store.config.baseGrams}g</small>` +
      (hasOld ? ` <s>${Store.money(p.oldPrice)}</s>` : "");
    $("#qvDesc").textContent = p.desc || "";
    $("#qvMore").href = Store.productUrl(p.id);
    $("#qvChips").innerHTML = Store.config.presets
      .filter((g) => g <= maxFor(p))
      .map(
        (g) =>
          `<button type="button" class="gram-chip" data-grams="${g}">${g >= 1000 ? `${g / 1000}kg` : `${g}g`}</button>`,
      )
      .join("");
    render();
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    el.querySelector(".qv__close")?.focus();
  };

  const close = () => {
    if (!el) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  document.addEventListener("click", (e) => {
    const eye = e.target.closest("[data-quick-view]");
    if (!eye) return;
    e.preventDefault();
    e.stopPropagation();
    const card = eye.closest(".product-card");
    const p = card && Store.byId(card.dataset.id);
    if (p) open(p);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el?.classList.contains("is-open")) close();
  });
})();

//=======================
// 17. Recent Purchase Popup (Social Proof)
//=======================
(() => {
  const defaultPurchases = [
    {
      productId: "1",
      buyer: "Nourhan",
      city: "Cairo",
      minutesAgo: 12,
    },
    {
      productId: "5",
      buyer: "Karim",
      city: "Giza",
      minutesAgo: 25,
    },
    {
      productId: "8",
      buyer: "Salma",
      city: "Alexandria",
      minutesAgo: 41,
    },
    {
      productId: "4",
      buyer: "Youssef",
      city: "Mansoura",
      minutesAgo: 58,
    },
  ];

  const purchases =
    Array.isArray(window.WANDA_RECENT_PURCHASES) &&
    window.WANDA_RECENT_PURCHASES.length
      ? window.WANDA_RECENT_PURCHASES
      : defaultPurchases;

  const catalogProducts =
    Array.isArray(window.WANDA_PRODUCTS) && window.WANDA_PRODUCTS.length
      ? window.WANDA_PRODUCTS
      : typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)
        ? PRODUCTS
        : [];

  if (
    !Array.isArray(purchases) ||
    purchases.length === 0 ||
    catalogProducts.length === 0
  ) {
    return;
  }

  const DISPLAY_MS = 4000; // مدة ظهور الـ popup
  const INTERVAL_MS = 8000; // المدة بين كل مرة والتانية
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

  const getProductImage = (product) => {
    if (Array.isArray(product.image)) return product.image[0] || "";
    return product.image || "";
  };

  const getProductHref = (id) =>
    typeof Store !== "undefined" && typeof Store.productUrl === "function"
      ? Store.productUrl(id)
      : `product.html?id=${encodeURIComponent(id)}`;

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

    const product = catalogProducts.find(
      (p) => String(p._id ?? p.id) === String(entry.productId),
    );
    if (!product) {
      nextTimer = setTimeout(showNext, 1000);
      return;
    }

    const prodId = String(product._id ?? product.id);
    const imgSrc = getProductImage(product);
    const buyer = entry.buyer || "Someone";
    const city = entry.city ? ` in ${entry.city}` : "";

    proof.innerHTML = `
      <a class="proof__link" href="${getProductHref(prodId)}">
        <div class="proof__img">
          <img src="${imgSrc}" alt="${product.name}" loading="lazy" />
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
