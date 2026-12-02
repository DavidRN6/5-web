/* =====================================================================
   TABLE OF CONTENTS
   =====================================================================
   1. Helpers & Store Products Data (window.STORE_PRODUCTS)
   2. Shopping Cart Drawer, Checkout & Toast (window.StoreCart)
   3. Mobile Drawer & Static Links
   4. Hero Deals Slider & Theme Switcher (index.html)
   5. Home Products Grid, Filter & See More (index.html)
   6. Catalog Page Filtering, Brand Filter, Search & Sort (products.html)
   7. Preloader & Sale Popup Modal
===================================================================== */

/* =====================================================================
   1. Helpers & Store Products Data (window.STORE_PRODUCTS)
   ===================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// تنسيق السعر بالجنيه المصري
const formatPrice = (n) => `${Number(n || 0).toLocaleString("en-US")} ج.م`;

// حماية النصوص من HTML injection عند الرسم بالـ template strings
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

/* ---------- نظام البادجات (Badges) ----------
   - product.badge     : نص البادج (مثال: "-25%" أو "عرض خاص")
   - product.badgeType : اختياري لتحديد اللون صراحةً: sale | offer | new | best
   - لو مفيش badge والمنتج عليه خصم (oldPrice > price) بيتحسب بادج -X% تلقائياً
   - لو المنتج عليه bundle بيظهر بادج الباقة جنب البادج الأساسي */
const badgeKind = (text = "") => {
  const t = String(text).trim();
  if (t.startsWith("-") || t.includes("%")) return "sale";
  if (t.includes("عرض")) return "offer";
  if (t.includes("جديد")) return "new";
  if (t.includes("الأكثر") || t.includes("مبيعاً")) return "best";
  return "default";
};

const buildBadges = (item, wrapClass = "product-badges") => {
  const list = [];
  if (item.badge) {
    list.push({
      text: item.badge,
      kind: item.badgeType || badgeKind(item.badge),
    });
  } else if (Number(item.oldPrice) > Number(item.price)) {
    const pct = Math.round((1 - item.price / item.oldPrice) * 100);
    list.push({ text: `-${pct}%`, kind: "sale" });
  }
  if (item.bundle) {
    list.push({ text: item.bundle.badge || "باقة توفير", kind: "bundle" });
  }
  if (!list.length) return "";
  return `<div class="${wrapClass}">${list
    .map(
      (b) =>
        `<span class="product-badge product-badge--${b.kind}">${esc(b.text)}</span>`,
    )
    .join("")}</div>`;
};

/* ---------- الصور والألوان والفئات الافتراضية لأى منتج ----------
   بتتستخدم فى صفحة المنتج وفى اختيار قطع الباقة والهدية */
const getProductOptions = (p) => {
  const isCar = p.type === "cars";

  const images = p.images?.length
    ? p.images
    : isCar
      ? [
          p.image,
          "images/forged wheels.png",
          "images/brembo-kit.png",
          "images/turbo-kit.png",
        ]
      : [
          p.image,
          "images/brembo-kit.png",
          "images/turbo-kit.png",
          "images/forged wheels.png",
        ];

  const colors = p.colors?.length
    ? p.colors
    : isCar
      ? [
          { name: "أسود كربوني", hex: "#18181b", imgIndex: 0 },
          { name: "أحمر سباقات", hex: "#dc2626", imgIndex: 0 },
          { name: "أبيض لؤلؤي", hex: "#f8fafc", imgIndex: 0 },
          { name: "أزرق ليلي", hex: "#1d4ed8", imgIndex: 0 },
        ]
      : [
          { name: "أسود مطفي", hex: "#18181b", imgIndex: 0 },
          { name: "أحمر رياضي", hex: "#dc2626", imgIndex: 0 },
          { name: "فضي معدني", hex: "#94a3b8", imgIndex: 0 },
        ];

  const trims = p.trims?.length
    ? p.trims
    : isCar
      ? [
          { name: "Standard", subtitle: "التجهيز القياسي", extraPrice: 0 },
          {
            name: "Sport",
            subtitle: "باقة الأداء الرياضي",
            extraPrice: 180000,
          },
          {
            name: "Full Option / GT",
            subtitle: "أعلى فئة + ضمان 5 سنوات",
            extraPrice: 350000,
          },
        ]
      : [
          {
            name: "النسخة القياسية",
            subtitle: "مطابقة لمواصفات المصنع",
            extraPrice: 0,
          },
          {
            name: "نسخة الأداء العالي",
            subtitle: "تحمل حرارة وضغط مضاعف",
            extraPrice: 4500,
          },
        ];

  return { isCar, images, colors, trims };
};

window.STORE_PRODUCTS = [
  {
    id: 1,
    name: "نيسان GT-R نيسمو 2026",
    brand: "nissan",
    brandLabel: "Nissan",
    category: "سيارات رياضية",
    type: "cars",
    sub: "sports",
    rating: 4.9,
    price: 4250000,
    oldPrice: 4800000,
    badge: "عرض خاص",
    image: "images/nissan.png",
    description:
      "أقوى إصدارات نيسان الرياضية، بمحرك V6 تويين تيربو ونظام دفع رباعى ذكى يمنحك ثباتاً استثنائياً على السرعات العالية، مع تجهيزات داخلية فاخرة وباقة صيانة وضمان معتمد.",
    details: [
      "محرك V6 تويين تيربو بقوة 600 حصان",
      "نظام دفع رباعى ذكى",
      "ضمان معتمد لمدة 5 سنوات",
      "فاتورة رسمية وتسليم سريع",
    ],
    // video: "videos/nissan-gtr.mp4",
    // videoOrientation: "landscape", // أو "portrait" (لو سبتها فاضية بتتحدد لوحدها)
  },
  {
    id: 2,
    name: "طقم فرامل Brembo GT 6-Piston",
    brand: "brembo",
    brandLabel: "Brembo",
    category: "أنظمة الفرامل",
    type: "parts",
    sub: "brakes",
    rating: 4.8,
    price: 38500,
    oldPrice: 51000,
    badge: "-25%",
    image: "images/brembo-kit.png",
    // باقة: اشترِ 2 بسعر مخفض + هدية من giftIds (ids منتجات موجودة)
    bundle: {
      qty: 2,
      price: 70000,
      giftIds: [7, 11],
      badge: "اشترِ 2 + هدية",
    },
  },
  {
    id: 3,
    name: "طقم جنوط BBS Forged مقاس 20",
    brand: "bbs",
    brandLabel: "BBS",
    category: "الجنوط والإطارات",
    type: "wheels",
    sub: "rims",
    rating: 4.9,
    price: 64000,
    oldPrice: 78000,
    badge: "-18%",
    image: "images/forged wheels.png",
  },
  {
    id: 4,
    name: "شاحن تيربو Garrett G30-770",
    brand: "garrett",
    brandLabel: "Garrett",
    category: "الموتور والتيربو",
    type: "parts",
    sub: "engine",
    rating: 4.7,
    price: 52000,
    oldPrice: 65000,
    badge: "-20%",
    image: "images/turbo-kit.png",
  },
  {
    id: 5,
    name: "BMW M340i xDrive سبورت",
    brand: "bmw",
    brandLabel: "BMW",
    category: "سيدان فاخرة",
    type: "cars",
    sub: "sedan",
    rating: 4.9,
    price: 3650000,
    oldPrice: 3950000,
    badge: "جديد",
    image: "images/nissan.png",
  },
  {
    id: 6,
    name: "كيا سبورتاج GT-Line 2026",
    brand: "kia",
    brandLabel: "Kia",
    category: "دفع رباعي SUV",
    type: "cars",
    sub: "suv",
    rating: 4.8,
    price: 2150000,
    oldPrice: 2300000,
    badge: "-7%",
    image: "images/nissan.png",
  },
  {
    id: 7,
    name: "منظومة تبريد إنتركولر BMW M",
    brand: "bmw",
    brandLabel: "BMW",
    category: "الموتور والتيربو",
    type: "parts",
    sub: "engine",
    rating: 4.8,
    price: 24500,
    oldPrice: 29000,
    badge: "-15%",
    image: "images/turbo-kit.png",
  },
  {
    id: 8,
    name: "أقراص فرامل كربون سيراميك أمامية",
    brand: "brembo",
    brandLabel: "Brembo",
    category: "أنظمة الفرامل",
    type: "parts",
    sub: "brakes",
    rating: 5.0,
    price: 44000,
    oldPrice: 52000,
    badge: "الأكثر مبيعاً",
    image: "images/brembo-kit.png",
  },
  {
    id: 9,
    name: "جنوط سبور سوداء مطفية مقاس 19",
    brand: "bbs",
    brandLabel: "BBS",
    category: "الجنوط والإطارات",
    type: "wheels",
    sub: "rims",
    rating: 4.7,
    price: 49500,
    oldPrice: 57000,
    badge: "-13%",
    image: "images/forged wheels.png",
    bundle: {
      qty: 2,
      price: 90000,
      giftIds: [7],
      badge: "اشترِ 2 + هدية",
    },
  },
  {
    id: 10,
    name: "كيا EV6 GT-Line كهربائية",
    brand: "kia",
    brandLabel: "Kia",
    category: "سيارات كهربائية",
    type: "cars",
    sub: "ev",
    rating: 4.9,
    price: 2890000,
    oldPrice: 3100000,
    badge: "-7%",
    image: "images/nissan.png",
  },
  {
    id: 11,
    name: "طقم فرامل خلفية 4-Piston رياضي",
    brand: "brembo",
    brandLabel: "Brembo",
    category: "أنظمة الفرامل",
    type: "parts",
    sub: "brakes",
    rating: 4.8,
    price: 27000,
    oldPrice: 31500,
    badge: "-14%",
    image: "images/brembo-kit.png",
  },
  {
    id: 12,
    name: "باقة تعديل وإكسسوارات أيروديناميك",
    brand: "garrett",
    brandLabel: "Garrett",
    category: "تعديل وإكسسوارات",
    type: "cars",
    sub: "tuning",
    rating: 4.9,
    price: 73000,
    oldPrice: 85000,
    badge: "عرض محدود",
    image: "images/nissan.png",
  },
];

/* =====================================================================
   2. Shopping Cart Drawer, Checkout & Toast (window.StoreCart)
   ===================================================================== */
