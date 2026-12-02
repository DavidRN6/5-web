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
  11. Login Popup, Menu Search & Black Friday Deals Auto-Slider
  12. Product Details Page & Related Products (product.html)
  13. Recent Purchase Popup (Social Proof)
  14. Catalog Layout Switcher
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
      offerEnds: "2026-12-05T23:59:59",
      stock: 4,
      viewers: 12,
      // video: "images/videos/iphone-16.mp4",
      // videoOrientation: "portrait", // or "landscape" (auto-detected if omitted)
      bundle: {
        qty: 2,
        price: 134990,
        giftIds: ["p12", "p25", "p23"],
        badge: "Buy 2 + Gift",
      },
      badge: "Sale",
      oldPrice: 74990,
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
      badge: "Offer",
      oldPrice: 69990,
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
      oldPrice: 54990,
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
      offerEnds: "2026-12-04T23:59:59",
      stock: 7,
      bundle: {
        qty: 2,
        price: 36990,
        giftIds: ["p12", "p25"],
        badge: "Buy 2 + Gift",
      },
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

  const decorateCards = (root = document) => {
    $$(".popular-card", root).forEach((card) => {
      if (card.dataset.decorated) return;
      const product = ALL_PRODUCTS.find((p) => p.id === card.dataset.id);
      const media = card.querySelector(".popular-card__media");
      if (!product || !media) return;
      card.dataset.decorated = "1";

      const hasOld = product.oldPrice > product.price;
      let badgeText = product.badge || "";
      if (!badgeText && hasOld) {
        badgeText = `-${Math.round((1 - product.price / product.oldPrice) * 100)}%`;
      }
      if (badgeText) {
        const kind = String(badgeText)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-");
        media.insertAdjacentHTML(
          "beforeend",
          `<div class="pc-badges"><span class="pc-badge pc-badge--${kind}">${badgeText}</span></div>`,
        );
      }

      if (product.bundle) {
        const wrap = media.querySelector(".pc-badges");
        const tag = `<span class="pc-badge pc-badge--bundle">${product.bundle.badge || "Bundle"}</span>`;
        if (wrap) wrap.insertAdjacentHTML("beforeend", tag);
        else
          media.insertAdjacentHTML(
            "beforeend",
            `<div class="pc-badges">${tag}</div>`,
          );
      }

      media.insertAdjacentHTML(
        "beforeend",
        `<button type="button" class="pc-eye" data-quick-view aria-label="Quick view ${product.name}"><i class="fa-regular fa-eye"></i></button>`,
      );

      if (hasOld) {
        card
          .querySelector(".popular-card__price strong")
          ?.insertAdjacentHTML(
            "afterend",
            ` <s class="pc-old">LE ${product.oldPrice.toLocaleString()}</s>`,
          );
      }
    });
  };

  const initAutoCardSliders = (root = document) => {
    decorateCards(root);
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

    const addItemToCart = ({ id, name, price, img, color = "", qty = 1 }) => {
      const existing = cart.find(
        (item) => item.id === id && (item.color || "") === color,
      );
      if (existing) existing.qty += qty;
      else cart.push({ id, name, price, img, color, qty });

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

    // ==========================================
    // Quick view popup (eye button on product cards)
    // ==========================================
    let qvEl = null;
    let qv = null;

    const qvRender = () => {
      const { product, colors, color, active, qty } = qv;
      $("#qvImg").src = active;
      $("#qvImg").alt = product.name;
      $$("#qvThumbs .qv__thumb").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.src === active),
      );
      $$("#qvColors .qv__swatch").forEach((b, i) =>
        b.classList.toggle("is-active", colors[i] === color),
      );
      $("#qvColorName").textContent = color?.name || "";
      $("#qvQty").textContent = String(qty);
      $("#qvTotal").textContent =
        `LE ${(product.price * qty).toLocaleString()}`;
    };

    const buildQuickView = () => {
      qvEl = document.createElement("div");
      qvEl.className = "qv";
      qvEl.setAttribute("role", "dialog");
      qvEl.setAttribute("aria-modal", "true");
      qvEl.setAttribute("aria-hidden", "true");
      qvEl.innerHTML = `
        <div class="qv__backdrop" data-qv-close></div>
        <div class="qv__card">
          <button type="button" class="qv__close" data-qv-close aria-label="Close quick view">
            <i class="fa-solid fa-xmark"></i>
          </button>
          <div class="qv__media">
            <div class="qv__stage"><img id="qvImg" src="" alt="" /></div>
            <div class="qv__thumbs" id="qvThumbs"></div>
          </div>
          <div class="qv__info">
            <div class="pc-badges pc-badges--inline" id="qvBadges"></div>
            <span class="qv__brand" id="qvBrand"></span>
            <h3 class="qv__name" id="qvName"></h3>
            <p class="qv__price" id="qvPrice"></p>
            <p class="qv__desc" id="qvDesc"></p>
            <div class="qv__group" id="qvColorsWrap">
              <span class="qv__label">Color: <b id="qvColorName"></b></span>
              <div class="qv__colors" id="qvColors"></div>
            </div>
            <div class="qv__group">
              <span class="qv__label">Quantity</span>
              <div class="qv__qty">
                <button type="button" id="qvMinus" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
                <span id="qvQty">1</span>
                <button type="button" id="qvPlus" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
              </div>
            </div>
            <button type="button" class="qv__add" id="qvAdd">
              <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
              Add To Cart — <span id="qvTotal"></span>
            </button>
            <a class="qv__more" id="qvMore" href="#">View full details <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>`;
      document.body.appendChild(qvEl);

      qvEl.addEventListener("click", (e) => {
        if (e.target.closest("[data-qv-close]")) return closeQuickView();

        const thumb = e.target.closest(".qv__thumb");
        if (thumb) {
          qv.active = thumb.dataset.src;
          return qvRender();
        }
        const sw = e.target.closest(".qv__swatch");
        if (sw) {
          qv.color = qv.colors[Number(sw.dataset.i)];
          if (qv.color?.img) qv.active = qv.color.img;
          return qvRender();
        }
        if (e.target.closest("#qvMinus")) {
          if (qv.qty > 1) qv.qty--;
          return qvRender();
        }
        if (e.target.closest("#qvPlus")) {
          if (qv.qty < 10) qv.qty++;
          return qvRender();
        }
        if (e.target.closest("#qvAdd")) {
          const { product, color, active, qty } = qv;
          closeQuickView();
          addItemToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            img: active,
            color: color?.name || "",
            qty,
          });
        }
      });
    };

    const openQuickView = (product) => {
      if (!qvEl) buildQuickView();
      const imgs = getProductImages(product);
      const colors = getProductColors(product);
      qv = {
        product,
        imgs,
        colors,
        color: colors[0],
        active: colors[0]?.img || imgs[0],
        qty: 1,
      };

      const hasOld = product.oldPrice > product.price;
      const badgeText =
        product.badge ||
        (hasOld
          ? `-${Math.round((1 - product.price / product.oldPrice) * 100)}%`
          : "");
      $("#qvBadges").innerHTML = badgeText
        ? `<span class="pc-badge pc-badge--${String(badgeText)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")}">${badgeText}</span>`
        : "";
      $("#qvBrand").textContent = `${product.brand} · ${product.category}`;
      $("#qvName").textContent = product.name;
      $("#qvPrice").innerHTML =
        `LE ${product.price.toLocaleString()}` +
        (hasOld ? ` <s>LE ${product.oldPrice.toLocaleString()}</s>` : "");
      $("#qvDesc").textContent = product.description || "";
      $("#qvMore").href = `product.html?id=${encodeURIComponent(product.id)}`;

      $("#qvThumbs").innerHTML =
        imgs.length > 1
          ? imgs
              .map(
                (src) =>
                  `<button type="button" class="qv__thumb" data-src="${src}" aria-label="Show image"><img src="${src}" alt="" /></button>`,
              )
              .join("")
          : "";
      $("#qvColors").innerHTML = colors
        .map(
          (c, i) =>
            `<button type="button" class="qv__swatch" data-i="${i}" title="${c.name}" aria-label="${c.name}" style="--sw:${c.hex || "#999"}"></button>`,
        )
        .join("");

      qvRender();
      qvEl.classList.add("is-open");
      qvEl.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      qvEl.querySelector(".qv__close")?.focus();
    };

    const closeQuickView = () => {
      if (!qvEl) return;
      qvEl.classList.remove("is-open");
      qvEl.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
    };

    document.addEventListener("click", (e) => {
      const eye = e.target.closest("[data-quick-view]");
      if (!eye) return;
      e.preventDefault();
      e.stopPropagation();
      const card = eye.closest(".popular-card");
      const product = ALL_PRODUCTS.find((p) => p.id === card?.dataset.id);
      if (product) openQuickView(product);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && qvEl?.classList.contains("is-open"))
        closeQuickView();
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

      const setNavSearch = (value) => {
        if (navbarSearch) navbarSearch.value = value;
        if (drawerSearch) drawerSearch.value = value;
      };
      setNavSearch((urlParams.get("search") || "").trim());

      let lastStripMode = "";

      const titleCase = (str) => str.replace(/\b\w/g, (c) => c.toUpperCase());
      const categoryLabel = (c) => CATEGORY_NAMES[c] || titleCase(c);
      const prodBrand = (p) => p.brand.toLowerCase();
      const brandLabel = (b) => {
        const found = ALL_PRODUCTS.find((p) => prodBrand(p) === b);
        return found ? found.brand : titleCase(b);
      };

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

      const escHtml = (v) =>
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
      const pdHasOld = product.oldPrice > product.price;
      const pdBadgeText =
        product.badge ||
        (pdHasOld
          ? `-${Math.round((1 - product.price / product.oldPrice) * 100)}%`
          : "");
      const pdBadgesHTML = [
        pdBadgeText
          ? `<span class="pc-badge pc-badge--${String(pdBadgeText)
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}">${escHtml(pdBadgeText)}</span>`
          : "",
        product.bundle
          ? `<span class="pc-badge pc-badge--bundle">${escHtml(product.bundle.badge || "Bundle")}</span>`
          : "",
      ].join("");

      const offerEndTs = product.offerEnds
        ? new Date(product.offerEnds).getTime()
        : NaN;
      const hasStock = Number.isFinite(product.stock) && product.stock > 0;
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
          <div class="pp-stock${product.stock <= 3 ? " is-critical" : ""}">
            <span class="pp-stock__text"><i class="fa-solid fa-fire-flame-curved" aria-hidden="true"></i> ${product.stock <= 10 ? `Only <b>${product.stock}</b> left in stock` : "In stock"}</span>
            <div class="pp-stock__bar"><span style="width:${Math.min(100, product.stock * 10)}%"></span></div>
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
      const bQty = bundle ? bundle.qty || 2 : 0;
      const gifts = bundle
        ? (bundle.giftIds || [])
            .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
            .filter(Boolean)
        : [];
      const bundleHTML = bundle
        ? `
        <div class="bp" id="ppBundle">
          <div class="bp-head">
            <span class="bp-tag">Bundle offer</span>
            <strong class="bp-title">Buy ${bQty} for LE ${bundle.price.toLocaleString()}${gifts.length ? " + free gift" : ""}</strong>
            <span class="bp-save"><s>LE ${(product.price * bQty).toLocaleString()}</s> Save LE ${(product.price * bQty - bundle.price).toLocaleString()}</span>
          </div>
          <div class="bp-progress" aria-hidden="true"><span id="bpBar"></span></div>
          <div class="bp-slots" id="bpSlots"></div>
          <div class="bp-panel-wrap" id="bpPanel" aria-live="polite"></div>
          <div class="bp-foot" id="bpFoot"></div>
        </div>`
        : "";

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
            ${pdBadgesHTML}
          </div>

          <h1 class="product-info__title">${product.name}</h1>

          <div class="product-info__price-row">
            <strong class="product-info__price">LE ${product.price.toLocaleString()}</strong>
            ${pdHasOld ? `<s class="pd-old">LE ${product.oldPrice.toLocaleString()}</s>` : ""}
            <span class="product-info__stock"><i class="fa-solid fa-check-circle"></i> In Stock</span>
          </div>

          ${urgencyHTML}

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

          ${bundleHTML}
        </div>
      `;

      const longDesc =
        product.longDescription ||
        product.description ||
        `${product.name} by ${product.brand}. Official warranty and fast express delivery included.`;

      productDetailsContainer.insertAdjacentHTML(
        "afterend",
        `
        <section class="pd-section pd-media${product.videoOrientation === "portrait" ? " is-portrait" : ""}" id="pdMedia">
          <div class="pd-media__grid">
            <div class="pd-media__video">
              <div class="pd-video" id="pdVideoFrame">
                <video controls preload="metadata" playsinline poster="${imgs[0]}" id="pdVideo">
                  <source src="${escHtml(product.video || `images/videos/${product.id}.mp4`)}" type="video/mp4" />
                </video>
              </div>
            </div>
            <div class="pd-media__text">
              <h2 class="pd-h2">Description</h2>
              <p>${escHtml(longDesc)}</p>
            </div>
          </div>
        </section>

        <section class="pd-section pd-reviews" id="reviews">
          <h2 class="pd-h2">Customer reviews</h2>
          <div class="pd-reviews__grid">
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
                <input id="rvName" type="text" maxlength="40" placeholder="Ahmed Mohamed" required />
              </label>
              <label class="rv-field">Your review
                <textarea id="rvText" rows="4" maxlength="600" placeholder="How is the performance and quality?" required></textarea>
              </label>
              <p class="rv-error" id="rvError" role="alert" hidden></p>
              <button type="submit" class="rv-submit">Submit review</button>
            </form>
          </div>
          <div class="rv-list" id="rvList"></div>
        </section>`,
      );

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

      if (pdAddBtn) {
        const attn = () => {
          if (document.hidden || pdAddBtn.matches(":hover")) return;
          pdAddBtn.classList.remove("is-attn");
          void pdAddBtn.offsetWidth;
          pdAddBtn.classList.add("is-attn");
        };
        pdAddBtn.addEventListener("animationend", (e) => {
          if (e.animationName === "pp-attention")
            pdAddBtn.classList.remove("is-attn");
        });
        setTimeout(attn, 2200);
        setInterval(attn, 4500);
      }

      if (bundle) {
        const hasGift = gifts.length > 0;
        const stepCount = bQty + (hasGift ? 1 : 0);
        const pieces = Array.from({ length: bQty }, () => ({ ci: 0 }));
        let gift = gifts[0] || null;
        let giftCi = 0;
        let step = 0;

        const root = $("#ppBundle");
        const slotsEl = $("#bpSlots");
        const panelEl = $("#bpPanel");
        const footEl = $("#bpFoot");
        const barEl = $("#bpBar");

        const colorImg = (p, ci) => {
          const cl = getProductColors(p);
          return cl[ci]?.img || getProductImages(p)[0];
        };
        const colorTiles = (p, sel) =>
          getProductColors(p)
            .map(
              (c, i) => `
            <button type="button" class="bp-color${i === sel ? " is-selected" : ""}" data-ci="${i}">
              <span class="bp-color__dot" style="background:${c.hex || "#999"}"></span>
              <span>${escHtml(c.name)}</span>
              <i class="fa-solid fa-check bp-check" aria-hidden="true"></i>
            </button>`,
            )
            .join("");

        const renderSlots = () => {
          const items = pieces.map((pc, i) => ({
            label: `Item ${i + 1}`,
            img: colorImg(product, pc.ci),
            meta: getProductColors(product)[pc.ci]?.name || "",
          }));
          if (hasGift && gift) {
            items.push({
              label: "Free gift",
              img: colorImg(gift, giftCi),
              meta: gift.name,
              gift: true,
            });
          }
          slotsEl.innerHTML = items
            .map(
              (it, i) => `
            <button type="button" class="bp-slot${i === step ? " is-active" : ""}${it.gift ? " is-gift" : ""}" data-step="${i}">
              <span class="bp-slot__img"><img src="${it.img}" alt="" /></span>
              <span class="bp-slot__label">${it.label}</span>
              <span class="bp-slot__meta">${escHtml(it.meta)}</span>
            </button>`,
            )
            .join("");
          barEl.style.width = `${((step + 1) / stepCount) * 100}%`;
        };

        const renderPanel = (animate) => {
          const cls = `bp-panel${animate ? " is-entering" : ""}`;
          if (step < bQty) {
            panelEl.innerHTML = `
              <div class="${cls}">
                <div class="bp-panel__top">
                  <h4>Choose color — item ${step + 1}</h4>
                  ${step > 0 ? `<button type="button" class="bp-copy" data-copy>Same as item ${step}</button>` : ""}
                </div>
                <div class="bp-colors" id="bpColors">${colorTiles(product, pieces[step].ci)}</div>
              </div>`;
          } else {
            panelEl.innerHTML = `
              <div class="${cls}">
                <div class="bp-panel__top"><h4>Pick your free gift</h4></div>
                <div class="bp-gifts" id="bpGifts">
                  ${gifts
                    .map(
                      (g) => `
                    <button type="button" class="bp-gift${g.id === gift.id ? " is-selected" : ""}" data-gift="${g.id}">
                      <span class="bp-gift__img"><img src="${g.img}" alt="" loading="lazy" /></span>
                      <span class="bp-gift__name">${escHtml(g.name)}</span>
                      <span class="bp-gift__price"><s>LE ${g.price.toLocaleString()}</s> <b>FREE</b></span>
                      <i class="fa-solid fa-check bp-check" aria-hidden="true"></i>
                    </button>`,
                    )
                    .join("")}
                </div>
                <span class="bp-label">Gift color</span>
                <div class="bp-colors" id="bpColors">${colorTiles(gift, giftCi)}</div>
              </div>`;
          }
        };

        const renderFoot = () => {
          const last = step === stepCount - 1;
          const nextLabel =
            step + 1 < bQty ? `Item ${step + 2}` : "Choose gift";
          footEl.innerHTML = `
            ${step > 0 ? `<button type="button" class="bp-back" data-back><i class="fa-solid fa-arrow-left"></i> Back</button>` : "<span></span>"}
            <button type="button" class="bp-go${last ? " is-final" : ""}" data-next>
              ${last ? `Add bundle — LE ${bundle.price.toLocaleString()}` : `Next: ${nextLabel} <i class="fa-solid fa-arrow-right"></i>`}
            </button>`;
        };

        const previewPiece = () => {
          const src = colorImg(product, pieces[Math.min(step, bQty - 1)].ci);
          if (src) setActiveThumb(src);
        };

        const goTo = (n) => {
          step = Math.max(0, Math.min(stepCount - 1, n));
          renderSlots();
          renderPanel(true);
          renderFoot();
          if (step < bQty) previewPiece();
        };

        const addBundle = () => {
          const names = pieces
            .map((p) => getProductColors(product)[p.ci]?.name || "")
            .join(" + ");
          const giftText = gift
            ? ` · Free gift: ${gift.name} (${getProductColors(gift)[giftCi]?.name || ""})`
            : "";
          addItemToCart({
            id: `bundle-${product.id}-${pieces.map((p) => p.ci).join("")}-${gift ? gift.id + giftCi : "x"}`,
            name: `${product.name} — Bundle of ${bQty}`,
            price: bundle.price,
            img: colorImg(product, pieces[0].ci),
            color: `${names}${giftText}`,
            qty: 1,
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
            previewPiece();
            renderSlots();
            renderPanel(false);
            return;
          }
          const g = e.target.closest(".bp-gift");
          if (g) {
            gift = gifts.find((x) => x.id === g.dataset.gift) || gift;
            giftCi = 0;
            renderSlots();
            renderPanel(false);
            return;
          }
          const ct = e.target.closest(".bp-color");
          if (ct) {
            const i = Number(ct.dataset.ci);
            if (step < bQty) {
              pieces[step].ci = i;
              previewPiece();
            } else {
              giftCi = i;
            }
            $$("#bpColors .bp-color").forEach((b) =>
              b.classList.toggle("is-selected", b === ct),
            );
            renderSlots();
          }
        });

        renderSlots();
        renderPanel(false);
        renderFoot();
      }

      const pdVid = $("#pdVideo");
      if (pdVid) {
        pdVid.querySelector("source")?.addEventListener("error", () => {
          const frame = $("#pdVideoFrame");
          if (frame) {
            frame.innerHTML = `<div class="pd-video__empty"><i class="fa-regular fa-circle-play" aria-hidden="true"></i><p>Video coming soon</p></div>`;
          }
        });
        if (!product.videoOrientation) {
          pdVid.addEventListener("loadedmetadata", () => {
            $("#pdMedia")?.classList.toggle(
              "is-portrait",
              pdVid.videoHeight > pdVid.videoWidth,
            );
          });
        }
      }

      const rvKey = `technovaReviews_${product.id}`;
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
                <header><strong>${escHtml(r.name)}</strong><time>${escHtml(r.date)}</time></header>
                <div class="rv-stars">${rvStars(r.rating)}</div>
                <p>${escHtml(r.text)}</p>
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
        showToast("Thank you!", "Your review was added.");
      });

      const revealEls = [...$$(".pd-section"), ...$$(".related-products")];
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
  let hasFinishedInitialLoad = false;
  let salePopupOpenedOnce = false;
  let fallbackTimer = null;

  const openSalePopup = () => {
    if (!salePopup || salePopupOpenedOnce) return;
    salePopupOpenedOnce = true;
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
    if (hasFinishedInitialLoad) return;
    hasFinishedInitialLoad = true;

    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }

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
    fallbackTimer = setTimeout(finishInitialLoad, 2500);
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
    closeMenu();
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
    closeLogin();
    signupForm.reset();
    showAuthToast("Account created!", "Welcome to TechNova.");
  });

  $("#signupConfirm")?.addEventListener("input", () => {
    signupError.hidden = true;
  });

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
  // Black Friday Deals Auto-Slider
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

  // ==========================================
  // 13. Recent Purchase Popup (Social Proof)
  // ==========================================
  (() => {
    const RECENT_PURCHASES = [
      { productId: "p1", buyer: "Ahmed Hassan", city: "Cairo", minutesAgo: 3 },
      { productId: "p3", buyer: "Sara Mohamed", city: "Giza", minutesAgo: 9 },
      {
        productId: "p2",
        buyer: "Omar Khaled",
        city: "Alexandria",
        minutesAgo: 18,
      },
      { productId: "p4", buyer: "Mona Ali", city: "Nasr City", minutesAgo: 34 },
      { productId: "p5", buyer: "Youssef Adel", city: "Maadi", minutesAgo: 52 },
      {
        productId: "p10",
        buyer: "Nour Ibrahim",
        city: "6th of October",
        minutesAgo: 125,
      },
    ];

    const purchases = Array.isArray(window.TECHNOVA_RECENT_PURCHASES)
      ? window.TECHNOVA_RECENT_PURCHASES
      : RECENT_PURCHASES;

    if (
      !Array.isArray(purchases) ||
      purchases.length === 0 ||
      ALL_PRODUCTS.length === 0
    ) {
      return;
    }

    const DISPLAY_MS = 4000;
    const INTERVAL_MS = 8000;
    const INITIAL_DELAY_MS = 4500;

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
      if (mins < 60) return `${mins} ${mins === 1 ? "minute" : "minutes"} ago`;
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

      const product = ALL_PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) {
        nextTimer = setTimeout(showNext, 1000);
        return;
      }

      const buyer = entry.buyer || "Someone";
      const city = entry.city ? ` in ${entry.city}` : "";
      const imgSrc = product.img || getProductImages(product)[0] || "";

      proof.innerHTML = `
        <a class="proof__link" href="product.html?id=${encodeURIComponent(product.id)}">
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

      void proof.offsetWidth;
      proof.classList.add("is-visible");

      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, DISPLAY_MS);
    };

    proof.addEventListener("mouseenter", () => {
      proof.classList.add("is-paused");
      clearTimeout(hideTimer);
    });

    proof.addEventListener("mouseleave", () => {
      if (!proof.classList.contains("is-visible")) return;
      proof.classList.remove("is-paused");
      hideTimer = setTimeout(hide, 2500);
    });

    proof.addEventListener("click", (e) => {
      if (!e.target.closest(".proof__close")) return;
      e.preventDefault();
      dismissed = true;
      clearTimeout(nextTimer);
      hide();
    });

    nextTimer = setTimeout(showNext, INITIAL_DELAY_MS);
  })();
})();

/* ==============================
  14. Catalog layout switcher
  بيغير عدد المنتجات فى الصف، والخيارات اللى مش ينفع تتعرض على الشاشة بتختفى
================================ */
(() => {
  const grid = document.getElementById("catalogProductsGrid");
  const box = document.getElementById("layoutSwitch");
  if (!grid || !box) return;

  const OPTIONS = [6, 5, 4, 3, 2, 1];
  const KEY = "technova_catalog_cols";
  const MIN_CARD = 230;

  let wanted = 3;
  try {
    wanted = Number(localStorage.getItem(KEY)) || 3;
  } catch (e) {}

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
    const cols = Math.min(wanted, max);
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