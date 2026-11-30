/* ======================
  TechNova Main Script
=========================
  Table of Contents:
  1. Helpers & DOM References
  2. Products Database (Smartphones, Laptops, Gaming & More)
  3. Navbar Scroll Behavior
  4. Navigation Dropdowns & Mobile Drawer
  5. Cart & Wishlist State (localStorage)
  6. Toast Notifications & Drawers UI
  7. Checkout Modal & Order Submission
  8. Catalog Filtering, Slim Brand Strip & Search (products.html)
  9. Preloader & Sale Popup Modal
  10. Mobile Drawer Toggle
  11. Black Friday Deals Auto-Slider
========================= */

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];

  const navbar = $("#navbar");
  const drawer = $("#drawer");

  const CATEGORY_FALLBACK_IMAGES = {
    smartphones: [
      "images/Apple_IPhone_16.webp",
      "images/Samsung Galaxy S26.webp",
    ],
    laptops: ["images/Apple_MacBook_Air.webp", "images/laptop.webp"],
    gaming: ["images/play station.jpg", "images/accessories.webp"],
    tablets: ["images/tablet.jpg", "images/Apple_MacBook_Air.webp"],
    headphones: [
      "images/Apple_AirPods_Pro_2_Wireless.webp",
      "images/headphone.webp",
    ],
    smartwatches: ["images/Shop_Apple_Watch.webp", "images/accessories.webp"],
    cameras: ["images/cameras.jpg", "images/accessories.webp"],
    accessories: ["images/accessories.webp", "images/headphone.webp"],
  };

  const DEFAULT_COLORS = [
    { name: "Midnight Black", hex: "#18181b" },
    { name: "Silver Frost", hex: "#e4e4e7" },
    { name: "Royal Blue", hex: "#2563eb" },
  ];

  const ALL_PRODUCTS = [
    // --- Smartphones ---
    {
      id: "p1",
      name: "iPhone 16 Pro",
      category: "smartphones",
      brand: "Apple",
      price: 69990,
      img: "images/products/iPhone 16 blue.png",
      images: [
        "images/products/iPhone 16 Pink.png",
        "images/products/iPhone 16 Black.png",
        "images/products/iphone white.png",
      ],
      colors: [
        {
          name: "Desert Titanium",
          hex: "#c2a88d",
          img: "images/Apple_IPhone_16.webp",
        },
        {
          name: "Black Titanium",
          hex: "#27272a",
          img: "images/Apple_IPhone_16.webp",
        },
        {
          name: "White Titanium",
          hex: "#f4f4f5",
          img: "images/Apple_IPhone_16.webp",
        },
        {
          name: "Blue Titanium",
          hex: "#3b82f6",
          img: "images/Samsung Galaxy S26.webp",
        },
      ],
      description:
        "Crafted with a grade 5 titanium design, Camera Control, 4K 120fps Dolby Vision, and the A18 Pro chip for next-level performance.",
      specs: {
        Display: "6.3-inch Super Retina XDR ProMotion",
        Processor: "Apple A18 Pro Chip",
        Camera: "48MP Fusion + 48MP Ultra Wide",
        Battery: "Up to 27 hrs video playback",
      },
    },
    {
      id: "p5",
      name: "Samsung Galaxy S26 Ultra",
      category: "smartphones",
      brand: "Samsung",
      price: 64990,
      img: "images/Samsung Galaxy S26.webp",
      images: ["images/Samsung Galaxy S26.webp", "images/Apple_IPhone_16.webp"],
      colors: [
        {
          name: "Titanium Gray",
          hex: "#71717a",
          img: "images/Samsung Galaxy S26.webp",
        },
        {
          name: "Titanium Black",
          hex: "#18181b",
          img: "images/Samsung Galaxy S26.webp",
        },
        {
          name: "Cobalt Blue",
          hex: "#1d4ed8",
          img: "images/Samsung Galaxy S26.webp",
        },
      ],
      description:
        "Built-in S Pen, anti-reflective Dynamic AMOLED display, Galaxy AI tools, and an ultra-sharp quad camera system.",
      specs: {
        Display: "6.8-inch Dynamic AMOLED 2X 120Hz",
        Processor: "Snapdragon 8 Elite for Galaxy",
        Camera: "200MP Main + 50MP Periscope Zoom",
        Battery: "5000mAh with 45W Fast Charging",
      },
    },
    {
      id: "p15",
      name: "Xiaomi 15 Ultra",
      category: "smartphones",
      brand: "Xiaomi",
      price: 48990,
      img: "images/Samsung Galaxy S26.webp",
      images: ["images/Samsung Galaxy S26.webp", "images/Apple_IPhone_16.webp"],
      colors: [
        { name: "Obsidian Black", hex: "#111827" },
        { name: "Alpine White", hex: "#f8fafc" },
        { name: "Olive Green", hex: "#3f6212" },
      ],
      description:
        "Co-engineered Leica optics, flagship performance, and hyper-fast charging for everyday creators.",
      specs: {
        Display: "6.73-inch LTPO AMOLED 120Hz",
        Processor: "Snapdragon 8 Elite",
        Camera: "50MP Leica 1-inch Sensor",
        Battery: "5400mAh + 90W HyperCharge",
      },
    },
    {
      id: "p16",
      name: "Google Pixel 10 Pro",
      category: "smartphones",
      brand: "Google",
      price: 57990,
      img: "images/Apple_IPhone_16.webp",
      images: ["images/Apple_IPhone_16.webp", "images/Samsung Galaxy S26.webp"],
      colors: [
        { name: "Porcelain", hex: "#f3f4f6" },
        { name: "Obsidian", hex: "#111827" },
        { name: "Hazel", hex: "#6b7280" },
      ],
      description:
        "Pure Android experience powered by Google Tensor AI, Super Actua display, and computational photography.",
      specs: {
        Display: "6.3-inch Super Actua OLED",
        Processor: "Google Tensor G5",
        Camera: "Triple Pro Camera with 5x Zoom",
        Battery: "All-day adaptive battery",
      },
    },

    // --- Laptops ---
    {
      id: "p2",
      name: "MacBook Air M4",
      category: "laptops",
      brand: "Apple",
      price: 89990,
      img: "images/Apple_MacBook_Air.webp",
      images: ["images/Apple_MacBook_Air.webp", "images/laptop.webp"],
      colors: [
        { name: "Midnight", hex: "#1e293b" },
        { name: "Starlight", hex: "#e5dec9" },
        { name: "Space Gray", hex: "#64748b" },
        { name: "Silver", hex: "#e2e8f0" },
      ],
      description:
        "Silently powerful, ultra-thin portable laptop with M4 silicon, Liquid Retina display, and up to 18 hours of battery life.",
      specs: {
        Display: "13.6-inch Liquid Retina",
        Processor: "Apple M4 Chip",
        Memory: "16GB Unified Memory / 512GB SSD",
        Battery: "Up to 18 hours",
      },
    },
    {
      id: "p6",
      name: "XPS 14 Creator Edition",
      category: "laptops",
      brand: "Dell",
      price: 54990,
      img: "images/laptop.webp",
      images: ["images/laptop.webp", "images/Apple_MacBook_Air.webp"],
      colors: [
        { name: "Platinum", hex: "#cbd5e1" },
        { name: "Graphite", hex: "#334155" },
      ],
      description:
        "Precision-machined aluminum and glass design built for creative workflows, photo/video editing, and multitasking.",
      specs: {
        Display: "14.5-inch InfinityEdge OLED",
        Processor: "Intel Core Ultra 7",
        Memory: "16GB RAM / 1TB NVMe SSD",
        Port: "Thunderbolt 4 + MicroSD",
      },
    },
    {
      id: "p13",
      name: "Spectre x360 14",
      category: "laptops",
      brand: "HP",
      price: 61990,
      img: "images/laptop.webp",
      images: ["images/laptop.webp", "images/Apple_MacBook_Air.webp"],
      colors: [
        { name: "Nightfall Black", hex: "#0f172a" },
        { name: "Nocturne Blue", hex: "#1e3a8a" },
      ],
      description:
        "Convertible 2-in-1 touchscreen laptop with stylus support and crisp OLED visuals.",
      specs: {
        Display: "14-inch 2.8K OLED Touch",
        Processor: "Intel Core Ultra 7",
        Memory: "16GB RAM / 512GB SSD",
        Form: "360-degree Convertible",
      },
    },
    {
      id: "p17",
      name: "Legion Pro 7i",
      category: "laptops",
      brand: "Lenovo",
      price: 78990,
      img: "images/laptop.webp",
      images: ["images/laptop.webp", "images/play station.jpg"],
      colors: [
        { name: "Eclipse Black", hex: "#111827" },
        { name: "Glacier White", hex: "#f1f5f9" },
      ],
      description:
        "High-refresh gaming and performance powerhouse with advanced thermal cooling.",
      specs: {
        Display: "16-inch WQXGA 240Hz",
        Processor: "Intel Core i9",
        Graphics: "NVIDIA GeForce RTX",
        Cooling: "ColdFront Vapor Chamber",
      },
    },
    {
      id: "p18",
      name: "ROG Zephyrus G16",
      category: "laptops",
      brand: "ASUS",
      price: 84990,
      img: "images/laptop.webp",
      images: ["images/laptop.webp", "images/Apple_MacBook_Air.webp"],
      colors: [
        { name: "Eclipse Gray", hex: "#374151" },
        { name: "Platinum White", hex: "#f8fafc" },
      ],
      description:
        "Slim gaming and creator laptop blending high frame rates with a sleek CNC aluminum chassis.",
      specs: {
        Display: "16-inch ROG Nebula OLED 240Hz",
        Processor: "AMD Ryzen AI / Intel Core Ultra",
        Weight: "1.85 kg ultra-slim",
        Audio: "6-Speaker Dolby Atmos",
      },
    },

    // --- Gaming ---
    {
      id: "p10",
      name: "PlayStation 5 Pro",
      category: "gaming",
      brand: "PlayStation",
      price: 39990,
      img: "images/play station.jpg",
      images: ["images/play station.jpg", "images/accessories.webp"],
      colors: [
        { name: "Classic White", hex: "#f8fafc" },
        { name: "Midnight Black", hex: "#18181b" },
      ],
      description:
        "Next-gen console experience with upgraded GPU ray tracing, PSSR upscaling, and ultra-fast SSD.",
      specs: {
        Resolution: "Up to 4K 120fps / 8K support",
        Storage: "2TB Custom SSD",
        Features: "Ray Tracing + DualSense Haptics",
        Connectivity: "Wi-Fi 7 + HDMI 2.1",
      },
    },
    {
      id: "p19",
      name: "Xbox Series X 2TB Galaxy",
      category: "gaming",
      brand: "Xbox",
      price: 36990,
      img: "images/play station.jpg",
      images: ["images/play station.jpg"],
      colors: [
        { name: "Galaxy Black", hex: "#09090b" },
        { name: "Robot White", hex: "#f4f4f5" },
      ],
      description:
        "High-capacity Xbox Series X with Quick Resume, 120fps support, and spacious 2TB storage.",
      specs: {
        Storage: "2TB NVMe SSD",
        FrameRate: "Up to 120 FPS",
        Audio: "Spatial Sound & Dolby Atmos",
        Compatibility: "Smart Delivery & Game Pass",
      },
    },
    {
      id: "p20",
      name: "Nintendo Switch OLED",
      category: "gaming",
      brand: "Nintendo",
      price: 18990,
      img: "images/play station.jpg",
      images: ["images/play station.jpg"],
      colors: [
        { name: "White Joy-Con", hex: "#f8fafc" },
        { name: "Neon Red / Blue", hex: "#ef4444" },
      ],
      description:
        "Vibrant 7-inch OLED screen, wide adjustable stand, and dock with wired LAN port.",
      specs: {
        Display: "7-inch OLED Touchscreen",
        Storage: "64GB Internal (expandable)",
        Modes: "TV, Tabletop & Handheld",
        Battery: "4.5 to 9 hours",
      },
    },
    {
      id: "p21",
      name: "DualSense Edge Controller",
      category: "gaming",
      brand: "PlayStation",
      price: 8990,
      img: "images/play station.jpg",
      images: ["images/play station.jpg"],
      colors: [
        { name: "White & Black", hex: "#e5e7eb" },
        { name: "Midnight Black", hex: "#18181b" },
      ],
      description:
        "Customizable wireless pro controller with swappable stick caps, back buttons, and adjustable triggers.",
      specs: {
        Controls: "Remappable buttons & trigger stops",
        Sticks: "Replaceable stick modules",
        Case: "Carrying case + USB braided cable",
        Compatibility: "PS5 & PC",
      },
    },

    // --- Tablets ---
    {
      id: "p7",
      name: "iPad Pro M4",
      category: "tablets",
      brand: "Apple",
      price: 52990,
      img: "images/tablet.jpg",
      images: ["images/tablet.jpg", "images/Apple_MacBook_Air.webp"],
      colors: [
        { name: "Space Black", hex: "#18181b" },
        { name: "Silver", hex: "#e4e4e7" },
      ],
      description:
        "Impossibly thin tablet with Tandem OLED display, M4 speed, and Apple Pencil Pro support.",
      specs: {
        Display: "Ultra Retina XDR OLED",
        Processor: "Apple M4 Chip",
        Thickness: "5.1mm ultra-thin design",
        Accessories: "Apple Pencil Pro & Magic Keyboard",
      },
    },
    {
      id: "p8",
      name: "Galaxy Tab S10 Ultra",
      category: "tablets",
      brand: "Samsung",
      price: 44990,
      img: "images/tablet.jpg",
      images: ["images/tablet.jpg"],
      colors: [
        { name: "Moonstone Gray", hex: "#52525b" },
        { name: "Platinum Silver", hex: "#d4d4d8" },
      ],
      description:
        "Expansive tablet canvas with S Pen included, anti-reflection coating, and Galaxy AI note assist.",
      specs: {
        Display: "14.6-inch Dynamic AMOLED 2X",
        Stylus: "S Pen included in box",
        Durability: "IP68 water & dust resistance",
        Audio: "Quad speakers with Dolby Atmos",
      },
    },
    {
      id: "p22",
      name: "Lenovo Tab P12 Pro",
      category: "tablets",
      brand: "Lenovo",
      price: 27990,
      img: "images/tablet.jpg",
      images: ["images/tablet.jpg"],
      colors: [{ name: "Storm Grey", hex: "#4b5563" }],
      description:
        "Entertainment and productivity tablet with vivid AMOLED display and quad JBL speakers.",
      specs: {
        Display: "12.6-inch AMOLED 120Hz",
        Audio: "JBL Quad Speakers",
        Battery: "10200mAh fast charging",
        Productivity: "Split-screen & stylus support",
      },
    },

    // --- Headphones ---
    {
      id: "p3",
      name: "AirPods Pro 2",
      category: "headphones",
      brand: "Apple",
      price: 19990,
      img: "images/Apple_AirPods_Pro_2_Wireless.webp",
      images: [
        "images/Apple_AirPods_Pro_2_Wireless.webp",
        "images/headphone.webp",
      ],
      colors: [{ name: "Pure White", hex: "#f9fafb" }],
      description:
        "Up to 2x more Active Noise Cancellation, Adaptive Audio, Personalized Spatial Audio, and USB-C MagSafe Case.",
      specs: {
        Chip: "Apple H2 Headphone Chip",
        ANC: "Active Noise Cancellation + Transparency",
        Case: "MagSafe Charging Case (USB-C) with speaker",
        WaterResistance: "IP54 dust, sweat & water resistant",
      },
    },
    {
      id: "p9",
      name: "WH-1000XM6 Wireless ANC",
      category: "headphones",
      brand: "Sony",
      price: 14990,
      img: "images/headphone.webp",
      images: [
        "images/headphone.webp",
        "images/Apple_AirPods_Pro_2_Wireless.webp",
      ],
      colors: [
        { name: "Midnight Black", hex: "#111827" },
        { name: "Silver", hex: "#d1d5db" },
        { name: "Midnight Blue", hex: "#1e3a8a" },
      ],
      description:
        "Industry-leading noise cancellation, crystal-clear calls, and plush ear cushions for long flights.",
      specs: {
        NoiseCancelling: "Multi-mic HD Noise Cancelling",
        Battery: "Up to 30 hours with ANC",
        Connectivity: "Multipoint Bluetooth + LDAC",
        Comfort: "Lightweight swivel design",
      },
    },
    {
      id: "p23",
      name: "Galaxy Buds3 Pro",
      category: "headphones",
      brand: "Samsung",
      price: 9990,
      img: "images/Apple_AirPods_Pro_2_Wireless.webp",
      images: [
        "images/Apple_AirPods_Pro_2_Wireless.webp",
        "images/headphone.webp",
      ],
      colors: [
        { name: "Silver", hex: "#d4d4d8" },
        { name: "White", hex: "#ffffff" },
      ],
      description:
        "Blade lights design, 2-way speakers, and adaptive noise control tailored to your surroundings.",
      specs: {
        Audio: "2-way speaker + dual amplifier",
        Features: "Adaptive ANC & Voice Detect",
        Rating: "IP57 water & sweat resistant",
        Battery: "Up to 26 hrs with case",
      },
    },

    // --- Smartwatches ---
    {
      id: "p4",
      name: "Apple Watch Series 10",
      category: "smartwatches",
      brand: "Apple",
      price: 29990,
      img: "images/Shop_Apple_Watch.webp",
      images: ["images/Shop_Apple_Watch.webp", "images/accessories.webp"],
      colors: [
        { name: "Jet Black", hex: "#09090b" },
        { name: "Rose Gold", hex: "#e5a99c" },
        { name: "Silver Aluminum", hex: "#e2e8f0" },
      ],
      description:
        "Biggest, most advanced Apple Watch display yet in our thinnest design, with faster charging and health insights.",
      specs: {
        Display: "Wide-angle Always-On OLED",
        Health: "ECG, Heart Rate, Sleep & Vitals",
        WaterResistance: "50m water resistant",
        Charging: "Up to 80% in ~30 minutes",
      },
    },
    {
      id: "p14",
      name: "Galaxy Watch Ultra",
      category: "smartwatches",
      brand: "Samsung",
      price: 24990,
      img: "images/Shop_Apple_Watch.webp",
      images: ["images/Shop_Apple_Watch.webp"],
      colors: [
        { name: "Titanium Gray", hex: "#6b7280" },
        { name: "Titanium White", hex: "#f3f4f6" },
        { name: "Titanium Silver", hex: "#cbd5e1" },
      ],
      description:
        "Rugged titanium build engineered for extreme outdoor workouts, multi-day battery life, and GPS accuracy.",
      specs: {
        Case: "Grade 4 Titanium cushion design",
        Durability: "10ATM + MIL-STD-810H",
        GPS: "Dual-frequency GPS (L1 + L5)",
        Battery: "Multi-day endurance mode",
      },
    },

    // --- Cameras ---
    {
      id: "p11",
      name: "Alpha A7 IV Mirrorless",
      category: "cameras",
      brand: "Sony",
      price: 74990,
      img: "images/cameras.jpg",
      images: ["images/cameras.jpg", "images/accessories.webp"],
      colors: [{ name: "Matte Black", hex: "#18181b" }],
      description:
        "33MP full-frame hybrid mirrorless camera with Real-time Eye AF and 4K 60p video for photo and video pros.",
      specs: {
        Sensor: "33MP Full-Frame Exmor R CMOS",
        Video: "4K 60p 10-bit 4:2:2",
        Autofocus: "759 phase-detection points",
        Stabilization: "5-axis in-body IS",
      },
    },
    {
      id: "p24",
      name: "EOS R8 Full-Frame",
      category: "cameras",
      brand: "Canon",
      price: 68990,
      img: "images/cameras.jpg",
      images: ["images/cameras.jpg"],
      colors: [{ name: "Canon Black", hex: "#111827" }],
      description:
        "Lightweight full-frame mirrorless camera featuring Dual Pixel CMOS AF II and oversampled 4K video.",
      specs: {
        Sensor: "24.2MP Full-Frame CMOS",
        Video: "4K up to 60p + Full HD 180p",
        Weight: "Approx. 461g body only",
        Connectivity: "Wi-Fi & Bluetooth",
      },
    },

    // --- Accessories ---
    {
      id: "p12",
      name: "MagSafe Charging Kit",
      category: "accessories",
      brand: "Apple",
      price: 4990,
      img: "images/accessories.webp",
      images: ["images/accessories.webp", "images/Apple_IPhone_16.webp"],
      colors: [
        { name: "White", hex: "#f8fafc" },
        { name: "Black", hex: "#18181b" },
      ],
      description:
        "Snap-on magnetic wireless charging bundle for fast, aligned power delivery on compatible phones and earbuds.",
      specs: {
        Output: "Up to 25W fast wireless charging",
        Alignment: "Precision magnetic ring",
        Included: "MagSafe puck + power adapter",
        Safety: "Over-temperature protection",
      },
    },
    {
      id: "p25",
      name: "65W GaN Super Charger",
      category: "accessories",
      brand: "Samsung",
      price: 2490,
      img: "images/accessories.webp",
      images: ["images/accessories.webp"],
      colors: [
        { name: "Black", hex: "#111827" },
        { name: "White", hex: "#f9fafb" },
      ],
      description:
        "Compact Gallium Nitride multi-port fast charger capable of powering phones, tablets, and laptops.",
      specs: {
        Power: "65W USB-C PD / PPS",
        Tech: "Compact GaN efficiency",
        Ports: "Multi-device smart allocation",
        Portability: "Pocket-friendly travel size",
      },
    },
  ];

  const getProductImages = (product) => {
    if (Array.isArray(product.images) && product.images.length > 0) {
      return product.images;
    }
    const fallback = CATEGORY_FALLBACK_IMAGES[product.category] || [
      product.img,
    ];
    return product.img
      ? [product.img, ...fallback.filter((x) => x !== product.img)]
      : fallback;
  };

  const getProductColors = (product) => {
    if (Array.isArray(product.colors) && product.colors.length > 0) {
      return product.colors;
    }
    return DEFAULT_COLORS;
  };

  // ==========================================
  // 3. Navbar Scroll Behavior
  // ==========================================
  const onScroll = () => {
    if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ==========================================
  // Auto Card Image Slider (Inside Product Cards)
  // ==========================================
  const cardIntervals = new WeakMap();

  const initAutoCardSliders = (root = document) => {
    const mediaContainers = $$("[data-card-slider]", root);

    mediaContainers.forEach((container) => {
      if (cardIntervals.has(container)) {
        clearInterval(cardIntervals.get(container));
        cardIntervals.delete(container);
      }

      const imgs = $$(".popular-card__slide-img", container);
      const dots = $$(".popular-card__dot", container);
      if (imgs.length <= 1) return;

      let activeIdx = imgs.findIndex((img) =>
        img.classList.contains("is-active"),
      );
      if (activeIdx < 0) activeIdx = 0;

      const showSlide = (idx) => {
        activeIdx = (idx + imgs.length) % imgs.length;
        imgs.forEach((img, i) =>
          img.classList.toggle("is-active", i === activeIdx),
        );
        dots.forEach((dot, i) =>
          dot.classList.toggle("is-active", i === activeIdx),
        );
      };

      const startTimer = () => {
        if (cardIntervals.has(container))
          clearInterval(cardIntervals.get(container));
        const timer = setInterval(() => {
          showSlide(activeIdx + 1);
        }, 2600);
        cardIntervals.set(container, timer);
      };

      const stopTimer = () => {
        if (cardIntervals.has(container)) {
          clearInterval(cardIntervals.get(container));
          cardIntervals.delete(container);
        }
      };

      const parentCard = container.closest(".popular-card") || container;
      parentCard.addEventListener("mouseenter", stopTimer);
      parentCard.addEventListener("mouseleave", startTimer);

      startTimer();
    });
  };

  const buildProductCardHTML = (product) => {
    const imgs = getProductImages(product);
    const colors = getProductColors(product);
    const defaultColor = colors[0]?.name || "";
    const productUrl = `product.html?id=${encodeURIComponent(product.id)}`;

    return `
      <article
        class="popular-card"
        data-id="${product.id}"
        data-name="${product.name}"
        data-price="${product.price}"
        data-img="${product.img}"
        data-color="${defaultColor}"
      >
        <div class="popular-card__top">
          <a href="${productUrl}" class="popular-card__title-link">
            <h3 class="popular-card__name">${product.name}</h3>
          </a>
          <div class="popular-card__actions-group">
            <button class="popular-card__button wishlist-trigger" type="button" aria-label="Wishlist">
              <i class="fa-regular fa-heart"></i>
            </button>
            <button class="popular-card__button cart-trigger" type="button" aria-label="Cart">
              <i class="fa-solid fa-plus"></i>
            </button>
          </div>
        </div>

        <div class="popular-card__meta-row">
          <span class="popular-card__badge">${product.category}</span>
          <span class="popular-card__brand">${product.brand}</span>
        </div>

        <a
          href="${productUrl}"
          class="popular-card__media"
          data-card-slider
          aria-label="View ${product.name}"
        >
          ${imgs
            .map(
              (src, idx) => `
            <img
              class="popular-card__slide-img ${idx === 0 ? "is-active" : ""}"
              src="${src}"
              alt="${product.name} view ${idx + 1}"
              loading="lazy"
            />`,
            )
            .join("")}
          ${
            imgs.length > 1
              ? `<div class="popular-card__dots" aria-hidden="true">
                  ${imgs
                    .map(
                      (_, idx) =>
                        `<span class="popular-card__dot ${idx === 0 ? "is-active" : ""}"></span>`,
                    )
                    .join("")}
                </div>`
              : ""
          }
        </a>

        <p class="popular-card__price">From <strong>LE ${product.price.toLocaleString()}</strong></p>
      </article>`;
  };

  document.addEventListener("DOMContentLoaded", () => {
    // تفعيل التقليب التلقائي للبطاقات الثابتة في الصفحة الرئيسية (index.html)
    $$(".popular-products .popular-card").forEach((card) => {
      const id = card.dataset.id;
      const product = ALL_PRODUCTS.find((p) => p.id === id);
      const imgs = product ? getProductImages(product) : [card.dataset.img];
      const existingImg = card.querySelector(".popular-card__image");
      const nameEl = card.querySelector(".popular-card__name");
      const productUrl = `product.html?id=${encodeURIComponent(id || "p1")}`;

      if (nameEl && !nameEl.closest("a")) {
        const link = document.createElement("a");
        link.href = productUrl;
        link.className = "popular-card__title-link";
        nameEl.parentNode.insertBefore(link, nameEl);
        link.appendChild(nameEl);
      }

      if (existingImg && !card.querySelector("[data-card-slider]")) {
        const mediaLink = document.createElement("a");
        mediaLink.href = productUrl;
        mediaLink.className = "popular-card__media";
        mediaLink.setAttribute("data-card-slider", "");

        mediaLink.innerHTML = `
          ${imgs
            .map(
              (src, idx) => `
            <img
              class="popular-card__slide-img ${idx === 0 ? "is-active" : ""}"
              src="${src}"
              alt="${card.dataset.name || "Product"} view ${idx + 1}"
              loading="lazy"
            />`,
            )
            .join("")}
          ${
            imgs.length > 1
              ? `<div class="popular-card__dots" aria-hidden="true">
                  ${imgs
                    .map(
                      (_, idx) =>
                        `<span class="popular-card__dot ${idx === 0 ? "is-active" : ""}"></span>`,
                    )
                    .join("")}
                </div>`
              : ""
          }
        `;

        existingImg.replaceWith(mediaLink);
      }
    });

    initAutoCardSliders();

    // ==========================================
    // 4. Navigation Dropdowns & Mobile Drawer
    // ==========================================
    const drawerAccordions = document.querySelectorAll(".drawer__accordion");
    drawerAccordions.forEach((accordion) => {
      const toggle = accordion.querySelector(".drawer__accordion-toggle");
      if (toggle) {
        toggle.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          accordion.classList.toggle("is-open");
        });
      }
    });

    const navDropdown = document.getElementById("navDropdown");
    if (navDropdown) {
      const toggleBtn = navDropdown.querySelector(".nav-dropdown__toggle");
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navDropdown.classList.toggle("is-open");
        toggleBtn.setAttribute(
          "aria-expanded",
          navDropdown.classList.contains("is-open"),
        );
      });
      document.addEventListener("click", () => {
        navDropdown.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    }

    // ==========================================
    // 5. Cart & Wishlist State (localStorage)
    // ==========================================
    let cart = JSON.parse(localStorage.getItem("technova_cart")) || [];
    let wishlist = JSON.parse(localStorage.getItem("technova_wishlist")) || [];

    const saveState = () => {
      localStorage.setItem("technova_cart", JSON.stringify(cart));
      localStorage.setItem("technova_wishlist", JSON.stringify(wishlist));
    };

    const cartBtn = document.getElementById("cartBtn");
    const wishlistBtn = document.getElementById("wishlistBtn");
    const drawerWishlist = document.getElementById("drawerWishlist");
    const cartPanel = document.getElementById("cartPanel");
    const wishlistPanel = document.getElementById("wishlistPanel");
    const overlay = document.getElementById("sideDrawerOverlay");
    const closeCartBtn = document.getElementById("closeCartPanel");
    const closeWishlistBtn = document.getElementById("closeWishlistPanel");
    const cartBadgeEl = document.getElementById("cartBadge");
    const wishlistBadgeEl = document.getElementById("wishlistBadge");
    const cartDrawerCount = document.getElementById("cartDrawerCount");
    const wishlistDrawerCount = document.getElementById("wishlistDrawerCount");
    const cartItemsContainer = document.getElementById("cartItemsContainer");
    const wishlistItemsContainer = document.getElementById(
      "wishlistItemsContainer",
    );
    const cartSubtotal = document.getElementById("cartSubtotal");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const moveAllToCartBtn = document.getElementById("moveAllToCartBtn");

    // ==========================================
    // 6. Toast Notifications & Drawers UI
    // ==========================================
    const toastNotification = document.getElementById("toastNotification");
    const toastTitle = document.getElementById("toastTitle");
    const toastMessage = document.getElementById("toastMessage");

    const showToast = (title, message) => {
      if (toastNotification && toastTitle && toastMessage) {
        toastTitle.textContent = title;
        toastMessage.textContent = message;
        toastNotification.hidden = false;

        setTimeout(() => {
          toastNotification.hidden = true;
        }, 3000);
      }
    };

    const openOverlay = () => {
      if (!overlay) return;
      overlay.hidden = false;
      document.body.classList.add("no-scroll");
    };

    const closeOverlay = () => {
      if (overlay) overlay.hidden = true;
      if (cartPanel) cartPanel.classList.remove("open");
      if (wishlistPanel) wishlistPanel.classList.remove("open");
      document.body.classList.remove("no-scroll");
    };

    const updateUI = () => {
      saveState();

      const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);
      if (cartBadgeEl) {
        cartBadgeEl.textContent = totalCartItems;
        cartBadgeEl.hidden = totalCartItems <= 0;
      }
      if (cartDrawerCount)
        cartDrawerCount.textContent = `${totalCartItems} items`;

      if (wishlistBadgeEl) {
        wishlistBadgeEl.textContent = wishlist.length;
        wishlistBadgeEl.hidden = wishlist.length <= 0;
      }
      if (wishlistDrawerCount)
        wishlistDrawerCount.textContent = `${wishlist.length} items`;

      if (cartItemsContainer) {
        if (cart.length === 0) {
          cartItemsContainer.innerHTML = `
            <div class="side-panel__empty">
              <i class="fa-solid fa-bag-shopping"></i>
              <p>Your cart is empty</p>
            </div>`;
          if (cartSubtotal) cartSubtotal.textContent = "LE 0";
        } else {
          cartItemsContainer.innerHTML = cart
            .map(
              (item) => `
            <div class="side-item" data-id="${item.id}" data-color="${item.color || ""}">
              <img src="${item.img}" alt="${item.name}" class="side-item__img" />
              <div class="side-item__details">
                <h4 class="side-item__name">${item.name}${item.color ? ` (${item.color})` : ""}</h4>
                <div class="side-item__price">LE ${item.price.toLocaleString()}</div>
                <div class="side-item__controls">
                  <button class="side-item__qty-btn decrease-qty" type="button">-</button>
                  <span class="side-item__qty">${item.qty}</span>
                  <button class="side-item__qty-btn increase-qty" type="button">+</button>
                </div>
              </div>
              <button class="side-item__remove remove-cart-item" type="button" aria-label="Remove item">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>`,
            )
            .join("");

          const subtotal = cart.reduce(
            (sum, item) => sum + item.price * item.qty,
            0,
          );
          if (cartSubtotal)
            cartSubtotal.textContent = `LE ${subtotal.toLocaleString()}`;
        }
      }

      if (wishlistItemsContainer) {
        if (wishlist.length === 0) {
          wishlistItemsContainer.innerHTML = `
            <div class="side-panel__empty">
              <i class="fa-regular fa-heart"></i>
              <p>Your wishlist is empty</p>
            </div>`;
        } else {
          wishlistItemsContainer.innerHTML = wishlist
            .map(
              (item) => `
            <div class="side-item" data-id="${item.id}">
              <img src="${item.img}" alt="${item.name}" class="side-item__img" />
              <div class="side-item__details">
                <h4 class="side-item__name">${item.name}</h4>
                <div class="side-item__price">LE ${item.price.toLocaleString()}</div>
                <button class="side-panel__btn-checkout move-to-cart-single" type="button" style="margin-top: 8px; padding: 6px 12px; font-size: 12px;">Add to Cart</button>
              </div>
              <button class="side-item__remove remove-wishlist-item" type="button" aria-label="Remove item">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>`,
            )
            .join("");
        }
      }

      document.querySelectorAll(".popular-card").forEach((card) => {
        const id = card.dataset.id;
        const heartIcon = card.querySelector(".wishlist-trigger i");
        const isInWishlist = wishlist.some((w) => w.id === id);
        if (heartIcon) {
          heartIcon.className = isInWishlist
            ? "fa-solid fa-heart"
            : "fa-regular fa-heart";
          heartIcon.style.color = isInWishlist ? "var(--primary)" : "";
        }
      });
    };

    const addItemToCart = ({ id, name, price, img, color = "" }) => {
      const existing = cart.find(
        (item) => item.id === id && (item.color || "") === color,
      );
      if (existing) existing.qty++;
      else cart.push({ id, name, price, img, color, qty: 1 });

      updateUI();
      showToast(
        "Added to Cart",
        `${name}${color ? ` (${color})` : ""} has been added to your cart.`,
      );
      if (cartPanel) cartPanel.classList.add("open");
      openOverlay();
    };

    document.addEventListener("click", (e) => {
      const cartTrigger = e.target.closest(".cart-trigger");
      if (cartTrigger) {
        const card = cartTrigger.closest(".popular-card");
        if (!card) return;
        const { id, name, img, color } = card.dataset;
        const price = Number(card.dataset.price);
        addItemToCart({ id, name, price, img, color: color || "" });
      }

      const wishTrigger = e.target.closest(".wishlist-trigger");
      if (wishTrigger) {
        const card = wishTrigger.closest(".popular-card");
        if (!card) return;
        const { id, name, img } = card.dataset;
        const price = Number(card.dataset.price);
        const index = wishlist.findIndex((item) => item.id === id);

        if (index > -1) {
          wishlist.splice(index, 1);
          showToast(
            "Removed from Wishlist",
            `${name} was removed from your wishlist.`,
          );
        } else {
          wishlist.push({ id, name, price, img });
          showToast(
            "Added to Wishlist",
            `${name} has been added to your wishlist.`,
          );
        }
        updateUI();
      }
    });

    if (cartBtn) {
      cartBtn.addEventListener("click", () => {
        if (wishlistPanel) wishlistPanel.classList.remove("open");
        if (cartPanel) cartPanel.classList.add("open");
        openOverlay();
      });
    }

    const openWishlistDrawer = () => {
      if (cartPanel) cartPanel.classList.remove("open");
      if (wishlistPanel) wishlistPanel.classList.add("open");
      openOverlay();
    };

    if (wishlistBtn) wishlistBtn.addEventListener("click", openWishlistDrawer);
    if (drawerWishlist) {
      drawerWishlist.addEventListener("click", (e) => {
        e.preventDefault();
        openWishlistDrawer();
      });
    }

    if (closeCartBtn) closeCartBtn.addEventListener("click", closeOverlay);
    if (closeWishlistBtn)
      closeWishlistBtn.addEventListener("click", closeOverlay);
    if (overlay) overlay.addEventListener("click", closeOverlay);

    if (cartItemsContainer) {
      cartItemsContainer.addEventListener("click", (e) => {
        const itemEl = e.target.closest(".side-item");
        if (!itemEl) return;
        const id = itemEl.dataset.id;
        const color = itemEl.dataset.color || "";
        const matchItem = (i) => i.id === id && (i.color || "") === color;

        if (e.target.closest(".increase-qty")) {
          const item = cart.find(matchItem);
          if (item) item.qty++;
          updateUI();
        }
        if (e.target.closest(".decrease-qty")) {
          const item = cart.find(matchItem);
          if (item) {
            item.qty--;
            if (item.qty <= 0) cart = cart.filter((i) => !matchItem(i));
          }
          updateUI();
        }
        if (e.target.closest(".remove-cart-item")) {
          cart = cart.filter((i) => !matchItem(i));
          updateUI();
        }
      });
    }

    if (wishlistItemsContainer) {
      wishlistItemsContainer.addEventListener("click", (e) => {
        const itemEl = e.target.closest(".side-item");
        if (!itemEl) return;
        const id = itemEl.dataset.id;
        if (e.target.closest(".remove-wishlist-item")) {
          wishlist = wishlist.filter((i) => i.id !== id);
          updateUI();
        }
        if (e.target.closest(".move-to-cart-single")) {
          const product = wishlist.find((i) => i.id === id);
          if (product) {
            addItemToCart({ ...product });
            wishlist = wishlist.filter((i) => i.id !== id);
            updateUI();
          }
        }
      });
    }

    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", () => {
        cart = [];
        updateUI();
      });
    }

    if (moveAllToCartBtn) {
      moveAllToCartBtn.addEventListener("click", () => {
        wishlist.forEach((wItem) => {
          const existing = cart.find(
            (i) => i.id === wItem.id && (i.color || "") === "",
          );
          if (existing) existing.qty++;
          else cart.push({ ...wItem, color: "", qty: 1 });
        });
        wishlist = [];
        updateUI();
      });
    }

    // ==========================================
    // 7. Checkout Modal & Order Submission
    // ==========================================
    const checkoutBtn = document.querySelector(".side-panel__btn-checkout");
    const checkoutModal = document.getElementById("checkoutModal");
    const closeCheckoutModalBtn = document.getElementById("closeCheckoutModal");
    const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
    const checkoutModalTotal = document.getElementById("checkoutModalTotal");
    const checkoutForm = document.getElementById("checkoutForm");

    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
          alert("Your cart is empty!");
          return;
        }
        closeOverlay();

        const subtotal = cart.reduce(
          (sum, item) => sum + item.price * item.qty,
          0,
        );
        if (checkoutModalTotal) {
          checkoutModalTotal.textContent = `LE ${subtotal.toLocaleString()}`;
        }

        if (checkoutModal) {
          checkoutModal.hidden = false;
          document.body.classList.add("no-scroll");
        }
      });
    }

    const closeCheckoutModal = () => {
      if (checkoutModal) {
        checkoutModal.hidden = true;
        document.body.classList.remove("no-scroll");
      }
    };

    if (closeCheckoutModalBtn)
      closeCheckoutModalBtn.addEventListener("click", closeCheckoutModal);
    if (closeCheckoutBtn)
      closeCheckoutBtn.addEventListener("click", closeCheckoutModal);

    if (checkoutForm) {
      checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        closeCheckoutModal();
        cart = [];
        updateUI();
        showToast("Success!", "Your order has been placed successfully.");
        checkoutForm.reset();
      });
    }

    // ==========================================
    // 8. Catalog Filtering, Circles Strip, Sidebar & Breadcrumb (products.html)
    // ==========================================
    const catalogGrid = document.getElementById("catalogProductsGrid");
    if (catalogGrid) {
      const urlParams = new URLSearchParams(window.location.search);

      const CATEGORY_NAMES = {
        smartphones: "Smartphones",
        laptops: "Laptops",
        tablets: "Tablets",
        headphones: "Headphones",
        smartwatches: "Smartwatches",
        gaming: "Gaming",
        cameras: "Cameras",
        accessories: "Accessories",
      };

      // Image of each category circle (change the paths to whatever you like)
      const CATEGORY_IMAGES = {
        smartphones: "images/Samsung Galaxy S26.webp",
        laptops: "images/laptop.webp",
        tablets: "images/tablet.jpg",
        headphones: "images/headphone.webp",
        smartwatches: "images/Shop_Apple_Watch.webp",
        gaming: "images/play station.jpg",
        cameras: "images/cameras.jpg",
        accessories: "images/accessories.webp",
      };

      // Brand logos (key = brand name in lowercase). A brand without a logo
      // (or a missing file) shows its name inside the circle instead.
      const BRAND_LOGOS = {
        apple: "images/brands/apple.png",
        samsung: "images/brands/samsung.png",
        xiaomi: "images/brands/xiaomi.png",
        oppo: "images/brands/oppo.png",
        realme: "images/brands/realme.png",
        infinix: "images/brands/infinix.png",
      };

      let filterState = {
        category: (urlParams.get("category") || "all").toLowerCase(),
        brand: (urlParams.get("brand") || "all").toLowerCase(),
        maxPrice: 120000,
        search: (urlParams.get("search") || "").trim().toLowerCase(),
        sort: "featured",
      };
      if (
        filterState.category !== "all" &&
        !CATEGORY_NAMES[filterState.category]
      ) {
        filterState.category = "all";
      }

      const shopStripRow = $("#shopStripRow");
      const shopStripTitle = $("#shopStripTitle");
      const catalogCrumbs = $("#catalogCrumbs");
      const catalogSidebar = $("#catalogSidebar");
      const sidebarCategories = $("#categoryFilterList");
      const sidebarBrands = $("#brandFilterList");
      const sidebarSearch = $("#sidebarSearch");
      const sidebarSearchForm = $("#sidebarSearchForm");
      const filterToggle = $("#filterToggle");
      const priceInput = $("#priceRangeInput");
      const priceValueLabel = $("#priceRangeValue");
      const sortSelect = $("#sortSelect");
      const resetBtn = $("#resetFiltersBtn");
      const catalogTitle = $("#catalogTitle");
      const countLabel = $("#productsCountLabel");
      const navbarSearch = $("#navbarSearchInput");
      const drawerSearch = $("#drawerSearchInput");

      // keep the navbar input and the menu input showing the same text
      const setNavSearch = (value) => {
        if (navbarSearch) navbarSearch.value = value;
        if (drawerSearch) drawerSearch.value = value;
      };
      setNavSearch((urlParams.get("search") || "").trim());

      let lastStripMode = "";

      // ---------- helpers ----------
      const titleCase = (str) => str.replace(/\b\w/g, (c) => c.toUpperCase());
      const categoryLabel = (c) => CATEGORY_NAMES[c] || titleCase(c);
      const prodBrand = (p) => p.brand.toLowerCase();
      const brandLabel = (b) => {
        const found = ALL_PRODUCTS.find((p) => prodBrand(p) === b);
        return found ? found.brand : titleCase(b);
      };

      // Brands that really exist inside a category (or in all of them)
      const brandsOfCategory = (cat) => {
        const seen = [];
        ALL_PRODUCTS.forEach((p) => {
          if (cat !== "all" && p.category !== cat) return;
          const b = prodBrand(p);
          if (!seen.includes(b)) seen.push(b);
        });
        return seen;
      };

      const countBrand = (b, cat) =>
        ALL_PRODUCTS.filter(
          (p) => prodBrand(p) === b && (cat === "all" || p.category === cat),
        ).length;

      // If the new category doesn't have the chosen brand, go back to all brands
      const onCategoryChange = () => {
        if (
          filterState.category !== "all" &&
          filterState.brand !== "all" &&
          !brandsOfCategory(filterState.category).includes(filterState.brand)
        ) {
          filterState.brand = "all";
        }
      };

      const syncUrl = () => {
        const url = new URL(window.location.href);
        if (filterState.category === "all") url.searchParams.delete("category");
        else url.searchParams.set("category", filterState.category);
        if (filterState.brand === "all") url.searchParams.delete("brand");
        else url.searchParams.set("brand", filterState.brand);
        window.history.replaceState({}, "", url);
      };

      // ---------- circles strip (categories <-> brands) ----------
      const circleHTML = ({ kind, value, label, active, disc }) => `
        <button type="button" class="shop-circle${active ? " is-active" : ""}"
          data-kind="${kind}" data-value="${value}" aria-pressed="${active}">
          <span class="shop-circle__disc">${disc}</span>
          <span class="shop-circle__label">${label}</span>
        </button>`;

      const renderStrip = () => {
        if (!shopStripRow) return;
        const mode = filterState.category === "all" ? "categories" : "brands";
        let html = "";

        if (mode === "categories") {
          if (shopStripTitle) shopStripTitle.textContent = "Categories";
          html += circleHTML({
            kind: "cat",
            value: "all",
            label: "All Tech",
            active: true,
            disc: `<span class="shop-circle__all">All</span>`,
          });
          Object.keys(CATEGORY_NAMES).forEach((cat) => {
            const img = CATEGORY_IMAGES[cat];
            html += circleHTML({
              kind: "cat",
              value: cat,
              label: CATEGORY_NAMES[cat],
              active: false,
              disc: img
                ? `<img class="shop-circle__img" src="${img}" alt="${CATEGORY_NAMES[cat]}" />`
                : `<i class="fa-solid fa-microchip"></i>`,
            });
          });
        } else {
          if (shopStripTitle) {
            shopStripTitle.textContent = `Brands — ${categoryLabel(filterState.category)}`;
          }
          html += circleHTML({
            kind: "brand",
            value: "all",
            label: "All Brands",
            active: filterState.brand === "all",
            disc: `<span class="shop-circle__all">All<br />Brands</span>`,
          });
          brandsOfCategory(filterState.category).forEach((b) => {
            const name = brandLabel(b);
            const logo = BRAND_LOGOS[b];
            html += circleHTML({
              kind: "brand",
              value: b,
              label: name,
              active: filterState.brand === b,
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

      // ---------- breadcrumb: Home / Shop / Category / Brand ----------
      const renderCrumbs = () => {
        if (!catalogCrumbs) return;
        const trail = [{ label: "Shop", cat: "all", brand: "all" }];
        if (filterState.category !== "all") {
          trail.push({
            label: categoryLabel(filterState.category),
            cat: filterState.category,
            brand: "all",
          });
        }
        if (filterState.brand !== "all") {
          trail.push({
            label: brandLabel(filterState.brand),
            cat: filterState.category,
            brand: filterState.brand,
          });
        }
        catalogCrumbs.innerHTML = trail
          .map((step, i) => {
            const isLast = i === trail.length - 1;
            const item = isLast
              ? `<span class="catalog-crumbs__current" aria-current="page">${step.label}</span>`
              : `<button type="button" class="catalog-crumbs__link" data-cat="${step.cat}" data-brand="${step.brand}">${step.label}</button>`;
            return `<span class="catalog-crumbs__sep">/</span>${item}`;
          })
          .join("");
      };

      // ---------- sidebar: fixed Categories + Brands that change ----------
      const pillHTML = ({ kind, value, label, count, active }) => `
        <button type="button" class="filter-pill${active ? " active" : ""}"
          data-kind="${kind}" data-value="${value}">
          <span>${label}</span>
          <span class="filter-pill__count">${count}</span>
        </button>`;

      const renderSidebar = () => {
        if (sidebarCategories) {
          let html = pillHTML({
            kind: "cat",
            value: "all",
            label: "All Tech",
            count: ALL_PRODUCTS.length,
            active: filterState.category === "all",
          });
          Object.keys(CATEGORY_NAMES).forEach((cat) => {
            html += pillHTML({
              kind: "cat",
              value: cat,
              label: CATEGORY_NAMES[cat],
              count: ALL_PRODUCTS.filter((p) => p.category === cat).length,
              active: filterState.category === cat,
            });
          });
          sidebarCategories.innerHTML = html;
        }

        if (sidebarBrands) {
          const cat = filterState.category;
          let html = pillHTML({
            kind: "brand",
            value: "all",
            label: "All Brands",
            count:
              cat === "all"
                ? ALL_PRODUCTS.length
                : ALL_PRODUCTS.filter((p) => p.category === cat).length,
            active: filterState.brand === "all",
          });
          brandsOfCategory(cat).forEach((b) => {
            html += pillHTML({
              kind: "brand",
              value: b,
              label: brandLabel(b),
              count: countBrand(b, cat),
              active: filterState.brand === b,
            });
          });
          sidebarBrands.innerHTML = html;
        }

        if (sidebarSearch && document.activeElement !== sidebarSearch) {
          sidebarSearch.value = filterState.search;
        }
      };

      // ---------- main render ----------
      const renderCatalog = () => {
        if (catalogTitle) {
          const cat = filterState.category;
          const brand = filterState.brand;
          catalogTitle.textContent =
            cat === "all" && brand === "all"
              ? "All Products"
              : cat === "all"
                ? brandLabel(brand)
                : brand === "all"
                  ? categoryLabel(cat)
                  : `${brandLabel(brand)} ${categoryLabel(cat)}`;
        }

        let filtered = ALL_PRODUCTS.filter((p) => {
          const matchCat =
            filterState.category === "all" ||
            p.category === filterState.category;
          const matchBrand =
            filterState.brand === "all" || prodBrand(p) === filterState.brand;
          const matchPrice = p.price <= filterState.maxPrice;
          const matchSearch =
            p.name.toLowerCase().includes(filterState.search) ||
            p.brand.toLowerCase().includes(filterState.search);
          return matchCat && matchBrand && matchPrice && matchSearch;
        });

        if (filterState.sort === "price-asc") {
          filtered.sort((a, b) => a.price - b.price);
        } else if (filterState.sort === "price-desc") {
          filtered.sort((a, b) => b.price - a.price);
        }

        if (countLabel) {
          countLabel.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;
        }

        renderStrip();
        renderCrumbs();
        renderSidebar();

        if (filtered.length === 0) {
          catalogGrid.innerHTML = `
            <div class="catalog-empty">
              <i class="fa-solid fa-box-open"></i>
              <p>No products match your selected filters.</p>
            </div>`;
        } else {
          catalogGrid.innerHTML = filtered.map(buildProductCardHTML).join("");
          initAutoCardSliders(catalogGrid);
        }
        updateUI();
      };

      // One place that applies a category / brand choice (circles + sidebar)
      const applyFilter = (kind, value) => {
        if (kind === "cat") {
          filterState.category = value;
          onCategoryChange();
        } else {
          filterState.brand = value;
        }
        filterState.search = "";
        setNavSearch("");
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
          const btn = e.target.closest(".filter-pill");
          if (!btn) return;
          applyFilter(btn.dataset.kind, btn.dataset.value);
        });
      });

      catalogCrumbs?.addEventListener("click", (e) => {
        const link = e.target.closest(".catalog-crumbs__link");
        if (!link) return;
        filterState.category = link.dataset.cat;
        filterState.brand = link.dataset.brand;
        filterState.search = "";
        setNavSearch("");
        syncUrl();
        renderCatalog();
      });

      if (priceInput) {
        priceInput.addEventListener("input", (e) => {
          filterState.maxPrice = Number(e.target.value);
          if (priceValueLabel)
            priceValueLabel.textContent = `LE ${filterState.maxPrice.toLocaleString()}`;
          renderCatalog();
        });
      }

      if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
          filterState.sort = e.target.value;
          renderCatalog();
        });
      }

      [navbarSearch, drawerSearch].forEach((input) => {
        input?.addEventListener("input", (e) => {
          filterState.search = e.target.value.trim().toLowerCase();
          setNavSearch(e.target.value);
          renderCatalog();
        });
      });

      sidebarSearch?.addEventListener("input", (e) => {
        filterState.search = e.target.value.trim().toLowerCase();
        setNavSearch(e.target.value);
        renderCatalog();
      });

      sidebarSearchForm?.addEventListener("submit", (e) => e.preventDefault());

      filterToggle?.addEventListener("click", () => {
        const open = catalogSidebar.classList.toggle("is-open");
        filterToggle.setAttribute("aria-expanded", String(open));
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          filterState = {
            category: "all",
            brand: "all",
            maxPrice: 120000,
            search: "",
            sort: "featured",
          };
          if (priceInput) priceInput.value = 120000;
          if (priceValueLabel) priceValueLabel.textContent = "LE 120,000";
          if (sortSelect) sortSelect.value = "featured";
          setNavSearch("");
          if (sidebarSearch) sidebarSearch.value = "";
          window.history.replaceState({}, "", "products.html");
          renderCatalog();
        });
      }

      renderCatalog();
    } else {
      updateUI();
    }

    // ==========================================
    // 12. Product Details Page & Related Products (product.html)
    // ==========================================
    const productDetailsContainer = $("#productDetailsContainer");
    const relatedProductsGrid = $("#relatedProductsGrid");

    if (productDetailsContainer) {
      const params = new URLSearchParams(window.location.search);
      const requestedId = params.get("id");
      const product =
        ALL_PRODUCTS.find((p) => p.id === requestedId) || ALL_PRODUCTS[0];

      document.title = `${product.name} - TechNova`;

      const catLink = $("#pdCategoryLink");
      const bcName = $("#pdBreadcrumbName");
      if (catLink) {
        catLink.textContent = product.category;
        catLink.href = `products.html?category=${encodeURIComponent(product.category)}`;
      }
      if (bcName) bcName.textContent = product.name;

      const imgs = getProductImages(product);
      const colors = getProductColors(product);
      let selectedColor = colors[0];
      let activeImage = selectedColor?.img || imgs[0];

      const specsEntries = Object.entries(
        product.specs || {
          Category: product.category,
          Brand: product.brand,
          Warranty: "1 Year Official Warranty",
          Delivery: "Fast Express Delivery",
        },
      );

      productDetailsContainer.innerHTML = `
        <div class="product-gallery">
          <div class="product-gallery__main">
            <img id="pdMainImage" src="${activeImage}" alt="${product.name}" />
          </div>
          <div class="product-gallery__thumbs" id="pdThumbs">
            ${imgs
              .map(
                (src, idx) => `
              <button
                type="button"
                class="product-thumb ${src === activeImage || (idx === 0 && !selectedColor?.img) ? "is-active" : ""}"
                data-src="${src}"
                aria-label="Preview image ${idx + 1}"
              >
                <img src="${src}" alt="${product.name} thumbnail ${idx + 1}" />
              </button>`,
              )
              .join("")}
          </div>
        </div>

        <div class="product-info">
          <div class="product-info__badges">
            <span class="popular-card__badge">${product.category}</span>
            <span class="popular-card__brand">${product.brand}</span>
          </div>

          <h1 class="product-info__title">${product.name}</h1>

          <div class="product-info__price-row">
            <strong class="product-info__price">LE ${product.price.toLocaleString()}</strong>
            <span class="product-info__stock"><i class="fa-solid fa-check-circle"></i> In Stock</span>
          </div>

          <p class="product-info__desc">${product.description || ""}</p>

          <div class="color-picker">
            <div class="color-picker__label">
              <span>Select Color:</span>
              <span class="color-picker__selected-name" id="pdSelectedColorName">${selectedColor.name}</span>
            </div>
            <div class="color-swatches" id="pdColorSwatches">
              ${colors
                .map(
                  (c, idx) => `
                <button
                  type="button"
                  class="color-swatch ${idx === 0 ? "is-active" : ""}"
                  data-color-name="${c.name}"
                  data-color-img="${c.img || ""}"
                >
                  <span class="color-swatch__dot" style="background:${c.hex}"></span>
                  <span>${c.name}</span>
                </button>`,
                )
                .join("")}
            </div>
          </div>

          <div class="product-specs">
            ${specsEntries
              .map(
                ([k, v]) => `
              <div class="product-spec-item">
                <span>${k}</span>
                <strong>${v}</strong>
              </div>`,
              )
              .join("")}
          </div>

          <div class="product-info__actions">
            <button type="button" class="product-add-btn" id="pdAddToCartBtn">
              <i class="fa-solid fa-bag-shopping"></i>
              Add to Cart
            </button>
            <button type="button" class="product-wish-btn" id="pdWishBtn" aria-label="Add to Wishlist">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>
        </div>
      `;

      const mainImgEl = $("#pdMainImage");
      const thumbBtns = $$("#pdThumbs .product-thumb");
      const swatchBtns = $$("#pdColorSwatches .color-swatch");
      const colorNameLabel = $("#pdSelectedColorName");

      const setActiveThumb = (src) => {
        activeImage = src;
        if (mainImgEl) mainImgEl.src = src;
        thumbBtns.forEach((b) =>
          b.classList.toggle("is-active", b.dataset.src === src),
        );
      };

      thumbBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          setActiveThumb(btn.dataset.src);
        });
      });

      swatchBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          swatchBtns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");

          const cName = btn.dataset.colorName;
          const cImg = btn.dataset.colorImg;
          selectedColor = { name: cName, img: cImg };
          if (colorNameLabel) colorNameLabel.textContent = cName;

          if (cImg) {
            setActiveThumb(cImg);
          }
        });
      });

      const pdAddBtn = $("#pdAddToCartBtn");
      if (pdAddBtn) {
        pdAddBtn.addEventListener("click", () => {
          addItemToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            img: activeImage,
            color: selectedColor?.name || "",
          });
        });
      }

      const pdWishBtn = $("#pdWishBtn");
      if (pdWishBtn) {
        const syncWishIcon = () => {
          const exists = wishlist.some((w) => w.id === product.id);
          const icon = pdWishBtn.querySelector("i");
          if (icon) {
            icon.className = exists
              ? "fa-solid fa-heart"
              : "fa-regular fa-heart";
            icon.style.color = exists ? "var(--primary)" : "";
          }
        };
        syncWishIcon();

        pdWishBtn.addEventListener("click", () => {
          const idx = wishlist.findIndex((w) => w.id === product.id);
          if (idx > -1) {
            wishlist.splice(idx, 1);
            showToast(
              "Removed from Wishlist",
              `${product.name} was removed from your wishlist.`,
            );
          } else {
            wishlist.push({
              id: product.id,
              name: product.name,
              price: product.price,
              img: activeImage,
            });
            showToast(
              "Added to Wishlist",
              `${product.name} has been added to your wishlist.`,
            );
          }
          updateUI();
          syncWishIcon();
        });
      }

      // تعبئة Related Products
      if (relatedProductsGrid) {
        const sameCategory = ALL_PRODUCTS.filter(
          (p) => p.id !== product.id && p.category === product.category,
        );
        const sameBrandOtherCat = ALL_PRODUCTS.filter(
          (p) =>
            p.id !== product.id &&
            p.category !== product.category &&
            p.brand === product.brand,
        );
        const others = ALL_PRODUCTS.filter(
          (p) =>
            p.id !== product.id &&
            p.category !== product.category &&
            p.brand !== product.brand,
        );

        const related = [
          ...sameCategory,
          ...sameBrandOtherCat,
          ...others,
        ].slice(0, 4);

        relatedProductsGrid.innerHTML = related
          .map(buildProductCardHTML)
          .join("");
        initAutoCardSliders(relatedProductsGrid);
        updateUI();
      }
    }
  });

  // ==========================================
  // 9. Preloader & Sale Popup Modal
  // ==========================================
  const preloader = $("#preloader");
  const salePopup = $("#salePopup");

  const openSalePopup = () => {
    if (!salePopup) return;
    salePopup.hidden = false;
    requestAnimationFrame(() => {
      salePopup.classList.add("is-open");
      document.body.classList.add("no-scroll");
    });
  };

  const closeSalePopup = () => {
    if (!salePopup) return;
    salePopup.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => {
      salePopup.hidden = true;
    }, 300);
  };

  $$("[data-close-sale]").forEach((el) => {
    el.addEventListener("click", closeSalePopup);
  });

  const goToDealsBtn = $("#goToDealsBtn");
  if (goToDealsBtn) {
    goToDealsBtn.addEventListener("click", closeSalePopup);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && salePopup && !salePopup.hidden) {
      closeSalePopup();
    }
  });

  const finishInitialLoad = () => {
    document.body.classList.add("is-loaded");

    if (preloader) {
      preloader.classList.add("is-hidden");
      setTimeout(() => {
        preloader.hidden = true;
      }, 450);
    }

    setTimeout(() => {
      openSalePopup();
    }, 650);
  };

  if (document.readyState === "complete") {
    finishInitialLoad();
  } else {
    window.addEventListener("load", finishInitialLoad, { once: true });
    setTimeout(finishInitialLoad, 2500);
  }

  // ==========================================
  // 10. Mobile Drawer Toggle
  // ==========================================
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

  const openMenuBtn = $("#openMenu");
  if (openMenuBtn) openMenuBtn.addEventListener("click", openMenu);
  $$("[data-close-menu]").forEach((el) =>
    el.addEventListener("click", closeMenu),
  );

  // ==========================================
  // 11. Login Popup & Menu Search
  // ==========================================
  const loginModal = $("#loginModal");
  const loginForm = $("#loginForm");
  const loginEmail = $("#loginEmail");
  const loginPassword = $("#loginPassword");
  const signupForm = $("#signupForm");
  const signupError = $("#signupError");

  const AUTH_TEXT = {
    login: {
      title: "Welcome back",
      desc: "Log in to track your orders and check out faster.",
    },
    signup: {
      title: "Create your account",
      desc: "Join TechNova to save your wishlist and order faster.",
    },
  };

  const setAuthMode = (mode) => {
    const isLogin = mode === "login";
    if (loginForm) loginForm.hidden = !isLogin;
    if (signupForm) signupForm.hidden = isLogin;
    $$("[data-auth-tab]").forEach((tab) => {
      const active = tab.dataset.authTab === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    $("#loginTitle").textContent = AUTH_TEXT[mode].title;
    $("#loginDesc").textContent = AUTH_TEXT[mode].desc;
    if (signupError) signupError.hidden = true;
    setTimeout(() => (isLogin ? loginEmail : $("#signupName"))?.focus(), 50);
  };

  const resetPasswordToggles = () => {
    $$("[data-toggle-password]").forEach((btn) => {
      const input = btn.parentElement.querySelector("input");
      input.type = "password";
      btn.setAttribute("aria-label", "Show password");
      btn.firstElementChild.className = "fa-regular fa-eye";
    });
  };

  const openLogin = (mode = "login") => {
    if (!loginModal) return;
    closeMenu(); // if it was opened from inside the mobile menu
    loginModal.hidden = false;
    document.body.classList.add("no-scroll");
    setAuthMode(mode);
  };

  const closeLogin = () => {
    if (!loginModal || loginModal.hidden) return;
    loginModal.hidden = true;
    document.body.classList.remove("no-scroll");
    resetPasswordToggles();
  };

  $$("[data-open-login]").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openLogin("login");
    }),
  );
  $$("[data-close-login]").forEach((el) =>
    el.addEventListener("click", closeLogin),
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLogin();
  });

  $$("[data-auth-tab]").forEach((tab) =>
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authTab)),
  );

  $$("[data-toggle-password]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const input = btn.parentElement.querySelector("input");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      btn.firstElementChild.className = show
        ? "fa-regular fa-eye-slash"
        : "fa-regular fa-eye";
    }),
  );

  const showAuthToast = (title, message) => {
    const toast = $("#toastNotification");
    if (!toast) return;
    $("#toastTitle").textContent = title;
    $("#toastMessage").textContent = message;
    toast.hidden = false;
    setTimeout(() => (toast.hidden = true), 3000);
  };

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    // TODO: send { email, password } to your login API here
    closeLogin();
    loginForm.reset();
    showAuthToast("Welcome back!", "You are now logged in.");
  });

  signupForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if ($("#signupPassword").value !== $("#signupConfirm").value) {
      signupError.hidden = false;
      $("#signupConfirm").focus();
      return;
    }
    // TODO: send { name, email, password } to your register API here
    closeLogin();
    signupForm.reset();
    showAuthToast("Account created!", "Welcome to TechNova.");
  });

  $("#signupConfirm")?.addEventListener("input", () => {
    signupError.hidden = true;
  });

  // Search from the menu / navbar: on the catalog page it filters live,
  // on any other page Enter sends the visitor to products.html
  const goToSearch = (value) => {
    const q = value.trim();
    window.location.href = q
      ? `products.html?search=${encodeURIComponent(q)}`
      : "products.html";
  };
  const onCatalogPage = !!document.getElementById("catalogProductsGrid");

  $("#drawerSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (onCatalogPage) closeMenu();
    else goToSearch($("#drawerSearchInput").value);
  });

  $("#navbarSearchInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !onCatalogPage) goToSearch(e.target.value);
  });

  //=================
  // Brand Marquee
  //=================
  ["#marquee", "#brandsMarquee"].forEach((selector) => {
    const el = document.querySelector(selector);
    if (!el || !el.firstElementChild) return;
    const clone = el.firstElementChild.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    el.appendChild(clone);
  });

  // ==========================================
  // 11. Black Friday Deals Auto-Slider
  // ==========================================
  const dealSlider = $("#dealSlider");
  const dealViewport = $("#dealViewport");
  const dealTrack = $("#dealTrack");
  const dealSlides = dealSlider ? $$(".deal-slide", dealSlider) : [];
  const dealDots = dealSlider ? $$("[data-deal-dot]", dealSlider) : [];

  if (dealSlider && dealViewport && dealTrack && dealSlides.length > 0) {
    let dealIndex = 0;
    let dealTimer = null;
    const AUTO_DELAY = 4500;

    const goToDeal = (i) => {
      dealIndex = (i + dealSlides.length) % dealSlides.length;
      dealTrack.style.transform = `translateX(-${dealIndex * 100}%)`;

      dealSlides.forEach((slide, n) => {
        const isCurrent = n === dealIndex;
        slide.classList.toggle("is-active", isCurrent);
        slide.toggleAttribute("inert", !isCurrent);
      });

      dealDots.forEach((dot, n) => {
        dot.classList.remove("active");
        void dot.offsetWidth;
        if (n === dealIndex) {
          dot.classList.add("active");
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    };

    const startAutoDeal = () => {
      stopAutoDeal();
      dealTimer = setInterval(() => {
        goToDeal(dealIndex + 1);
      }, AUTO_DELAY);
    };

    const stopAutoDeal = () => {
      if (dealTimer) {
        clearInterval(dealTimer);
        dealTimer = null;
      }
    };

    dealDots.forEach((dot) =>
      dot.addEventListener("click", () => {
        goToDeal(Number(dot.dataset.dealDot));
        startAutoDeal();
      }),
    );

    dealSlider.addEventListener("mouseenter", stopAutoDeal);
    dealSlider.addEventListener("mouseleave", startAutoDeal);

    let dealStartX = null;
    dealViewport.addEventListener("pointerdown", (e) => {
      dealStartX = e.clientX;
      stopAutoDeal();
    });
    dealViewport.addEventListener("pointerup", (e) => {
      if (dealStartX === null) return;
      const dx = e.clientX - dealStartX;
      dealStartX = null;
      if (Math.abs(dx) > 50) goToDeal(dealIndex + (dx < 0 ? 1 : -1));
      startAutoDeal();
    });
    dealViewport.addEventListener("pointercancel", () => {
      dealStartX = null;
      startAutoDeal();
    });

    dealSlider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        goToDeal(dealIndex + 1);
        startAutoDeal();
      }
      if (e.key === "ArrowLeft") {
        goToDeal(dealIndex - 1);
        startAutoDeal();
      }
    });

    goToDeal(0);
    startAutoDeal();
  }
})();

/* ==============================
  Catalog layout switcher
  بيغير عدد المنتجات فى الصف، والخيارات اللى مش ينفع تتعرض على الشاشة بتختفى
================================ */
(() => {
  const grid = document.getElementById("catalogProductsGrid");
  const box = document.getElementById("layoutSwitch");
  if (!grid || !box) return;

  const OPTIONS = [6, 5, 4, 3, 2, 1];
  const KEY = "technova_catalog_cols";
  const MIN_CARD = 230; // أقل عرض مريح للكارت + المسافة (px)

  let wanted = 3;
  try {
    wanted = Number(localStorage.getItem(KEY)) || 3;
  } catch (e) {}

  // أكبر عدد أعمدة ينفع يتعرض على عرض شبكة المنتجات الحالى
  const maxCols = () => {
    const w = window.innerWidth;
    if (w < 600) return 2;
    const inner = grid.clientWidth || w - 32;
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