(() => {
  const STORAGE_KEY = "apex_auto_cart_v1";

  // حقن واجهة السلة الجانبية ونموذج إتمام الطلب والإشعار تلقائياً
  const injectCartUI = () => {
    if (!document.getElementById("cartDrawer")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
        <div class="cart-drawer" id="cartDrawer" aria-hidden="true">
          <div class="cart-drawer__backdrop" data-close-cart></div>
          <aside class="cart-drawer__panel" aria-label="سلة المشتريات">
            <div class="cart-drawer__head">
              <div class="cart-drawer__title-wrap">
                <h2 class="cart-drawer__title" id="cartDrawerHeading">سلة المشتريات</h2>
                <span class="cart-drawer__count" id="cartDrawerCount">0 منتج</span>
              </div>
              <button class="navbar__icon" type="button" data-close-cart aria-label="إغلاق السلة">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div class="cart-drawer__body" id="cartItemsList"></div>

            <form class="cart-checkout" id="cartCheckoutForm" hidden novalidate>
              <div class="cart-checkout__summary">
                <span>إجمالي الطلب</span>
                <strong id="cartCheckoutTotal">0 ج.م</strong>
              </div>

              <div class="cart-field">
                <label for="checkoutFullName">الاسم بالكامل (Full Name)</label>
                <input
                  type="text"
                  id="checkoutFullName"
                  name="fullName"
                  placeholder="مثال: أحمد محمود"
                  required
                />
              </div>

              <div class="cart-field">
                <label for="checkoutEmail">البريد الإلكتروني (Email)</label>
                <input
                  type="email"
                  id="checkoutEmail"
                  name="email"
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div class="cart-field">
                <label for="checkoutPhone">رقم الهاتف (Phone Number)</label>
                <input
                  type="tel"
                  id="checkoutPhone"
                  name="phone"
                  placeholder="01000000000"
                  required
                />
              </div>

              <div class="cart-field">
                <label for="checkoutAddress">العنوان (Address)</label>
                <textarea
                  id="checkoutAddress"
                  name="address"
                  rows="2"
                  placeholder="المدينة، الحي، اسم الشارع، رقم العقار..."
                  required
                ></textarea>
              </div>

              <p class="cart-checkout__error" id="cartCheckoutError" hidden></p>

              <div class="cart-checkout__btns">
                <button class="cart-drawer__checkout" type="submit" id="cartSubmitOrderBtn">
                  <span>إرسال الطلب</span>
                  <i class="fa-solid fa-paper-plane"></i>
                </button>
                <button class="cart-checkout__back" type="button" id="cartBackBtn">
                  رجوع إلى السلة
                </button>
              </div>
            </form>

            <div class="cart-drawer__foot" id="cartDrawerFoot" hidden>
              <div class="cart-drawer__row">
                <span>الإجمالي الفرعي</span>
                <strong id="cartSubtotal">0 ج.م</strong>
              </div>
              <p class="cart-drawer__note">الشحن والتركيب يُحددان عند إتمام الطلب</p>
              <div class="cart-drawer__actions">
                <button class="cart-drawer__checkout" type="button" id="cartCheckoutBtn">
                  <span>إتمام الطلب</span>
                  <i class="fa-solid fa-arrow-left"></i>
                </button>
                <button class="cart-drawer__clear" type="button" id="cartClearBtn">
                  إفراغ السلة
                </button>
              </div>
            </div>
          </aside>
        </div>
        `,
      );
    }

    if (!document.getElementById("cartToast")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
        <div class="cart-toast" id="cartToast" role="status" aria-live="polite" hidden>
          <span class="cart-toast__icon"><i class="fa-solid fa-check"></i></span>
          <div class="cart-toast__body">
            <strong class="cart-toast__title" id="cartToastTitle">تمت الإضافة إلى السلة</strong>
            <span class="cart-toast__desc" id="cartToastDesc"></span>
          </div>
          <button class="cart-toast__open" type="button" id="cartToastOpen">عرض السلة</button>
        </div>
        `,
      );
    }
  };

  injectCartUI();

  const cartDrawer = $("#cartDrawer");
  const cartHeadingEl = $("#cartDrawerHeading");
  const cartItemsList = $("#cartItemsList");
  const cartCountEl = $("#cartDrawerCount");
  const cartFootEl = $("#cartDrawerFoot");
  const cartSubtotalEl = $("#cartSubtotal");
  const cartBadgeEl = $("#cartBadge");

  const checkoutForm = $("#cartCheckoutForm");
  const checkoutTotalEl = $("#cartCheckoutTotal");
  const checkoutErrorEl = $("#cartCheckoutError");
  const fullNameInput = $("#checkoutFullName");
  const emailInput = $("#checkoutEmail");
  const phoneInput = $("#checkoutPhone");
  const addressInput = $("#checkoutAddress");

  const toastEl = $("#cartToast");
  const toastTitleEl = $("#cartToastTitle");
  const toastDescEl = $("#cartToastDesc");
  const toastOpenBtn = $("#cartToastOpen");

  let isCheckoutView = false;
  let toastTimer;

  // إظهار رسالة تنبيه سريعة (Toast)
  const showNotification = (
    desc,
    { title = "تمت الإضافة إلى السلة", showCartBtn = true } = {},
  ) => {
    if (!toastEl || !toastDescEl) return;
    if (toastTitleEl) toastTitleEl.textContent = title;
    toastDescEl.textContent = desc || "تم تنفيذ العملية بنجاح";
    if (toastOpenBtn) toastOpenBtn.hidden = !showCartBtn;

    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add("is-visible"));

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      setTimeout(() => {
        if (!toastEl.classList.contains("is-visible")) {
          toastEl.hidden = true;
        }
      }, 280);
    }, 3600);
  };

  // قراءة وحفظ بيانات السلة من localStorage
  const readCart = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  let cart = readCart();

  const saveCart = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  };

  const getTotalCount = () =>
    cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);

  const getSubtotal = () =>
    cart.reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0),
      0,
    );

  // التبديل بين عرض عناصر السلة ونموذج إتمام الطلب
  const setCheckoutMode = (active) => {
    isCheckoutView = Boolean(active) && cart.length > 0;
    if (cartHeadingEl) {
      cartHeadingEl.textContent = isCheckoutView
        ? "إتمام الطلب"
        : "سلة المشتريات";
    }
    if (cartItemsList) cartItemsList.hidden = isCheckoutView;
    if (cartFootEl) cartFootEl.hidden = isCheckoutView || cart.length === 0;
    if (checkoutForm) checkoutForm.hidden = !isCheckoutView;
    if (checkoutErrorEl) {
      checkoutErrorEl.hidden = true;
      checkoutErrorEl.textContent = "";
    }
    if (isCheckoutView && checkoutTotalEl) {
      checkoutTotalEl.textContent = formatPrice(getSubtotal());
    }
  };

  // إعادة رسم محتوى السلة والعداد
  const renderCart = () => {
    const totalCount = getTotalCount();

    if (cartBadgeEl) {
      cartBadgeEl.textContent = totalCount;
      cartBadgeEl.hidden = totalCount <= 0;
    }

    if (cartCountEl) {
      cartCountEl.textContent = `${totalCount} ${totalCount === 1 ? "منتج" : "منتجات"}`;
    }

    if (!cartItemsList || !cartFootEl) return;

    if (cart.length === 0) {
      setCheckoutMode(false);
      cartFootEl.hidden = true;
      cartItemsList.innerHTML = `
        <div class="cart-empty">
          <i class="fa-solid fa-cart-shopping"></i>
          <h3>سلة المشتريات فارغة</h3>
          <p>أضف سيارات أو قطع غيار من المتجر وستظهر هنا فوراً.</p>
        </div>
      `;
      return;
    }

    if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(getSubtotal());
    if (checkoutTotalEl) {
      checkoutTotalEl.textContent = formatPrice(getSubtotal());
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item" data-cart-id="${item.id}">
          <img class="cart-item__img" src="${item.image}" alt="${item.name}" />
          <div class="cart-item__info">
            <span class="cart-item__cat">${item.category || ""}</span>
            <h4 class="cart-item__name">${item.name}</h4>
            ${item.meta ? `<p class="cart-item__meta">${esc(item.meta)}</p>` : ""}
            ${
              item.gift
                ? `<div class="cart-item__gift">
                    <img src="${esc(item.gift.image)}" alt="" />
                    <span><i class="fa-solid fa-gift"></i> هدية مجانية: ${esc(item.gift.name)}${item.gift.meta ? ` (${esc(item.gift.meta)})` : ""}</span>
                  </div>`
                : ""
            }
            <span class="cart-item__price">${formatPrice(item.price)}</span>
            <div class="cart-item__controls">
              <div class="cart-qty">
                <button type="button" data-qty-dec aria-label="تقليل الكمية">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-inc aria-label="زيادة الكمية">+</button>
              </div>
              <button class="cart-item__remove" type="button" data-remove-item aria-label="حذف المنتج">
                <i class="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>
      `,
      )
      .join("");

    setCheckoutMode(isCheckoutView);
  };

  const openCart = () => {
    if (!cartDrawer) return;
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeCart = () => {
    if (!cartDrawer) return;
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    setCheckoutMode(false);
  };

  // عمليات إدارة عناصر السلة
  const addItem = (product, qty = 1, { notify = true } = {}) => {
    if (!product || product.id == null) return;
    const id = String(product.id);
    const existing = cart.find((item) => String(item.id) === id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category || "",
        price: Number(product.price) || 0,
        image: product.image || "",
        qty,
      });
    }

    saveCart();
    renderCart();
    if (notify) {
      showNotification(product.name, {
        title: "تمت الإضافة إلى السلة",
        showCartBtn: true,
      });
    }
  };

  // إضافة باقة (Bundle) كسطر واحد فى السلة بسعر الباقة (+ الهدية كبيانات)
  const addBundle = (bundleItem, { notify = true } = {}) => {
    if (!bundleItem) return;
    cart.push({ ...bundleItem, qty: 1, bundle: true });
    saveCart();
    renderCart();
    if (notify) {
      showNotification(bundleItem.name, {
        title: "تمت إضافة الباقة إلى السلة",
        showCartBtn: true,
      });
    }
  };

  const updateQty = (id, delta) => {
    const idx = cart.findIndex((item) => String(item.id) === String(id));
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
    renderCart();
  };

  const removeItem = (id) => {
    cart = cart.filter((item) => String(item.id) !== String(id));
    saveCart();
    renderCart();
  };

  const clearCart = () => {
    cart = [];
    saveCart();
    renderCart();
  };

  // أحداث السلة وإتمام الطلب
  $("#cartBtn")?.addEventListener("click", openCart);
  document.addEventListener("cart:open", openCart);

  $("#cartCheckoutBtn")?.addEventListener("click", () => {
    if (cart.length === 0) return;
    setCheckoutMode(true);
    setTimeout(() => fullNameInput?.focus(), 60);
  });

  $("#cartBackBtn")?.addEventListener("click", () => {
    setCheckoutMode(false);
  });

  const ORDERS_STORAGE_KEY = "apex_auto_orders_v1";

  const readOrders = () => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    // طلبات تجريبية افتراضية عند أول زيارة للمتجر
    const sampleOrders = [
      {
        id: "APEX-1042",
        date: "2026-11-26",
        statusStep: 2, // 0: مستلم | 1: قيد التجهيز | 2: خرج للتوصيل | 3: تم التسليم
        customer: {
          fullName: "كريم سامي",
          email: "karim@example.com",
          phone: "01012345678",
          address: "الشيخ زايد، الحي الرابع، الجيزة",
        },
        total: 102500,
        items: [
          {
            id: 2,
            name: "طقم فرامل Brembo GT 6-Piston",
            category: "أنظمة الفرامل",
            price: 38500,
            image: "images/brembo-kit.png",
            qty: 1,
          },
          {
            id: 3,
            name: "طقم جنوط BBS Forged مقاس 20",
            category: "الجنوط والإطارات",
            price: 64000,
            image: "images/forged wheels.png",
            qty: 1,
          },
        ],
      },
      {
        id: "APEX-1019",
        date: "2026-11-18",
        statusStep: 3,
        customer: {
          fullName: "كريم سامي",
          email: "karim@example.com",
          phone: "01012345678",
          address: "الشيخ زايد، الحي الرابع، الجيزة",
        },
        total: 52000,
        items: [
          {
            id: 4,
            name: "شاحن تيربو Garrett G30-770",
            category: "الموتور والتيربو",
            price: 52000,
            image: "images/turbo-kit.png",
            qty: 1,
          },
        ],
      },
    ];
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(sampleOrders));
    } catch {}
    return sampleOrders;
  };

  window.StoreOrders = {
    all: readOrders,
    save(orders) {
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
      } catch {}
    },
  };

  checkoutForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = fullNameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const phone = phoneInput?.value.trim() || "";
    const address = addressInput?.value.trim() || "";

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneDigits = phone.replace(/[\s\-()]/g, "");
    const phoneValid = /^[+]?\d{7,15}$/.test(phoneDigits);

    const showCheckoutError = (msg, inputEl) => {
      if (checkoutErrorEl) {
        checkoutErrorEl.textContent = msg;
        checkoutErrorEl.hidden = false;
      }
      inputEl?.focus();
    };

    if (fullName.length < 2) {
      return showCheckoutError("من فضلك أدخل الاسم بالكامل.", fullNameInput);
    }
    if (!emailValid) {
      return showCheckoutError("من فضلك أدخل بريد إلكتروني صحيح.", emailInput);
    }
    if (!phoneValid) {
      return showCheckoutError("من فضلك أدخل رقم هاتف صحيح.", phoneInput);
    }
    if (address.length < 5) {
      return showCheckoutError("من فضلك أدخل العنوان بالتفصيل.", addressInput);
    }

    const orderId = `APEX-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toISOString().slice(0, 10),
      statusStep: 1,
      customer: { fullName, email, phone, address },
      total: getSubtotal(),
      items: cart.map((item) => ({ ...item })),
    };

    const existingOrders = window.StoreOrders.all();
    existingOrders.unshift(newOrder);
    window.StoreOrders.save(existingOrders);

    checkoutForm.reset();
    clearCart();
    closeCart();

    window.location.href = `track.html?order=${encodeURIComponent(orderId)}`;
  });

  toastOpenBtn?.addEventListener("click", () => {
    toastEl?.classList.remove("is-visible");
    if (toastEl) toastEl.hidden = true;
    openCart();
  });

  cartDrawer?.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-cart]")) closeCart();

    const row = e.target.closest("[data-cart-id]");
    if (!row) return;
    const id = row.dataset.cartId;

    if (e.target.closest("[data-qty-inc]")) updateQty(id, 1);
    if (e.target.closest("[data-qty-dec]")) updateQty(id, -1);
    if (e.target.closest("[data-remove-item]")) removeItem(id);
  });

  $("#cartClearBtn")?.addEventListener("click", clearCart);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cartDrawer?.classList.contains("open")) {
      closeCart();
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      cart = readCart();
      renderCart();
    }
  });

  window.StoreCart = {
    add: addItem,
    addBundle,
    open: openCart,
    close: closeCart,
    clear: clearCart,
    count: getTotalCount,
    notify: showNotification,
  };

  renderCart();
})();

/* =====================================================================
   3. Mobile Drawer & Static Links
   ===================================================================== */
(() => {
  const drawer = $("#drawer");

  // منع السلوك الافتراضي للروابط الوهمية (#)
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href="#"]');
    if (link) e.preventDefault();
  });

  const resetDrawerSubmenus = () => {
    if (!drawer) return;
    $$(".drawer__group.is-open", drawer).forEach((group) => {
      group.classList.remove("is-open");
      const btn = $(".drawer__trigger", group);
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  };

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
    resetDrawerSubmenus();
  };

  if (drawer) {
    // غلاف داخلي لحركة فتح/غلق القوائم الفرعية بسلاسة
    $$(".drawer__sublist", drawer).forEach((sublist) => {
      const inner = document.createElement("div");
      inner.className = "drawer__sublist-inner";
      while (sublist.firstChild) inner.appendChild(sublist.firstChild);
      sublist.appendChild(inner);
    });

    $$(".drawer__trigger", drawer).forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const group = trigger.closest(".drawer__group");
        if (!group) return;
        const willOpen = !group.classList.contains("is-open");

        $$(".drawer__group.is-open", drawer).forEach((other) => {
          if (other !== group) {
            other.classList.remove("is-open");
            const otherBtn = $(".drawer__trigger", other);
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          }
        });

        group.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });

    $$("[data-close-menu]").forEach((el) =>
      el.addEventListener("click", closeMenu),
    );
    $$(".drawer__links > .drawer__link, .drawer__sublink", drawer).forEach(
      (el) => el.addEventListener("click", closeMenu),
    );
  }

  $("#openMenu")?.addEventListener("click", openMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
})();

/* =====================================================================
   4. Hero Deals Slider & Theme Switcher (index.html)
   ===================================================================== */
(() => {
  const heroMedia = $("#heroMedia");
  const heroContent = $("#heroContent");
  const list = $("#dealList");
  const dotsWrap = $("#dots");
  const stage = $("#stage");

  if (!heroMedia || !heroContent || !list || !dotsWrap || !stage) return;

  // theme: carbon | racing-red | pearl | midnight-blue
  const deals = [
    {
      id: "gtr-nismo",
      category: "سيارات رياضية",
      cardName: "نيسان GT-R نيسمو",
      discountTag: "-12%",
      badge: "عرض خاص لفترة محدودة",
      watermark: "GT-R NISMO",
      title: "Nissan GT-R Nimso",
      desc: "قوة 600 حصان مع باقة صيانة مجانية لمدة 3 سنوات وترخيص مجاني لأول سنة.",
      price: 4250000,
      oldPrice: 4800000,
      ctaText: "احجز السيارة الآن",
      offerNote: "متبقي 3 سيارات فقط",
      theme: "carbon",
      image: "images/nissan.png",
    },
    {
      id: "brembo-kit",
      category: "قطع غيار رياضية",
      cardName: "طقم فرامل Brembo GT",
      discountTag: "-25%",
      badge: "خصم 25% على أنظمة الفرامل",
      watermark: "BREMBO GT",
      title: "طقم فرامل<br />Brembo 6-Piston",
      desc: "طنابير مهواة مع تيل سيراميك عالي التحمل لأقصر مسافة توقف في الظروف الشاقة.",
      price: 38500,
      oldPrice: 51000,
      ctaText: "اطلب الطقم الآن",
      offerNote: "شامل التركيب المجاني",
      theme: "racing-red",
      image: "images/brembo-kit.png",
    },
    {
      id: "forged-wheels",
      category: "جنوط وإطارات",
      cardName: "طقم جنوط BBS Forged",
      discountTag: "-18%",
      badge: "باقة التوفير الرباعية",
      watermark: "BBS FORGED",
      title: "جنوط BBS<br />مقاس 20 إنش",
      desc: "سبائك ألومنيوم خفيفة الوزن لثبات أعلى على السرعات العالية واستهلاك وقود أقل.",
      price: 64000,
      oldPrice: 78000,
      ctaText: "استفد بالعرض",
      offerNote: "ضمان 5 سنوات ضد الكسر",
      theme: "pearl",
      image: "images/forged wheels.png",
    },
    {
      id: "garrett-turbo",
      category: "تعديل المحركات",
      cardName: "شاحن تيربو Garrett G30",
      discountTag: "-20%",
      badge: "عرض الأداء الفائق",
      watermark: "TURBO G30",
      title: "تيربو Garrett<br />G30-770",
      desc: "استجابة فورية للمحرك وزيادة في القدرة الحصانية تصل إلى 750 حصان مع تبريد مزدوج.",
      price: 52000,
      oldPrice: 65000,
      ctaText: "اطلب القطعة الآن",
      offerNote: "متوفر توصيل سريع",
      theme: "midnight-blue",
      image: "images/turbo-kit.png",
    },
  ];

  const DEFAULT_THEME = "carbon";
  const heroWatermark = $("#heroWatermark");
  const heroBadge = $("#heroBadge span");
  const heroTitle = $("#heroTitle");
  const heroDesc = $("#heroDesc");
  const heroPrice = $("#heroPrice");
  const heroOldPrice = $("#heroOldPrice");
  const heroCtaText = $("#heroCtaText");
  const heroOfferNote = $("#heroOfferNote");

  let current = Math.max(
    0,
    deals.findIndex((d) => d.theme === DEFAULT_THEME),
  );
  let swapTimer;

  // رسم كروت العروض والنقاط
  list.innerHTML = deals
    .map(
      (d, i) => `
      <button class="deal-card" type="button" data-index="${i}" aria-pressed="false">
        <span class="deal-card__tag">${d.discountTag}</span>
        <img class="deal-card__img" src="${d.image}" alt="" loading="lazy" />
        <span class="deal-card__divider"></span>
        <span class="deal-card__info">
          <span class="deal-card__category">${d.category}</span>
          <span class="deal-card__name">${d.cardName}</span>
          <span class="deal-card__price">${formatPrice(d.price)}</span>
        </span>
      </button>`,
    )
    .join("");

  dotsWrap.innerHTML = deals
    .map(
      (d, i) =>
        `<button class="dot" type="button" role="tab" data-index="${i}" aria-label="${d.cardName}"></button>`,
    )
    .join("");

  const cards = $$(".deal-card", list);
  const dots = $$(".dot", dotsWrap);

  // تحميل صور العروض مسبقاً لتقليل التقطيع عند التبديل
  deals.forEach((d) => {
    const img = new Image();
    img.src = d.image;
  });

  const scrollCardIntoView = (card) => {
    const left = card.offsetLeft - (list.clientWidth - card.clientWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  };

  const updateHeroText = (deal) => {
    if (heroWatermark) heroWatermark.textContent = deal.watermark;
    if (heroBadge) heroBadge.textContent = deal.badge;
    if (heroTitle) heroTitle.innerHTML = deal.title;
    if (heroDesc) heroDesc.textContent = deal.desc;
    if (heroPrice) heroPrice.textContent = formatPrice(deal.price);
    if (heroOldPrice) heroOldPrice.textContent = formatPrice(deal.oldPrice);
    if (heroCtaText) heroCtaText.textContent = deal.ctaText;
    if (heroOfferNote) {
      heroOfferNote.innerHTML = `<i class="fa-regular fa-clock"></i> ${deal.offerNote}`;
    }
  };

  const setDeal = (index, { animate = true } = {}) => {
    current = (index + deals.length) % deals.length;
    const deal = deals[current];

    // 1) تغيير ثيم الصفحة بالكامل
    document.body.dataset.theme = deal.theme;

    // 2) تفعيل الكارت والنقطة المطابقة
    cards.forEach((card, i) => {
      const active = i === current;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", String(active));
    });

    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    if (cards[current]) scrollCardIntoView(cards[current]);

    // 3) تحديث الصورة ومحتوى العرض في الـ Hero
    if (!animate) {
      heroMedia.src = deal.image;
      heroMedia.alt = deal.cardName;
      updateHeroText(deal);
      return;
    }

    clearTimeout(swapTimer);
    heroMedia.classList.add("is-out");
    heroContent.classList.add("is-swapping");

    swapTimer = setTimeout(() => {
      heroMedia.src = deal.image;
      heroMedia.alt = deal.cardName;
      updateHeroText(deal);

      heroMedia.classList.remove("is-out");
      heroContent.classList.remove("is-swapping");
    }, 260);
  };

  list.addEventListener("click", (e) => {
    const card = e.target.closest(".deal-card");
    if (card) setDeal(Number(card.dataset.index));
  });

  dotsWrap.addEventListener("click", (e) => {
    const dot = e.target.closest(".dot");
    if (dot) setDeal(Number(dot.dataset.index));
  });

  $("#prevDeal")?.addEventListener("click", () => setDeal(current - 1));
  $("#nextDeal")?.addEventListener("click", () => setDeal(current + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") setDeal(current - 1);
    if (e.key === "ArrowLeft") setDeal(current + 1);
  });

  // السحب باللمس على الموبايل
  let touchStartX = 0;

  stage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );

  stage.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) setDeal(current + (dx > 0 ? 1 : -1));
    },
    { passive: true },
  );

  $("#heroCta")?.addEventListener("click", (e) => {
    e.preventDefault();
    const deal = deals[current];
    if (deal && window.StoreCart) {
      window.StoreCart.add({
        id: deal.id,
        name: deal.cardName,
        category: deal.category,
        price: deal.price,
        image: deal.image,
      });
      window.StoreCart.open();
    }
  });

  setDeal(current, { animate: false });
})();

/* =====================================================================
   5. Home Products Grid, Filter & See More (index.html)
   ===================================================================== */
(() => {
  const homeProductsGrid = $("#productsGrid");
  if (!homeProductsGrid) return;

  const products = window.STORE_PRODUCTS || [];
  const homeFilterTabs = $("#productFilters");
  const seeMoreBtn = $("#seeMoreBtn");
  const seeMoreText = $("#seeMoreText");

  const INITIAL_VISIBLE = 8;
  let activeCategory = "all";
  let isExpanded = false;

  const renderHomeProducts = () => {
    const filtered =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.type === activeCategory);

    const visibleItems = isExpanded
      ? filtered
      : filtered.slice(0, INITIAL_VISIBLE);

    homeProductsGrid.innerHTML = visibleItems
      .map(
        (item) => `
        <article class="product-card" data-id="${item.id}">
          ${buildBadges(item)}
          <a href="product-details.html?id=${item.id}" class="product-card__media product-card__link">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </a>
          <div class="product-card__body">
            <div class="product-card__meta">
              <span>${item.category}${item.brandLabel ? ` • ${item.brandLabel}` : ""}</span>
              <span class="product-card__rating">
                <i class="fa-solid fa-star"></i> ${item.rating}
              </span>
            </div>
            <h3 class="product-card__title">
              <a href="product-details.html?id=${item.id}">${item.name}</a>
            </h3>
            <div class="product-card__footer">
              <div>
                <span class="product-card__price">${formatPrice(item.price)}</span>
                ${
                  item.oldPrice
                    ? `<span class="product-card__old">${formatPrice(item.oldPrice)}</span>`
                    : ""
                }
              </div>
              <button class="product-card__btn" type="button" data-add-cart aria-label="أضف ${item.name} إلى السلة">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </article>`,
      )
      .join("");

    if (seeMoreBtn && seeMoreText) {
      const hasMore = filtered.length > INITIAL_VISIBLE;
      seeMoreBtn.hidden = !hasMore;
      seeMoreBtn.classList.toggle("is-expanded", isExpanded);
      seeMoreText.textContent = isExpanded ? "عرض أقل" : "عرض المزيد";
    }
  };

  homeFilterTabs?.addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;

    activeCategory = tab.dataset.cat;
    isExpanded = false;

    $$(".filter-tab", homeFilterTabs).forEach((btn) =>
      btn.classList.toggle("is-active", btn === tab),
    );

    renderHomeProducts();
  });

  seeMoreBtn?.addEventListener("click", () => {
    isExpanded = !isExpanded;
    renderHomeProducts();
  });

  homeProductsGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (!addBtn) return;
    const card = addBtn.closest(".product-card");
    const product = products.find((p) => String(p.id) === card?.dataset.id);
    if (product && window.StoreCart) {
      window.StoreCart.add(product);
      addBtn.classList.add("is-added");
      setTimeout(() => addBtn.classList.remove("is-added"), 450);
    }
  });

  renderHomeProducts();
})();

/* =====================================================================
   6. Catalog Page Filtering, Brand Filter, Search & Sort (products.html)
   ===================================================================== */
(() => {
  const catalogGrid = $("#catalogGrid");
  if (!catalogGrid) return;

  const products = window.STORE_PRODUCTS || [];
  const emptyState = $("#catalogEmpty");
  const countEl = $("#catalogCount");
  const titleEl = $("#catalogTitle");
  const breadcrumbEl = $("#breadcrumbCurrent");

  const catTabs = $("#catTabs");
  const brandFilter = $("#brandFilter");
  const subFilter = $("#subFilter");
  const searchInput = $("#searchInput");
  const sortSelect = $("#sortSelect");
  const resetBtn = $("#resetFiltersBtn");

  const TITLES = {
    all: "جميع السيارات وقطع الغيار",
    cars: "قسم السيارات",
    parts: "قسم قطع الغيار",
    wheels: "قسم الجنوط والإطارات",
    sports: "سيارات رياضية",
    suv: "دفع رباعي SUV",
    sedan: "سيدان فاخرة",
    ev: "سيارات كهربائية",
    engine: "الموتور والتيربو",
    brakes: "أنظمة الفرامل",
    suspension: "المساعدين والعفشة",
    rims: "جنوط سبور",
    tires: "إطارات أداء عالي",
    oils: "الزيوت والفلاتر",
    tuning: "تعديل وإكسسوارات",
  };

  const BRAND_LABELS = {
    all: "كل البراندات",
    bmw: "BMW",
    kia: "Kia",
    nissan: "Nissan",
    brembo: "Brembo",
    bbs: "BBS",
    garrett: "Garrett",
  };

  // قراءة الفلاتر من رابط الصفحة عند التحميل
  const params = new URLSearchParams(window.location.search);
  const state = {
    cat: params.get("cat") || "all",
    sub: params.get("sub") || "all",
    brand: params.get("brand") || "all",
    search: "",
    sort: "default",
  };

  const syncUIWithState = () => {
    if (catTabs) {
      $$(".filter-tab", catTabs).forEach((btn) =>
        btn.classList.toggle("is-active", btn.dataset.cat === state.cat),
      );
    }
    if (brandFilter) {
      $$(".brand-pill", brandFilter).forEach((btn) =>
        btn.classList.toggle("is-active", btn.dataset.brand === state.brand),
      );
    }
    if (subFilter) subFilter.value = state.sub;

    const catLabel =
      state.sub !== "all"
        ? TITLES[state.sub] || TITLES[state.cat]
        : TITLES[state.cat] || TITLES.all;

    const label =
      state.brand !== "all"
        ? `${catLabel} — ${BRAND_LABELS[state.brand] || state.brand.toUpperCase()}`
        : catLabel;

    if (titleEl) titleEl.textContent = label;
    if (breadcrumbEl) breadcrumbEl.textContent = label;
  };

  const syncURL = () => {
    const url = new URL(window.location.href);
    if (state.cat && state.cat !== "all") {
      url.searchParams.set("cat", state.cat);
    } else {
      url.searchParams.delete("cat");
    }

    if (state.sub && state.sub !== "all") {
      url.searchParams.set("sub", state.sub);
    } else {
      url.searchParams.delete("sub");
    }

    if (state.brand && state.brand !== "all") {
      url.searchParams.set("brand", state.brand);
    } else {
      url.searchParams.delete("brand");
    }

    window.history.replaceState({}, "", url);
  };

  const renderCatalog = () => {
    let list = [...products];

    if (state.cat !== "all") {
      list = list.filter((p) => p.type === state.cat);
    }

    if (state.sub !== "all") {
      list = list.filter((p) => p.sub === state.sub);
    }

    if (state.brand !== "all") {
      list = list.filter((p) => p.brand === state.brand);
    }

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.brandLabel || "").toLowerCase().includes(q) ||
          (p.brand || "").toLowerCase().includes(q),
      );
    }

    if (state.sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    if (countEl) countEl.textContent = `${list.length} منتج`;

    if (list.length === 0) {
      catalogGrid.innerHTML = "";
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    catalogGrid.innerHTML = list
      .map(
        (item) => `
        <article class="product-card" data-id="${item.id}">
          ${buildBadges(item)}
          <a href="product-details.html?id=${item.id}" class="product-card__media product-card__link">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </a>
          <div class="product-card__body">
            <div class="product-card__meta">
              <span>${item.category}${item.brandLabel ? ` • ${item.brandLabel}` : ""}</span>
              <span class="product-card__rating">
                <i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)}
              </span>
            </div>
            <h3 class="product-card__title">
              <a href="product-details.html?id=${item.id}">${item.name}</a>
            </h3>
            <div class="product-card__footer">
              <div>
                <span class="product-card__price">${formatPrice(item.price)}</span>
                ${
                  item.oldPrice
                    ? `<span class="product-card__old">${formatPrice(item.oldPrice)}</span>`
                    : ""
                }
              </div>
              <button class="product-card__btn" type="button" data-add-cart aria-label="أضف ${item.name} إلى السلة">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </article>`,
      )
      .join("");
  };

  catTabs?.addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    state.cat = tab.dataset.cat;
    state.sub = "all";
    syncUIWithState();
    syncURL();
    renderCatalog();
  });

  brandFilter?.addEventListener("click", (e) => {
    const pill = e.target.closest(".brand-pill");
    if (!pill) return;
    state.brand = pill.dataset.brand;
    syncUIWithState();
    syncURL();
    renderCatalog();
  });

  subFilter?.addEventListener("change", () => {
    state.sub = subFilter.value;
    syncUIWithState();
    syncURL();
    renderCatalog();
  });

  searchInput?.addEventListener("input", () => {
    state.search = searchInput.value;
    renderCatalog();
  });

  sortSelect?.addEventListener("change", () => {
    state.sort = sortSelect.value;
    renderCatalog();
  });

  resetBtn?.addEventListener("click", () => {
    state.cat = "all";
    state.sub = "all";
    state.brand = "all";
    state.search = "";
    state.sort = "default";
    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "default";
    syncUIWithState();
    syncURL();
    renderCatalog();
  });

  catalogGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-cart]");
    if (!addBtn) return;
    const card = addBtn.closest(".product-card");
    const product = products.find((p) => String(p.id) === card?.dataset.id);
    if (product && window.StoreCart) {
      window.StoreCart.add(product);
      addBtn.classList.add("is-added");
      setTimeout(() => addBtn.classList.remove("is-added"), 450);
    }
  });

  syncUIWithState();
  renderCatalog();
})();

/* =====================================================================
   7. Preloader & Sale Popup Modal
   ===================================================================== */
(() => {
  const preloader = $("#preloader");
  const saleModal = $("#saleModal");
  const POPUP_DELAY_MS = 700;
  let popupTimer = null;

  const hidePreloader = () => {
    if (!preloader || preloader.hidden) return;
    preloader.classList.add("is-hidden");
    setTimeout(() => {
      preloader.hidden = true;
    }, 450);
  };

  const openSaleModal = () => {
    if (!saleModal) return;
    saleModal.removeAttribute("hidden");
    saleModal.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        saleModal.classList.add("is-open");
      });
    });
  };

  const closeSaleModal = () => {
    if (!saleModal || saleModal.hidden) return;
    if (popupTimer) {
      clearTimeout(popupTimer);
      popupTimer = null;
    }
    saleModal.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      if (!saleModal.classList.contains("is-open")) {
        saleModal.hidden = true;
      }
    }, 320);
  };

  const scheduleSaleModal = () => {
    if (!saleModal || popupTimer) return;
    popupTimer = setTimeout(openSaleModal, POPUP_DELAY_MS);
  };

  // onPageReady بتتنادى من حدثين (load + مهلة احتياطية 2.2 ثانية)،
  // فلازم تشتغل مرة واحدة بس، وإلا الـ popup بيفتح تانى بعد ما تقفله
  let pageReadyHandled = false;
  const onPageReady = () => {
    if (pageReadyHandled) return;
    pageReadyHandled = true;
    hidePreloader();
    scheduleSaleModal();
  };

  if (document.readyState === "complete") {
    onPageReady();
  } else {
    window.addEventListener("load", onPageReady, { once: true });
    setTimeout(onPageReady, 2200);
  }

  $$("[data-close-sale]").forEach((el) => {
    el.addEventListener("click", closeSaleModal);
  });

  $("#saleExploreBtn")?.addEventListener("click", () => {
    if (popupTimer) {
      clearTimeout(popupTimer);
      popupTimer = null;
    }
    saleModal?.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (saleModal) saleModal.hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && saleModal && !saleModal.hidden) {
      closeSaleModal();
    }
  });

  $("#copySaleCode")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    const code = btn.dataset.code || "APEX25";
    try {
      await navigator.clipboard?.writeText(code);
    } catch {}

    window.StoreCart?.notify?.(`تم نسخ كود الخصم (${code}) بنجاح`, {
      title: "كوبون الخصم جاهز",
      showCartBtn: false,
    });
  });

  // لإعادة فتح نافذة العروض في أي وقت للاختبار
  window.openSaleModal = openSaleModal;
  window.closeSaleModal = closeSaleModal;
})();

/* =====================================================================
   8. Product Details & Related Products (product-details.html)
   ===================================================================== */
(() => {
  const detailsWrap = $("#productDetailsWrap");
  if (!detailsWrap) return;

  const products = window.STORE_PRODUCTS || [];
  const params = new URLSearchParams(window.location.search);
  const product =
    products.find((p) => String(p.id) === String(params.get("id"))) ||
    products[0];

  if (!product) return;

  // الصور والألوان والفئات (افتراضية حسب نوع المنتج لو مش متحددة فى البيانات)
  const {
    isCar,
    images: galleryImages,
    colors: colorOptions,
    trims: trimOptions,
  } = getProductOptions(product);

  let activeImgIdx = 0;
  let selectedColor = colorOptions[0];
  let selectedTrim = trimOptions[0];
  let qty = 1;

  const currentPrice = () =>
    Number(product.price || 0) + Number(selectedTrim?.extraPrice || 0);

  // تحديث عنوان الصفحة ومسار التنقل
  document.title = `${product.name} — APEX AUTO`;
  if ($("#pdCrumbCat")) {
    $("#pdCrumbCat").textContent = product.category;
    $("#pdCrumbCat").href =
      `products.html?cat=${encodeURIComponent(product.type)}`;
  }
  if ($("#pdCrumbName")) {
    $("#pdCrumbName").textContent = product.name;
  }

  /* ---------- الباقة (Bundle) ----------
     product.bundle = { qty, price, giftIds: [ids], badge } */
  const bundle = product.bundle || null;
  const bQty = bundle ? Number(bundle.qty) || 2 : 0;
  const gifts = bundle
    ? (bundle.giftIds || [])
        .map((gid) => products.find((p) => String(p.id) === String(gid)))
        .filter(Boolean)
    : [];
  const bundleSaving = bundle ? product.price * bQty - bundle.price : 0;

  const bundleHTML = bundle
    ? `
      <div class="bp" id="pdBundle">
        <div class="bp-head">
          <span class="bp-tag">عرض الباقة</span>
          <strong class="bp-title">اشترِ ${bQty} بـ ${formatPrice(bundle.price)}${gifts.length ? " + هدية مجانية" : ""}</strong>
          ${
            bundleSaving > 0
              ? `<span class="bp-save"><s>${formatPrice(product.price * bQty)}</s> وفّر ${formatPrice(bundleSaving)}</span>`
              : ""
          }
        </div>
        <div class="bp-progress" aria-hidden="true"><span id="bpBar"></span></div>
        <div class="bp-slots" id="bpSlots"></div>
        <div class="bp-panel-wrap" id="bpPanel" aria-live="polite"></div>
        <div class="bp-foot" id="bpFoot"></div>
      </div>`
    : "";

  detailsWrap.innerHTML = `
    <!-- اليمين: التفاصيل واختيار اللون والفئة -->
    <div class="pd-info">
      <div class="pd-info__top">
        <div class="pd-info__tags">
          ${product.brandLabel ? `<span class="pd-brand-tag">${product.brandLabel}</span>` : ""}
          <span class="pd-cat-tag">${product.category}</span>
        </div>
        <a class="pd-rating" href="#reviews" id="pdRatingLink">
          <i class="fa-solid fa-star"></i>
          <strong>${Number(product.rating || 4.8).toFixed(1)}</strong>
          <span>(تقييم معتمد)</span>
        </a>
      </div>

      ${buildBadges(product, "pd-badges")}

      <h1 class="pd-title">${product.name}</h1>

      <p class="pd-desc">
        ${
          product.desc ||
          (isCar
            ? "أداء رياضي متكامل مع نظام تعليق متطور وتجهيزات أمان حديثة، متاحة الآن للحجز الفوري مع باقة صيانة وضمان معتمد من APEX AUTO."
            : "قطعة أصلية عالية الاعتمادية مصممة لتحمل أقصى ظروف القيادة، متوافقة بدقة مع مواصفات المصنع مع ضمان شامل.")
        }
      </p>

      <div class="pd-pricing">
        <span class="pd-price" id="pdPrice">${formatPrice(currentPrice())}</span>
        ${
          product.oldPrice
            ? `<span class="pd-old-price" id="pdOldPrice">${formatPrice(product.oldPrice)}</span>`
            : ""
        }
      </div>

      <!-- اختيار اللون -->
      <div class="pd-group">
        <div class="pd-group__head">
          <span>اختر اللون:</span>
          <span class="pd-group__selected" id="pdColorName">${selectedColor.name}</span>
        </div>
        <div class="pd-colors" id="pdColorsWrap">
          ${colorOptions
            .map(
              (c, idx) => `
              <button
                type="button"
                class="pd-color-btn${idx === 0 ? " is-active" : ""}"
                data-color-idx="${idx}"
                style="--swatch: ${c.hex}"
                title="${c.name}"
                aria-label="${c.name}"
              ></button>`,
            )
            .join("")}
        </div>
      </div>

      <!-- اختيار الفئة -->
      <div class="pd-group">
        <div class="pd-group__head">
          <span>اختر الفئة / الطراز:</span>
          <span class="pd-group__selected" id="pdTrimName">${selectedTrim.name}</span>
        </div>
        <div class="pd-trims" id="pdTrimsWrap">
          ${trimOptions
            .map(
              (t, idx) => `
              <button
                type="button"
                class="pd-trim-btn${idx === 0 ? " is-active" : ""}"
                data-trim-idx="${idx}"
              >
                <strong>${t.name}</strong>
                <span>${t.subtitle}${t.extraPrice ? ` (+${formatPrice(t.extraPrice)})` : ""}</span>
              </button>`,
            )
            .join("")}
        </div>
      </div>

      <!-- مميزات سريعة -->
      <div class="pd-specs">
        <div class="pd-spec-item">
          <i class="fa-solid fa-shield-halved"></i>
          <span>ضمان معتمد وفاتورة رسمية</span>
        </div>
        <div class="pd-spec-item">
          <i class="fa-solid fa-truck-fast"></i>
          <span>توصيل وتسليم سريع</span>
        </div>
      </div>

      <!-- الكمية وزر الإضافة للسلة -->
      <div class="pd-actions">
        <div class="pd-qty" role="group" aria-label="الكمية">
          <button type="button" id="pdQtyDec" aria-label="تقليل الكمية">−</button>
          <span id="pdQtyVal">1</span>
          <button type="button" id="pdQtyInc" aria-label="زيادة الكمية">+</button>
        </div>

        <button type="button" class="pd-add-btn" id="pdAddToCartBtn">
          <i class="fa-solid fa-cart-plus"></i>
          <span>أضف إلى السلة</span>
        </button>
      </div>

      ${bundleHTML}
    </div>

    <!-- الشمال: معرض الصور مع التبديل -->
    <div class="pd-gallery">
      <div class="pd-gallery__main">
        <img id="pdMainImg" src="${galleryImages[0]}" alt="${product.name}" />
      </div>

      <div class="pd-thumbs" id="pdThumbsWrap">
        ${galleryImages
          .map(
            (src, idx) => `
            <button
              type="button"
              class="pd-thumb${idx === 0 ? " is-active" : ""}"
              data-img-idx="${idx}"
              aria-label="عرض صورة ${idx + 1}"
            >
              <img src="${src}" alt="" loading="lazy" />
            </button>`,
          )
          .join("")}
      </div>
    </div>
  `;

  const mainImgEl = $("#pdMainImg");
  const priceEl = $("#pdPrice");
  const colorNameEl = $("#pdColorName");
  const trimNameEl = $("#pdTrimName");
  const qtyValEl = $("#pdQtyVal");

  const setGalleryImage = (index) => {
    activeImgIdx = (index + galleryImages.length) % galleryImages.length;
    if (mainImgEl) {
      mainImgEl.style.opacity = "0.35";
      setTimeout(() => {
        mainImgEl.src = galleryImages[activeImgIdx];
        mainImgEl.style.opacity = "1";
      }, 120);
    }
    $$(".pd-thumb", detailsWrap).forEach((btn, i) => {
      btn.classList.toggle("is-active", i === activeImgIdx);
    });
  };

  $("#pdThumbsWrap")?.addEventListener("click", (e) => {
    const thumb = e.target.closest("[data-img-idx]");
    if (thumb) setGalleryImage(Number(thumb.dataset.imgIdx));
  });

  $("#pdPrevImg")?.addEventListener("click", () =>
    setGalleryImage(activeImgIdx - 1),
  );
  $("#pdNextImg")?.addEventListener("click", () =>
    setGalleryImage(activeImgIdx + 1),
  );

  // اختيار اللون
  $("#pdColorsWrap")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-color-idx]");
    if (!btn) return;
    const idx = Number(btn.dataset.colorIdx);
    selectedColor = colorOptions[idx];
    if (colorNameEl) colorNameEl.textContent = selectedColor.name;

    $$(".pd-color-btn", detailsWrap).forEach((el, i) =>
      el.classList.toggle("is-active", i === idx),
    );

    if (typeof selectedColor.imgIndex === "number") {
      setGalleryImage(selectedColor.imgIndex);
    }
  });

  // اختيار الفئة
  $("#pdTrimsWrap")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-trim-idx]");
    if (!btn) return;
    const idx = Number(btn.dataset.trimIdx);
    selectedTrim = trimOptions[idx];
    if (trimNameEl) trimNameEl.textContent = selectedTrim.name;
    if (priceEl) priceEl.textContent = formatPrice(currentPrice());

    $$(".pd-trim-btn", detailsWrap).forEach((el, i) =>
      el.classList.toggle("is-active", i === idx),
    );
  });

  // التحكم في الكمية
  $("#pdQtyDec")?.addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    if (qtyValEl) qtyValEl.textContent = qty;
  });

  $("#pdQtyInc")?.addEventListener("click", () => {
    qty = Math.min(20, qty + 1);
    if (qtyValEl) qtyValEl.textContent = qty;
  });

  // الإضافة للسلة باللون والفئة المختارة
  $("#pdAddToCartBtn")?.addEventListener("click", () => {
    if (!window.StoreCart) return;
    const variantId = `${product.id}-${selectedColor.name}-${selectedTrim.name}`;
    window.StoreCart.add(
      {
        id: variantId,
        name: `${product.name} (${selectedColor.name} - ${selectedTrim.name})`,
        category: product.category,
        price: currentPrice(),
        image: galleryImages[activeImgIdx] || product.image,
      },
      qty,
    );
  });

  /* ---------- الفيديو + الوصف + التفاصيل + التقييمات ----------
     حقول اختيارية فى بيانات المنتج:
       description      : وصف طويل
       details          : [ "نقطة 1", "نقطة 2" ]
       video            : مسار الفيديو (الافتراضى videos/product-ID.mp4)
       videoOrientation : "portrait" أو "landscape" (لو سبتها فاضية بتتحدد لوحدها) */
  const longDesc =
    product.description ||
    (isCar
      ? `${product.name} مصممة لتقدّم تجربة قيادة متوازنة بين الأداء والراحة، مع تجهيزات أمان حديثة وضمان معتمد وصيانة دورية من APEX AUTO.`
      : `${product.name} قطعة أصلية مصنّعة بمعايير عالية لتتحمل أقسى ظروف القيادة، وتتوافق بدقة مع مواصفات المصنع مع ضمان شامل وفاتورة رسمية.`);

  const detailsList = product.details?.length
    ? product.details
    : [
        `القسم: ${product.category}`,
        ...(product.brandLabel ? [`الماركة: ${product.brandLabel}`] : []),
        "ضمان معتمد وفاتورة رسمية",
        "توصيل وتسليم سريع",
      ];

  const videoSrc = product.video || `videos/product-${product.id}.mp4`;
  const reviewsKey = `apex_auto_reviews_${product.id}`;

  detailsWrap.insertAdjacentHTML(
    "afterend",
    `
    <section class="pd-block pd-media${product.videoOrientation === "portrait" ? " is-portrait" : ""}" id="pdMedia">
      <div class="pd-media__grid">
        <div class="pd-media__video">
          <div class="pd-video__frame" id="pdVideoFrame">
            <video controls preload="metadata" playsinline poster="${esc(galleryImages[0])}" id="pdVideo">
              <source src="${esc(videoSrc)}" type="video/mp4" />
            </video>
          </div>
        </div>
        <div class="pd-media__text">
          <h2 class="pd-h2">وصف المنتج</h2>
          <p class="pd-long-desc">${esc(longDesc)}</p>
          <ul class="pd-details">
            ${detailsList.map((d) => `<li>${esc(d)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </section>

    <section class="pd-block pd-reviews" id="reviews">
      <h2 class="pd-h2">آراء العملاء</h2>
      <div class="pd-reviews__grid">
        <div class="pd-reviews__summary" id="pdReviewSummary"></div>

        <form class="pd-review-form" id="pdReviewForm" novalidate>
          <h3>اكتب تقييمك</h3>
          <div class="pd-stars-input" id="pdStarsInput" role="radiogroup" aria-label="تقييمك">
            ${[1, 2, 3, 4, 5]
              .map(
                (i) =>
                  `<button type="button" role="radio" aria-checked="false" aria-label="${i} نجوم" data-star="${i}"><i class="fa-regular fa-star"></i></button>`,
              )
              .join("")}
          </div>
          <div class="pd-field">
            <label for="pdReviewName">الاسم</label>
            <input id="pdReviewName" type="text" maxlength="40" placeholder="مثال: أحمد محمود" required />
          </div>
          <div class="pd-field">
            <label for="pdReviewText">رأيك فى المنتج</label>
            <textarea id="pdReviewText" rows="4" maxlength="600" placeholder="حدّثنا عن الجودة والأداء وتجربتك..." required></textarea>
          </div>
          <p class="pd-form-error" id="pdReviewError" role="alert" hidden></p>
          <button type="submit" class="pd-submit">نشر التقييم</button>
        </form>
      </div>
      <div class="pd-review-list" id="pdReviewList"></div>
    </section>
  `,
  );

  /* ---------- الفيديو: fallback + تحديد الاتجاه ---------- */
  const videoEl = $("#pdVideo");
  videoEl?.querySelector("source")?.addEventListener("error", () => {
    const frame = $("#pdVideoFrame");
    if (!frame) return;
    frame.innerHTML = `
      <div class="pd-video__empty">
        <i class="fa-regular fa-circle-play" aria-hidden="true"></i>
        <p>الفيديو قريباً</p>
      </div>`;
  });
  if (videoEl && !product.videoOrientation) {
    videoEl.addEventListener("loadedmetadata", () => {
      $("#pdMedia")?.classList.toggle(
        "is-portrait",
        videoEl.videoHeight > videoEl.videoWidth,
      );
    });
  }

  /* ---------- التقييمات (محفوظة فى localStorage لكل منتج) ---------- */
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

  let rating = 0;
  const starButtons = $$("#pdStarsInput button");
  const paintStars = (n) =>
    starButtons.forEach((b, i) => {
      b.querySelector("i").className =
        `fa-${i < n ? "solid" : "regular"} fa-star`;
      b.setAttribute("aria-checked", String(i + 1 === rating));
    });

  $("#pdStarsInput")?.addEventListener("click", (e) => {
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

    // لو فيه تقييمات حقيقية بنعرضها بدل التقييم الثابت فوق
    const ratingLink = $("#pdRatingLink");
    if (ratingLink && count) {
      ratingLink.innerHTML = `
        <span class="pd-stars">${stars(avg)}</span>
        <strong>${avg.toFixed(1)}</strong>
        <span>(${count} تقييم)</span>`;
    }

    const bars = [5, 4, 3, 2, 1]
      .map((n) => {
        const c = list.filter((r) => r.rating === n).length;
        const pct = count ? Math.round((c / count) * 100) : 0;
        return `
          <div class="pd-bar">
            <span>${n}</span>
            <i class="fa-solid fa-star" aria-hidden="true"></i>
            <div class="pd-bar__track"><div class="pd-bar__fill" style="width:${pct}%"></div></div>
            <span class="pd-bar__n">${c}</span>
          </div>`;
      })
      .join("");

    $("#pdReviewSummary").innerHTML = `
      <div class="pd-avg">
        <strong>${count ? avg.toFixed(1) : "–"}</strong>
        <div>
          <div class="pd-stars">${stars(avg)}</div>
          <span>${count} تقييم</span>
        </div>
      </div>
      ${bars}`;

    $("#pdReviewList").innerHTML = count
      ? list
          .map(
            (r) => `
          <article class="pd-review">
            <header>
              <strong>${esc(r.name)}</strong>
              <time>${esc(r.date)}</time>
            </header>
            <div class="pd-stars">${stars(r.rating)}</div>
            <p>${esc(r.text)}</p>
          </article>`,
          )
          .join("")
      : `<p class="pd-review-empty">كن أول من يقيّم هذا المنتج.</p>`;
  };
  renderReviews();

  $("#pdReviewForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#pdReviewName").value.trim();
    const text = $("#pdReviewText").value.trim();
    const err = $("#pdReviewError");

    if (!rating || !name || !text) {
      err.textContent = !rating
        ? "من فضلك اختر تقييم بالنجوم."
        : "من فضلك اكتب اسمك ورأيك.";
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
    window.StoreCart?.notify?.("شكراً لك! تم نشر تقييمك.", {
      title: "تم إضافة التقييم",
      showCartBtn: false,
    });
  });

  /* ---------- منطق الباقة (خطوة بخطوة) ---------- */
  if (bundle) {
    const pieces = Array.from({ length: bQty }, () => ({ color: 0, trim: 0 }));
    const hasGift = gifts.length > 0;
    const stepCount = bQty + (hasGift ? 1 : 0);
    let gift = gifts[0] || null;
    let giftColor = 0;
    let step = 0;

    const root = $("#pdBundle");
    const slotsEl = $("#bpSlots");
    const panelEl = $("#bpPanel");
    const footEl = $("#bpFoot");
    const barEl = $("#bpBar");

    const extrasTotal = () =>
      pieces.reduce(
        (sum, pc) => sum + Number(trimOptions[pc.trim]?.extraPrice || 0),
        0,
      );
    const bundleTotal = () => Number(bundle.price) + extrasTotal();

    const colorBtns = (list, sel) =>
      list
        .map(
          (c, i) => `
        <button type="button" class="bp-color${i === sel ? " is-selected" : ""}" data-color="${i}"
          style="--swatch:${esc(c.hex)}" title="${esc(c.name)}" aria-label="${esc(c.name)}">
          <i class="fa-solid fa-check bp-check" aria-hidden="true"></i>
        </button>`,
        )
        .join("");

    const trimBtns = (sel) =>
      trimOptions
        .map(
          (t, i) => `
        <button type="button" class="bp-trim${i === sel ? " is-selected" : ""}" data-trim="${i}">
          <strong>${esc(t.name)}</strong>
          <span>${esc(t.subtitle)}${t.extraPrice ? ` (+${formatPrice(t.extraPrice)})` : ""}</span>
        </button>`,
        )
        .join("");

    const renderSlots = () => {
      const items = pieces.map((pc, i) => {
        const c = colorOptions[pc.color];
        return {
          label: `القطعة ${i + 1}`,
          img: galleryImages[c.imgIndex || 0] || product.image,
          hex: c.hex,
          meta: `${c.name} · ${trimOptions[pc.trim].name}`,
        };
      });
      if (hasGift && gift) {
        const go = getProductOptions(gift);
        const gc = go.colors[giftColor];
        items.push({
          label: "هدية مجانية",
          img: go.images[gc.imgIndex || 0] || gift.image,
          hex: gc.hex,
          meta: gc.name,
          gift: true,
        });
      }
      slotsEl.innerHTML = items
        .map(
          (it, i) => `
        <button type="button" class="bp-slot${i === step ? " is-active" : ""}${it.gift ? " is-gift" : ""}" data-step="${i}">
          <span class="bp-slot__img"><img src="${esc(it.img)}" alt="" /></span>
          <span class="bp-slot__label">${esc(it.label)}</span>
          <span class="bp-slot__meta"><i class="bp-dot" style="--swatch:${esc(it.hex)}"></i>${esc(it.meta)}</span>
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
              <h4>اختر القطعة ${step + 1}</h4>
              ${step > 0 ? `<button type="button" class="bp-copy" data-copy>نفس القطعة ${step}</button>` : ""}
            </div>
            <span class="bp-label">اللون: <strong>${esc(colorOptions[pc.color].name)}</strong></span>
            <div class="bp-colors">${colorBtns(colorOptions, pc.color)}</div>
            <span class="bp-label">الفئة / الطراز</span>
            <div class="bp-trims">${trimBtns(pc.trim)}</div>
          </div>`;
      } else {
        const go = getProductOptions(gift);
        panelEl.innerHTML = `
          <div class="${cls}">
            <div class="bp-panel__top"><h4>اختر هديتك المجانية</h4></div>
            <div class="bp-gifts">
              ${gifts
                .map(
                  (g) => `
                <button type="button" class="bp-gift${g.id === gift.id ? " is-selected" : ""}" data-gift="${g.id}">
                  <span class="bp-gift__img"><img src="${esc(g.image)}" alt="" loading="lazy" /></span>
                  <span class="bp-gift__name">${esc(g.name)}</span>
                  <span class="bp-gift__price"><s>${formatPrice(g.price)}</s> <b>مجاناً</b></span>
                  <i class="fa-solid fa-check bp-check" aria-hidden="true"></i>
                </button>`,
                )
                .join("")}
            </div>
            <span class="bp-label">لون الهدية: <strong>${esc(go.colors[giftColor].name)}</strong></span>
            <div class="bp-colors">${colorBtns(go.colors, giftColor)}</div>
          </div>`;
      }
    };

    const renderFoot = () => {
      const last = step === stepCount - 1;
      const nextLabel =
        step + 1 < bQty ? `القطعة ${step + 2}` : "اختيار الهدية";
      footEl.innerHTML = `
        ${step > 0 ? `<button type="button" class="bp-back" data-back><i class="fa-solid fa-arrow-right"></i> رجوع</button>` : "<span></span>"}
        <button type="button" class="bp-go${last ? " is-final" : ""}" data-next>
          ${
            last
              ? `أضف الباقة — ${formatPrice(bundleTotal())}`
              : `التالي: ${nextLabel} <i class="fa-solid fa-arrow-left"></i>`
          }
        </button>`;
    };

    const goTo = (n) => {
      step = Math.max(0, Math.min(stepCount - 1, n));
      renderSlots();
      renderPanel(true);
      renderFoot();
      if (step < bQty) {
        const c = colorOptions[pieces[step].color];
        if (typeof c.imgIndex === "number") setGalleryImage(c.imgIndex);
      }
    };

    const refresh = () => {
      renderSlots();
      renderPanel(false);
      renderFoot();
    };

    const addBundle = () => {
      const first = colorOptions[pieces[0].color];
      const go = hasGift && gift ? getProductOptions(gift) : null;
      window.StoreCart?.addBundle({
        id: `bundle-${product.id}-${Date.now()}`,
        name: `${product.name} — باقة ${bQty} قطع`,
        category: product.category,
        price: bundleTotal(),
        image: galleryImages[first.imgIndex || 0] || product.image,
        meta: pieces
          .map(
            (pc, i) =>
              `#${i + 1} ${colorOptions[pc.color].name} / ${trimOptions[pc.trim].name}`,
          )
          .join(" • "),
        gift: go
          ? {
              id: gift.id,
              name: gift.name,
              image:
                go.images[go.colors[giftColor].imgIndex || 0] || gift.image,
              meta: go.colors[giftColor].name,
            }
          : null,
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
        pieces[step] = { ...pieces[step - 1] };
        const c = colorOptions[pieces[step].color];
        if (typeof c.imgIndex === "number") setGalleryImage(c.imgIndex);
        return refresh();
      }

      const g = e.target.closest(".bp-gift");
      if (g) {
        gift = gifts.find((x) => String(x.id) === g.dataset.gift) || gift;
        giftColor = 0;
        return refresh();
      }

      const colorBtn = e.target.closest(".bp-color");
      if (colorBtn) {
        const i = Number(colorBtn.dataset.color);
        if (step < bQty) {
          pieces[step].color = i;
          const c = colorOptions[i];
          if (typeof c.imgIndex === "number") setGalleryImage(c.imgIndex);
        } else {
          giftColor = i;
        }
        return refresh();
      }

      const trimBtn = e.target.closest(".bp-trim");
      if (trimBtn && step < bQty) {
        pieces[step].trim = Number(trimBtn.dataset.trim);
        refresh();
      }
    });

    refresh();
  }

  /* ---------- Related Products ---------- */
  const relatedGrid = $("#relatedProductsGrid");
  if (relatedGrid) {
    const sameBrandOrType = products.filter(
      (p) =>
        p.id !== product.id &&
        (p.brand === product.brand || p.type === product.type),
    );
    const fallback = products.filter(
      (p) => p.id !== product.id && !sameBrandOrType.includes(p),
    );
    const relatedList = [...sameBrandOrType, ...fallback].slice(0, 4);

    relatedGrid.innerHTML = relatedList
      .map(
        (item) => `
        <article class="product-card" data-id="${item.id}">
          ${buildBadges(item)}
          <a href="product-details.html?id=${item.id}" class="product-card__media product-card__link">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
          </a>
          <div class="product-card__body">
            <div class="product-card__meta">
              <span>${item.category}${item.brandLabel ? ` • ${item.brandLabel}` : ""}</span>
              <span class="product-card__rating">
                <i class="fa-solid fa-star"></i> ${item.rating.toFixed(1)}
              </span>
            </div>
            <h3 class="product-card__title">
              <a href="product-details.html?id=${item.id}">${item.name}</a>
            </h3>
            <div class="product-card__footer">
              <div>
                <span class="product-card__price">${formatPrice(item.price)}</span>
                ${
                  item.oldPrice
                    ? `<span class="product-card__old">${formatPrice(item.oldPrice)}</span>`
                    : ""
                }
              </div>
              <button class="product-card__btn" type="button" data-add-cart aria-label="أضف ${item.name} إلى السلة">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </article>`,
      )
      .join("");

    relatedGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-cart]");
      if (!addBtn) return;
      const card = addBtn.closest(".product-card");
      const relProduct = products.find(
        (p) => String(p.id) === card?.dataset.id,
      );
      if (relProduct && window.StoreCart) {
        window.StoreCart.add(relProduct);
        addBtn.classList.add("is-added");
        setTimeout(() => addBtn.classList.remove("is-added"), 450);
      }
    });
  }
})();

/* =====================================================================
   9. Orders History & Order Tracking (orders.html & track.html)
   ===================================================================== */
(() => {
  const STATUS_STEPS = [
    {
      title: "تم استلام الطلب",
      desc: "تم تأكيد بيانات طلبك بنجاح وجاري مراجعة القطع.",
      icon: "fa-clipboard-check",
    },
    {
      title: "قيد التجهيز والفحص",
      desc: "فحص المطابقة الفنية وتغليف المنتجات في مستودع APEX AUTO.",
      icon: "fa-gears",
    },
    {
      title: "خرج للتوصيل",
      desc: "الشحنة مع مندوب التوصيل في طريقها إلى عنوانك.",
      icon: "fa-truck-fast",
    },
    {
      title: "تم التسليم",
      desc: "تم تسليم الطلب بنجاح وتفعيل الضمان المعتمد.",
      icon: "fa-circle-check",
    },
  ];

  /* ---------- A. Orders Page (orders.html) ---------- */
  const ordersListEl = $("#ordersList");
  if (ordersListEl) {
    const ordersEmptyEl = $("#ordersEmpty");
    const filterTabs = $("#ordersFilterTabs");
    let filterMode = "all";

    const renderOrders = () => {
      const allOrders = window.StoreOrders?.all?.() || [];
      const filtered = allOrders.filter((o) => {
        if (filterMode === "active") return o.statusStep < 3;
        if (filterMode === "delivered") return o.statusStep >= 3;
        return true;
      });

      if (filtered.length === 0) {
        ordersListEl.innerHTML = "";
        if (ordersEmptyEl) ordersEmptyEl.hidden = false;
        return;
      }

      if (ordersEmptyEl) ordersEmptyEl.hidden = true;
      ordersListEl.innerHTML = filtered
        .map((order) => {
          const stepInfo = STATUS_STEPS[order.statusStep] || STATUS_STEPS[0];
          const isDelivered = order.statusStep >= 3;
          return `
            <article class="order-card">
              <div class="order-card__head">
                <div class="order-card__meta">
                  <span class="order-card__id">#${order.id}</span>
                  <span class="order-card__date">
                    <i class="fa-regular fa-calendar"></i> ${order.date}
                  </span>
                </div>
                <span class="order-status-badge${isDelivered ? " is-delivered" : ""}">
                  <i class="fa-solid ${stepInfo.icon}"></i>
                  <span>${stepInfo.title}</span>
                </span>
              </div>

              <div class="order-card__items">
                ${order.items
                  .map(
                    (item) => `
                    <div class="order-mini-item">
                      <img src="${item.image}" alt="${item.name}" loading="lazy" />
                      <div class="order-mini-item__info">
                        <div class="order-mini-item__name">${item.name}</div>
                        ${item.meta ? `<span class="order-mini-item__sub">${esc(item.meta)}</span>` : ""}
                        ${item.gift ? `<span class="order-mini-item__sub"><i class="fa-solid fa-gift"></i> هدية مجانية: ${esc(item.gift.name)}</span>` : ""}
                        <span class="order-mini-item__sub">
                          الكمية: ${item.qty} × ${formatPrice(item.price)}
                        </span>
                      </div>
                    </div>`,
                  )
                  .join("")}
              </div>

              <div class="order-card__foot">
                <div class="order-card__total">
                  إجمالي الطلب: <strong>${formatPrice(order.total)}</strong>
                </div>
                <div class="order-card__actions">
                  <a href="track.html?order=${encodeURIComponent(order.id)}" class="order-btn-track">
                    <i class="fa-solid fa-location-crosshairs"></i>
                    <span>تتبع الشحنة</span>
                  </a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    };

    filterTabs?.addEventListener("click", (e) => {
      const tab = e.target.closest(".filter-tab");
      if (!tab) return;
      filterMode = tab.dataset.status;
      $$(".filter-tab", filterTabs).forEach((b) =>
        b.classList.toggle("is-active", b === tab),
      );
      renderOrders();
    });

    renderOrders();
  }

  /* ---------- B. Track Page (track.html) ---------- */
  const trackResultWrap = $("#trackResultWrap");
  if (trackResultWrap) {
    const trackForm = $("#trackSearchForm");
    const trackInput = $("#trackQueryInput");
    const quickWrap = $("#trackQuickOrders");
    const allOrders = window.StoreOrders?.all?.() || [];

    if (quickWrap && allOrders.length) {
      quickWrap.innerHTML = `
        <span class="track-quick__label">طلباتك الأخيرة:</span>
        ${allOrders
          .slice(0, 4)
          .map(
            (o) => `
            <button type="button" class="filter-tab" data-quick-order="${o.id}">
              ${o.id}
            </button>`,
          )
          .join("")}
      `;

      quickWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-quick-order]");
        if (!btn) return;
        const id = btn.dataset.quickOrder;
        if (trackInput) trackInput.value = id;
        searchAndRenderOrder(id);
      });
    }

    const searchAndRenderOrder = (rawQuery) => {
      const q = String(rawQuery || "")
        .trim()
        .replace(/^#/, "")
        .toLowerCase();
      if (!q) return;

      const orders = window.StoreOrders?.all?.() || [];
      const found = orders.find(
        (o) =>
          o.id.toLowerCase() === q ||
          (o.customer?.phone || "").replace(/\s+/g, "").includes(q),
      );

      const url = new URL(window.location.href);
      url.searchParams.set("order", rawQuery.trim());
      window.history.replaceState({}, "", url);

      if (!found) {
        trackResultWrap.innerHTML = `
          <div class="catalog-empty">
            <i class="fa-solid fa-magnifying-glass"></i>
            <h3>لم يتم العثور على طلب مطابق</h3>
            <p>تأكد من كتابة رقم الطلب بشكل صحيح (مثال: APEX-1042) أو رقم الهاتف المسجل.</p>
          </div>
        `;
        return;
      }

      const currentStep = Number(found.statusStep) || 0;
      const stepInfo = STATUS_STEPS[currentStep] || STATUS_STEPS[0];

      trackResultWrap.innerHTML = `
        <div class="track-card">
          <div class="track-card__top">
            <div>
              <span class="sec-eyebrow">تفاصيل الشحنة</span>
              <h2 class="sec-title" style="font-size: 1.65rem;">طلب رقم #${found.id}</h2>
            </div>
            <span class="order-status-badge${currentStep >= 3 ? " is-delivered" : ""}">
              <i class="fa-solid ${stepInfo.icon}"></i>
              <span>${stepInfo.title}</span>
            </span>
          </div>

          <div class="track-steps">
            ${STATUS_STEPS.map((st, idx) => {
              const cls =
                idx < currentStep
                  ? "is-done"
                  : idx === currentStep
                    ? "is-current"
                    : "";
              return `
                <div class="track-step ${cls}">
                  <div class="track-step__icon">
                    <i class="fa-solid ${st.icon}"></i>
                  </div>
                  <h3 class="track-step__title">${st.title}</h3>
                  <p class="track-step__desc">${st.desc}</p>
                </div>
              `;
            }).join("")}
          </div>

          <div class="track-details-grid">
            <div class="track-detail-box">
              <span>اسم المستلم</span>
              <strong>${found.customer?.fullName || "—"}</strong>
            </div>
            <div class="track-detail-box">
              <span>رقم الهاتف</span>
              <strong dir="ltr" style="text-align: right;">${found.customer?.phone || "—"}</strong>
            </div>
            <div class="track-detail-box">
              <span>عنوان التوصيل</span>
              <strong>${found.customer?.address || "—"}</strong>
            </div>
            <div class="track-detail-box">
              <span>إجمالي الفاتورة</span>
              <strong style="color: var(--sec-accent);">${formatPrice(found.total)}</strong>
            </div>
          </div>

          <div class="order-card__items" style="padding: 0;">
            ${found.items
              .map(
                (item) => `
                <div class="order-mini-item">
                  <img src="${item.image}" alt="${item.name}" loading="lazy" />
                  <div class="order-mini-item__info">
                    <div class="order-mini-item__name">${item.name}</div>
                        ${item.meta ? `<span class="order-mini-item__sub">${esc(item.meta)}</span>` : ""}
                        ${item.gift ? `<span class="order-mini-item__sub"><i class="fa-solid fa-gift"></i> هدية مجانية: ${esc(item.gift.name)}</span>` : ""}
                    <span class="order-mini-item__sub">
                      الكمية: ${item.qty} × ${formatPrice(item.price)}
                    </span>
                  </div>
                </div>`,
              )
              .join("")}
          </div>
        </div>
      `;
    };

    trackForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (trackInput) searchAndRenderOrder(trackInput.value);
    });

    const params = new URLSearchParams(window.location.search);
    const initialOrder = params.get("order") || allOrders[0]?.id;
    if (initialOrder) {
      if (trackInput) trackInput.value = initialOrder;
      searchAndRenderOrder(initialOrder);
    }
  }
})();

/* =====================================================================
   10. Auth Popup Modal (Login & Create Account)
   ===================================================================== */
(() => {
  const USERS_KEY = "apex_auto_users_v1";
  const SESSION_KEY = "apex_auto_current_user_v1";

  const injectAuthModalIfMissing = () => {
    if (document.getElementById("authModal")) return;
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="auth-modal" id="authModal" role="dialog" aria-modal="true" aria-labelledby="authModalTitle" hidden>
        <div class="auth-modal__backdrop" data-close-auth></div>
        <div class="auth-modal__dialog">
          <button class="auth-modal__close" type="button" id="closeAuthModal" data-close-auth aria-label="إغلاق نافذة الحساب">
            <i class="fa-solid fa-xmark"></i>
          </button>

          <div class="auth-modal__head">
            <div class="logo">APEX<span>AUTO</span></div>
            <span class="auth-modal__eyebrow"><i class="fa-solid fa-shield-halved"></i> بوابة الأعضاء والعملاء</span>
            <h2 class="auth-modal__title" id="authModalTitle">تسجيل الدخول</h2>
            <p class="auth-modal__sub" id="authModalSub">سجّل دخولك لمتابعة طلباتك وإدارة مشترياتك بسهولة.</p>
          </div>

          <div class="auth-tabs" role="tablist" id="authTabs">
            <button type="button" class="auth-tab is-active" role="tab" aria-selected="true" data-auth-tab="login">تسجيل الدخول</button>
            <button type="button" class="auth-tab" role="tab" aria-selected="false" data-auth-tab="register">إنشاء حساب</button>
          </div>

          <form class="auth-form" id="loginForm" novalidate>
            <div class="auth-field">
              <label for="loginEmail">البريد الإلكتروني</label>
              <input type="email" id="loginEmail" name="email" placeholder="name@example.com" required />
            </div>
            <div class="auth-field">
              <label for="loginPassword">كلمة المرور</label>
              <input type="password" id="loginPassword" name="password" placeholder="••••••••" required />
            </div>
            <p class="auth-error" id="loginError" hidden></p>
            <button type="submit" class="auth-submit">
              <span>تسجيل الدخول</span>
              <i class="fa-solid fa-arrow-left"></i>
            </button>
            <p class="auth-switch">
              ليس لديك حساب؟
              <button type="button" data-switch-auth="register">إنشاء حساب جديد</button>
            </p>
          </form>

          <form class="auth-form" id="registerForm" hidden novalidate>
            <div class="auth-field">
              <label for="regName">الاسم بالكامل</label>
              <input type="text" id="regName" name="name" placeholder="مثال: أحمد محمود" required />
            </div>
            <div class="auth-field">
              <label for="regEmail">البريد الإلكتروني</label>
              <input type="email" id="regEmail" name="email" placeholder="name@example.com" required />
            </div>
            <div class="auth-field">
              <label for="regPhone">رقم الهاتف</label>
              <input type="tel" id="regPhone" name="phone" placeholder="01000000000" required />
            </div>
            <div class="auth-field">
              <label for="regPassword">كلمة المرور</label>
              <input type="password" id="regPassword" name="password" placeholder="6 أحرف أو أرقام على الأقل" required />
            </div>
            <p class="auth-error" id="registerError" hidden></p>
            <button type="submit" class="auth-submit">
              <span>إنشاء حساب</span>
              <i class="fa-solid fa-user-plus"></i>
            </button>
            <p class="auth-switch">
              لديك حساب بالفعل؟
              <button type="button" data-switch-auth="login">تسجيل الدخول</button>
            </p>
          </form>

          <div class="auth-profile" id="authProfileBox" hidden>
            <div class="auth-profile__card">
              <div class="auth-profile__avatar"><i class="fa-solid fa-user-check"></i></div>
              <div>
                <strong id="authUserName">اسم المستخدم</strong>
                <span id="authUserEmail">email@example.com</span>
              </div>
            </div>
            <div class="auth-profile__actions">
              <a href="orders.html" class="auth-profile__link" data-close-auth>
                <i class="fa-solid fa-box"></i>
                <span>عرض طلباتي</span>
              </a>
              <button type="button" class="auth-logout-btn" id="logoutBtn">
                <i class="fa-solid fa-right-from-bracket"></i>
                <span>تسجيل الخروج</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      `,
    );
  };

  injectAuthModalIfMissing();

  const authModal = $("#authModal");
  if (!authModal) return;

  const authBtn = $("#authBtn");
  const authDot = $("#authDot");
  const titleEl = $("#authModalTitle");
  const subEl = $("#authModalSub");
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
        ? `مرحباً ${user.name}`
        : "تسجيل الدخول أو إنشاء حساب";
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
      titleEl.textContent = isRegister ? "إنشاء حساب جديد" : "تسجيل الدخول";
    }
    if (subEl) {
      subEl.textContent = isRegister
        ? "أنشئ حسابك في APEX AUTO لحفظ بياناتك ومتابعة طلباتك."
        : "سجّل دخولك لمتابعة طلباتك وإدارة مشترياتك بسهولة.";
    }
  };

  const syncModalView = () => {
    const user = getCurrentUser();
    if (user) {
      if (tabsWrap) tabsWrap.hidden = true;
      if (loginForm) loginForm.hidden = true;
      if (registerForm) registerForm.hidden = true;
      if (profileBox) profileBox.hidden = false;
      if (titleEl) titleEl.textContent = "حسابي";
      if (subEl) subEl.textContent = "أنت مسجّل الدخول حالياً في APEX AUTO.";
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

  const openAuthModal = (defaultTab = "login") => {
    syncModalView();
    if (!getCurrentUser()) switchAuthTab(defaultTab);
    authModal.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => authModal.classList.add("is-open"));
    });
  };

  const closeAuthModal = () => {
    authModal.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      if (!authModal.classList.contains("is-open")) {
        authModal.hidden = true;
      }
    }, 300);
  };

  authBtn?.addEventListener("click", () => openAuthModal("login"));

  $$("[data-close-auth]", authModal).forEach((el) => {
    el.addEventListener("click", closeAuthModal);
  });

  tabsWrap?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-auth-tab]");
    if (tab) switchAuthTab(tab.dataset.authTab);
  });

  authModal.addEventListener("click", (e) => {
    const sw = e.target.closest("[data-switch-auth]");
    if (sw) switchAuthTab(sw.dataset.switchAuth);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !authModal.hidden) closeAuthModal();
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = ($("#loginEmail")?.value || "").trim().toLowerCase();
    const password = ($("#loginPassword")?.value || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (loginError) {
        loginError.textContent = "من فضلك أدخل بريد إلكتروني صحيح.";
        loginError.hidden = false;
      }
      return;
    }
    if (password.length < 4) {
      if (loginError) {
        loginError.textContent = "من فضلك أدخل كلمة المرور.";
        loginError.hidden = false;
      }
      return;
    }

    const users = readUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password,
    );

    const activeSession = matched
      ? { name: matched.name, email: matched.email, phone: matched.phone || "" }
      : {
          name: email.split("@")[0] || "عميل APEX",
          email,
          phone: "",
        };

    setCurrentUser(activeSession);
    loginForm.reset();
    closeAuthModal();
    window.StoreCart?.notify?.(`أهلاً بك يا ${activeSession.name}`, {
      title: "تم تسجيل الدخول",
      showCartBtn: false,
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
        registerError.textContent = "من فضلك أدخل الاسم بالكامل.";
        registerError.hidden = false;
      }
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (registerError) {
        registerError.textContent = "من فضلك أدخل بريد إلكتروني صحيح.";
        registerError.hidden = false;
      }
      return;
    }
    if (password.length < 6) {
      if (registerError) {
        registerError.textContent = "كلمة المرور يجب ألا تقل عن 6 أحرف.";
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
    closeAuthModal();
    window.StoreCart?.notify?.(`تم إنشاء حسابك بنجاح، أهلاً ${name}`, {
      title: "حساب جديد",
      showCartBtn: false,
    });
  });

  $("#logoutBtn")?.addEventListener("click", () => {
    setCurrentUser(null);
    window.StoreCart?.notify?.("تم تسجيل الخروج من حسابك.", {
      title: "تسجيل الخروج",
      showCartBtn: false,
    });
  });

  syncAuthHeaderUI();
  window.StoreAuth = {
    open: openAuthModal,
    close: closeAuthModal,
    user: getCurrentUser,
  };
})();

/* =====================================================================
   11. Expandable Navbar Search Bar
   ===================================================================== */
(() => {
  const toggleBtn = $("#searchToggleBtn");
  const searchBar = $("#navSearchBar");
  const searchForm = $("#navSearchForm");
  const searchInput = $("#navSearchInput");
  const clearBtn = $("#navSearchClear");
  const resultsBox = $("#navSearchResults");

  if (!toggleBtn || !searchBar || !searchInput) return;

  const isOpen = () => !searchBar.hidden;

  const renderQuickResults = (query) => {
    if (!resultsBox) return;
    const q = query.trim().toLowerCase();
    const list = window.STORE_PRODUCTS || [];

    if (!q || !list.length) {
      resultsBox.hidden = true;
      resultsBox.innerHTML = "";
      return;
    }

    const matches = list
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q) ||
          (p.brandLabel || "").toLowerCase().includes(q) ||
          (p.brand || "").toLowerCase().includes(q),
      )
      .slice(0, 5);

    resultsBox.hidden = false;

    if (!matches.length) {
      resultsBox.innerHTML = `<div class="nav-search__empty">لا توجد نتائج مطابقة لـ "${query.trim()}"</div>`;
      return;
    }

    resultsBox.innerHTML = matches
      .map(
        (item) => `
        <a href="product-details.html?id=${item.id}" class="nav-search__item">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <div class="nav-search__item-info">
            <span class="nav-search__item-title">${item.name}</span>
            <span class="nav-search__item-meta">${item.category}${item.brandLabel ? ` • ${item.brandLabel}` : ""}</span>
          </div>
          <span class="nav-search__item-price">${formatPrice(item.price)}</span>
        </a>
      `,
      )
      .join("");
  };

  const openSearch = () => {
    searchBar.hidden = false;
    toggleBtn.classList.add("is-active");
    toggleBtn.setAttribute("aria-expanded", "true");
    setTimeout(() => searchInput.focus(), 40);
    if (searchInput.value.trim()) renderQuickResults(searchInput.value);
  };

  const closeSearch = ({ returnFocus = false } = {}) => {
    if (!isOpen()) return;
    searchBar.hidden = true;
    toggleBtn.classList.remove("is-active");
    toggleBtn.setAttribute("aria-expanded", "false");
    if (resultsBox) {
      resultsBox.hidden = true;
      resultsBox.innerHTML = "";
    }
    if (returnFocus) toggleBtn.focus();
  };

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isOpen()) closeSearch();
    else openSearch();
  });

  searchInput.addEventListener("input", () => {
    const hasVal = searchInput.value.length > 0;
    if (clearBtn) clearBtn.hidden = !hasVal;
    renderQuickResults(searchInput.value);
  });

  clearBtn?.addEventListener("click", () => {
    searchInput.value = "";
    clearBtn.hidden = true;
    renderQuickResults("");
    searchInput.focus();
  });

  searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (!q) {
      searchInput.focus();
      return;
    }
    const catalogInput = $("#searchInput");
    if (catalogInput) {
      catalogInput.value = q;
      catalogInput.dispatchEvent(new Event("input", { bubbles: true }));
      closeSearch();
    } else {
      window.location.href = `products.html?search=${encodeURIComponent(q)}`;
    }
  });

  document.addEventListener("click", (e) => {
    if (!isOpen()) return;
    if (
      !e.target.closest("#navSearchBar") &&
      !e.target.closest("#searchToggleBtn")
    ) {
      closeSearch();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      closeSearch({ returnFocus: true });
    }
  });
})();

/* =====================================================================
   17. Recent Purchase Popup (Social Proof)
   ===================================================================== */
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
      : typeof window.STORE_PRODUCTS !== "undefined" &&
          Array.isArray(window.STORE_PRODUCTS)
        ? window.STORE_PRODUCTS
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
    if (Array.isArray(product.images)) return product.images[0] || "";
    return product.image || "";
  };

  const getProductHref = (id) =>
    `product-details.html?id=${encodeURIComponent(id)}`;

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
      <a class="proof__link" href="${esc(getProductHref(prodId))}">
        <div class="proof__img">
          <img src="${esc(imgSrc)}" alt="${esc(product.name)}" loading="lazy" />
        </div>
        <div class="proof__body">
          <p class="proof__who"><b>${esc(buyer)}</b>${esc(city)} purchased</p>
          <p class="proof__name">${esc(product.name)}</p>
          <p class="proof__time"><i class="fa-solid fa-circle-check" aria-hidden="true"></i>${esc(formatTime(entry.minutesAgo))}</p>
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
