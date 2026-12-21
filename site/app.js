/* ==========================================================================
   YLD Recovery Bone Broth — Consumer DTC Storefront Engine
   Catalog Data · Persistent Cart · Collections Filter · Interactive PDP
   ========================================================================== */

(function () {
  "use strict";

  const FREE_SHIPPING_THRESHOLD = 60;
  const SUB_DISCOUNT = 0.15;
  const CART_KEY = "yld_dtc_cart_v1";

  const PACK_PRICES = {
    6: { label: "6-Pack", sub: "Trial Box", price: 39.00 },
    12: { label: "12-Pack", sub: "Most Popular", price: 72.00 },
    24: { label: "24-Pack", sub: "Best Value", price: 134.00 }
  };

  const PRODUCTS = {
    variety: {
      id: "variety",
      name: "The Variety Case",
      shortName: "Variety Pack",
      category: "variety",
      swatch: "swatch--trio",
      stageBg: "#EFE9DD",
      tagline: "4 Beef · 4 Roasted Chicken · 4 Heirloom Tomato Basil",
      description: "The smartest way to experience savory recovery. Twelve 12 oz shelf-stable cans spanning all three slow-simmered recipes — each fortified with 20g complete protein, 3g L-Leucine, and 3g Chicory Inulin prebiotic fiber.",
      macros: {
        protein: "20g",
        leucine: "3g",
        fiber: "3g",
        calories: "90–100",
        sodium: "560–590mg",
        potassium: "470–600mg",
        magnesium: "40–45mg",
        carbs: "4–5g",
        addedSugar: "0g"
      },
      ingredients: "Includes four 12 oz cans each of Beef Recovery Bone Broth, Chicken Recovery Bone Broth, and Tomato Basil Chicken Bone Broth. Slow-simmered real bone broth, L-Leucine, Chicory Root Inulin, sea salt, apple cider vinegar, and culinary spices. Dairy-free, gluten-free, non-carbonated, zero artificial sweeteners.",
      images: [
        { src: "../assets/lifestyle-trio.png", alt: "YLD Variety Case — Beef, Chicken, and Tomato Basil cans", cover: true },
        { src: "../assets/3cans-sky.png", alt: "Three YLD Recovery Bone Broth cans", cover: true },
        { src: "../assets/yld-ritual-kit.jpg", alt: "YLD Recovery ritual kit", cover: true },
        { src: "../assets/raw/beef-nutrition.png", alt: "YLD Nutrition Facts label", cover: false }
      ],
      reviews: 148
    },
    beef: {
      id: "beef",
      name: "Savory Beef Bone Broth",
      shortName: "Savory Beef",
      category: "single",
      swatch: "swatch--ochre",
      stageBg: "#F4EAD9",
      tagline: "Sea Salt · Cracked Black Pepper · Apple Cider Vinegar",
      description: "Slow-simmered beef bone broth finished with sea salt, cracked black pepper, and a bright hint of apple cider vinegar. Rich, clean, and deeply grounding — crack it ice-cold after heavy training or pour it into a mug at dusk.",
      macros: {
        protein: "20g",
        leucine: "3g",
        fiber: "3g",
        calories: "100",
        sodium: "590mg",
        potassium: "470mg",
        magnesium: "40mg",
        carbs: "5g",
        addedSugar: "0g"
      },
      ingredients: "Filtered Water, Beef Bone Broth, Collagen Peptides, L-Leucine, Chicory Root Inulin, Sea Salt, Apple Cider Vinegar, Potassium Citrate, Cracked Black Pepper, Magnesium Citrate, Natural Savory Flavors.",
      images: [
        { src: "../assets/beef-can.png", alt: "YLD Savory Beef Bone Broth 12 oz can", cover: true },
        { src: "../assets/raw/beef-nutrition.png", alt: "Beef Recovery Bone Broth Nutrition Facts", cover: false },
        { src: "../assets/yld-athlete-hyrox.jpg", alt: "Post-workout savory recovery", cover: true },
        { src: "../assets/yld-savory-pour.jpg", alt: "Slow-simmered bone broth pour", cover: true }
      ],
      reviews: 64
    },
    chicken: {
      id: "chicken",
      name: "Roasted Chicken Bone Broth",
      shortName: "Roasted Chicken",
      category: "single",
      swatch: "swatch--olive",
      stageBg: "#ECEFE2",
      tagline: "Sea Salt · Aromatic Fennel · Apple Cider Vinegar",
      description: "Our lightest, crispiest recovery profile. Slow-simmered chicken bone broth layered with sea salt, subtle notes of fennel, and apple cider vinegar for brightness. Built for breaking a 16-hour fast or cooling down after a long run.",
      macros: {
        protein: "20g",
        leucine: "3g",
        fiber: "3g",
        calories: "90",
        sodium: "560mg",
        potassium: "590mg",
        magnesium: "45mg",
        carbs: "5g",
        addedSugar: "0g"
      },
      ingredients: "Filtered Water, Chicken Bone Broth, Collagen Peptides, L-Leucine, Chicory Root Inulin, Sea Salt, Apple Cider Vinegar, Potassium Citrate, Fennel Seed Extract, Magnesium Citrate, Culinary Herbs.",
      images: [
        { src: "../assets/chicken-can.png", alt: "YLD Roasted Chicken Bone Broth 12 oz can", cover: true },
        { src: "../assets/raw/chicken-nutrition.png", alt: "Chicken Recovery Bone Broth Nutrition Facts", cover: false },
        { src: "../assets/yld-fasting-ritual.jpg", alt: "Breaking a fast with YLD Chicken Bone Broth", cover: true },
        { src: "../assets/yld-mom-kitchen.jpg", alt: "Daily kitchen savory ritual", cover: true }
      ],
      reviews: 51
    },
    "tomato-basil": {
      id: "tomato-basil",
      name: "Heirloom Tomato Basil",
      shortName: "Tomato Basil",
      category: "single",
      swatch: "swatch--terracotta",
      stageBg: "#F5E5DF",
      tagline: "Chicken Bone Broth · Heirloom Tomato · Sweet Basil",
      description: "This isn't your grandmother's bone broth. A slow-simmered chicken bone broth base elevated with bright heirloom tomato and aromatic sweet basil. Refreshing chilled straight from the fridge or warmed into a 3 PM savory reset.",
      macros: {
        protein: "20g",
        leucine: "3g",
        fiber: "3g",
        calories: "100",
        sodium: "570mg",
        potassium: "600mg",
        magnesium: "45mg",
        carbs: "4g",
        addedSugar: "0g"
      },
      ingredients: "Filtered Water, Chicken Bone Broth, Collagen Peptides, Tomato Paste, L-Leucine, Chicory Root Inulin, Sea Salt, Potassium Citrate, Sweet Basil, Apple Cider Vinegar, Magnesium Citrate, Garlic & Black Pepper.",
      images: [
        { src: "../assets/tomato-can.png", alt: "YLD Heirloom Tomato Basil Bone Broth 12 oz can", cover: true },
        { src: "../assets/raw/tomato-nutrition.png", alt: "Tomato Basil Bone Broth Nutrition Facts", cover: false },
        { src: "../assets/yld-mom-kitchen.jpg", alt: "Afternoon savory reset", cover: true },
        { src: "../assets/yld-savory-pour.jpg", alt: "Warm mug pour", cover: true }
      ],
      reviews: 43
    }
  };

  window.YLD_PRODUCTS = PRODUCTS;
  window.YLD_PACKS = PACK_PRICES;

  // ========================================================================
  // Mobile Navigation
  // ========================================================================
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => mobileNav.classList.remove("is-open"));
    });
  }

  // ========================================================================
  // Persistent Cart State & Slide-Out Drawer
  // ========================================================================
  let cart = [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) cart = JSON.parse(raw);
  } catch (_) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (_) {}
  }

  function calcUnitPrice(packSize, isSub) {
    const base = (PACK_PRICES[packSize] || PACK_PRICES[12]).price;
    return isSub ? +(base * (1 - SUB_DISCOUNT)).toFixed(2) : base;
  }

  function openCart() {
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (drawer) drawer.classList.add("is-open");
    if (backdrop) backdrop.classList.add("is-open");
  }

  function closeCart() {
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (drawer) drawer.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-open");
  }

  function addToCart(flavorId, packSize, isSub, cadence) {
    const prod = PRODUCTS[flavorId] || PRODUCTS.variety;
    const size = PACK_PRICES[packSize] ? Number(packSize) : 12;
    const sub = Boolean(isSub);
    const freq = sub ? (cadence || "Every 30 Days") : "One-Time Purchase";
    const key = [prod.id, size, sub ? "sub" : "once", freq].join("|");

    const existing = cart.find(item => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        flavorId: prod.id,
        name: prod.name,
        packSize: size,
        sub,
        cadence: freq,
        unitPrice: calcUnitPrice(size, sub),
        img: prod.images[0].src,
        qty: 1
      });
    }
    saveCart();
    renderCart();
    openCart();
  }

  window.yldAddToCart = addToCart;

  function renderCart() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach(el => {
      el.textContent = String(count);
    });

    const itemsWrap = document.getElementById("cartItems");
    const subtotalEl = document.getElementById("cartSubtotal");
    const shipText = document.getElementById("shipText");
    const shipFill = document.getElementById("shipFill");
    const upsellEl = document.getElementById("cartUpsell");
    const checkoutBtn = document.getElementById("checkoutBtn");

    if (!itemsWrap) return;

    if (cart.length === 0) {
      itemsWrap.innerHTML =
        '<div class="cart-empty">' +
        '<p style="font-family:var(--font-display);font-size:1rem;color:var(--ink);margin-bottom:8px;">Your box is empty.</p>' +
        '<p style="font-size:0.9rem;margin-bottom:20px;">Start with our Variety Case to try Beef, Roasted Chicken, and Heirloom Tomato Basil.</p>' +
        '<button type="button" class="btn btn--primary btn--sm" data-quick-add="variety" data-pack="12" data-sub="true">Add Variety 12-Pack — $61.20</button>' +
        '</div>';
      if (subtotalEl) subtotalEl.textContent = "$0.00";
      if (shipText) shipText.textContent = "Add $60.00 for Free U.S. Shipping";
      if (shipFill) shipFill.style.width = "0%";
      if (upsellEl) upsellEl.style.display = "none";
      if (checkoutBtn) checkoutBtn.disabled = true;
      bindQuickAddButtons(itemsWrap);
      return;
    }

    let subtotal = 0;
    itemsWrap.innerHTML = cart.map((item, idx) => {
      subtotal += item.unitPrice * item.qty;
      return (
        '<div class="cart-row">' +
          '<div class="cart-thumb"><img src="' + item.img + '" alt="' + item.name + '"></div>' +
          '<div>' +
            '<div class="cart-meta-top">' +
              '<div>' +
                '<div class="cart-item-title">' + item.name + ' (' + item.packSize + '-Pack)</div>' +
                '<div class="cart-item-sub">' + (item.sub ? "Subscribe & Save 15% · " + item.cadence : "One-Time Purchase") + '</div>' +
              '</div>' +
              '<button type="button" data-cart-rm="' + idx + '" aria-label="Remove item" style="font-size:1.1rem;color:var(--ink-muted);">×</button>' +
            '</div>' +
            '<div class="cart-meta-bot">' +
              '<div class="qty-box">' +
                '<button type="button" data-cart-qty="-1" data-idx="' + idx + '" aria-label="Decrease quantity">−</button>' +
                '<span>' + item.qty + '</span>' +
                '<button type="button" data-cart-qty="1" data-idx="' + idx + '" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<strong style="font-family:var(--font-mono);font-size:0.86rem;">$' + (item.unitPrice * item.qty).toFixed(2) + '</strong>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");

    if (subtotalEl) subtotalEl.textContent = "$" + subtotal.toFixed(2);
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    if (shipFill) shipFill.style.width = pct + "%";
    if (shipText) {
      shipText.textContent = subtotal >= FREE_SHIPPING_THRESHOLD
        ? "Unlocked: Free U.S. Shipping on your order"
        : "Add $" + (FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2) + " more for Free U.S. Shipping";
    }
    if (upsellEl) upsellEl.style.display = "grid";
    if (checkoutBtn) checkoutBtn.disabled = false;

    itemsWrap.querySelectorAll("[data-cart-qty]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-idx"));
        const delta = Number(btn.getAttribute("data-cart-qty"));
        cart[i].qty += delta;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        saveCart();
        renderCart();
      });
    });

    itemsWrap.querySelectorAll("[data-cart-rm]").forEach(btn => {
      btn.addEventListener("click", () => {
        cart.splice(Number(btn.getAttribute("data-cart-rm")), 1);
        saveCart();
        renderCart();
      });
    });
  }

  function bindQuickAddButtons(root) {
    (root || document).querySelectorAll("[data-quick-add]").forEach(btn => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const flavor = btn.getAttribute("data-quick-add") || "variety";
        const pack = Number(btn.getAttribute("data-pack") || "12");
        const sub = btn.getAttribute("data-sub") !== "false";
        addToCart(flavor, pack, sub, "Every 30 Days");
      });
    });
  }

  document.querySelectorAll("[data-open-cart]").forEach(btn => {
    btn.addEventListener("click", openCart);
  });
  document.querySelectorAll("[data-close-cart]").forEach(btn => {
    btn.addEventListener("click", closeCart);
  });
  const backdrop = document.getElementById("drawerBackdrop");
  if (backdrop) backdrop.addEventListener("click", closeCart);

  // Simulated Checkout Flow
  const checkoutBtn = document.getElementById("checkoutBtn");
  const checkoutModal = document.getElementById("checkoutModal");
  const checkoutSummary = document.getElementById("checkoutSummary");
  if (checkoutBtn && checkoutModal) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) return;
      const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
      const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? "FREE" : "$6.95";
      const orderNum = "YLD-" + Math.floor(100000 + Math.random() * 900000);
      if (checkoutSummary) {
        checkoutSummary.innerHTML =
          '<div>Order Reference: <strong>' + orderNum + '</strong></div>' +
          '<div>Items: <strong>' + cart.reduce((s, i) => s + i.qty, 0) + ' box(es)</strong></div>' +
          '<div>Shipping: <strong>' + shipping + '</strong></div>' +
          '<div>Total: <strong>$' + (subtotal + (shipping === "FREE" ? 0 : 6.95)).toFixed(2) + '</strong></div>';
      }
      closeCart();
      checkoutModal.classList.add("is-open");
    });

    checkoutModal.querySelectorAll("[data-close-modal]").forEach(b => {
      b.addEventListener("click", () => {
        checkoutModal.classList.remove("is-open");
      });
    });
    const finishBtn = document.getElementById("finishOrderBtn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        cart = [];
        saveCart();
        renderCart();
        checkoutModal.classList.remove("is-open");
      });
    }
  }

  // ========================================================================
  // FAQ Accordion
  // ========================================================================
  document.querySelectorAll(".faq-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("is-open"));
      if (!wasOpen) item.classList.add("is-open");
    });
  });

  // ========================================================================
  // Email Club Form
  // ========================================================================
  const clubForm = document.getElementById("clubForm");
  if (clubForm) {
    clubForm.addEventListener("submit", e => {
      e.preventDefault();
      const input = clubForm.querySelector("input[type='email']");
      const fb = document.getElementById("clubFeedback");
      if (input && input.value.trim()) {
        if (fb) fb.textContent = "Welcome to the club. Use code SAVORY15 at checkout for 15% off your first case.";
        input.value = "";
      }
    });
  }

  // ========================================================================
  // Shop All Collections Filter & Sort
  // ========================================================================
  const shopGrid = document.getElementById("shopGrid");
  if (shopGrid) {
    let activeFilter = "all";
    let activeSort = "featured";

    function applyShopFilter() {
      const cards = Array.from(shopGrid.querySelectorAll(".product-card"));
      cards.forEach(card => {
        const cat = card.getAttribute("data-cat") || "all";
        const show = activeFilter === "all" || cat.split(" ").includes(activeFilter);
        card.style.display = show ? "flex" : "none";
      });

      const visible = cards.filter(c => c.style.display !== "none");
      visible.sort((a, b) => {
        const pa = parseFloat(a.getAttribute("data-price") || "72");
        const pb = parseFloat(b.getAttribute("data-price") || "72");
        const oa = parseInt(a.getAttribute("data-order") || "0", 10);
        const ob = parseInt(b.getAttribute("data-order") || "0", 10);
        if (activeSort === "price-asc") return pa - pb;
        if (activeSort === "price-desc") return pb - pa;
        return oa - ob;
      });
      visible.forEach(c => shopGrid.appendChild(c));
    }

    document.querySelectorAll(".filter-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        activeFilter = tab.getAttribute("data-filter") || "all";
        applyShopFilter();
      });
    });

    const sortSel = document.getElementById("shopSort");
    if (sortSel) {
      sortSel.addEventListener("change", () => {
        activeSort = sortSel.value;
        applyShopFilter();
      });
    }
  }

  // ========================================================================
  // Interactive Product Detail Page (PDP)
  // ========================================================================
  const pdpRoot = document.getElementById("pdpRoot");
  if (pdpRoot) {
    const params = new URLSearchParams(window.location.search);
    let currentFlavor = PRODUCTS[params.get("flavor")] ? params.get("flavor") : "variety";
    let currentPack = PACK_PRICES[Number(params.get("pack"))] ? Number(params.get("pack")) : 12;
    let isSub = true;
    let currentImgIdx = 0;

    const stageWrap = document.getElementById("pdpStage");
    const stageImg = document.getElementById("pdpStageImg");
    const thumbsWrap = document.getElementById("pdpThumbs");
    const crumbName = document.getElementById("pdpCrumb");
    const titleEl = document.getElementById("pdpTitle");
    const descEl = document.getElementById("pdpDesc");
    const revEl = document.getElementById("pdpReviewCount");
    const macroProt = document.getElementById("mProtein");
    const macroLeu = document.getElementById("mLeucine");
    const macroFib = document.getElementById("mFiber");
    const macroCal = document.getElementById("mCalories");
    const nutGrid = document.getElementById("pdpNutritionGrid");
    const ingBody = document.getElementById("pdpIngredientsBody");
    const subPriceEl = document.getElementById("subPrice");
    const subCompareEl = document.getElementById("subCompare");
    const oncePriceEl = document.getElementById("oncePrice");
    const atcBtn = document.getElementById("pdpAtcBtn");
    const perCanNote = document.getElementById("pdpPerCanNote");
    const cadenceSel = document.getElementById("cadenceSelect");

    function renderStageImage() {
      const prod = PRODUCTS[currentFlavor];
      const imgObj = prod.images[currentImgIdx] || prod.images[0];
      if (stageImg) {
        stageImg.src = imgObj.src;
        stageImg.alt = imgObj.alt;
      }
      if (stageWrap) {
        stageWrap.style.background = prod.stageBg;
        stageWrap.classList.toggle("is-cover", Boolean(imgObj.cover));
      }
      if (thumbsWrap) {
        thumbsWrap.querySelectorAll(".pdp-thumb").forEach((t, i) => {
          t.classList.toggle("is-active", i === currentImgIdx);
        });
      }
    }

    function renderPdpPricing() {
      const base = PACK_PRICES[currentPack].price;
      const subPrice = calcUnitPrice(currentPack, true);
      const activePrice = isSub ? subPrice : base;
      const perCan = activePrice / currentPack;

      if (subPriceEl) subPriceEl.textContent = "$" + subPrice.toFixed(2);
      if (subCompareEl) subCompareEl.textContent = "$" + base.toFixed(2);
      if (oncePriceEl) oncePriceEl.textContent = "$" + base.toFixed(2);
      if (atcBtn) {
        atcBtn.textContent = "Add to Cart — $" + activePrice.toFixed(2);
      }
      if (perCanNote) {
        perCanNote.textContent = "$" + perCan.toFixed(2) + " per 12 oz can · " + (activePrice >= FREE_SHIPPING_THRESHOLD ? "Ships Free" : "Free Shipping at $60+");
      }
    }

    function renderPdpProduct() {
      const prod = PRODUCTS[currentFlavor];
      currentImgIdx = 0;

      if (crumbName) crumbName.textContent = prod.name;
      if (titleEl) titleEl.textContent = prod.name;
      if (descEl) descEl.textContent = prod.description;
      if (revEl) revEl.textContent = "4.9 ★ · " + prod.reviews + " Verified Reviews";
      if (macroProt) macroProt.textContent = prod.macros.protein;
      if (macroLeu) macroLeu.textContent = prod.macros.leucine;
      if (macroFib) macroFib.textContent = prod.macros.fiber;
      if (macroCal) macroCal.textContent = prod.macros.calories;
      if (ingBody) ingBody.textContent = prod.ingredients;

      if (nutGrid) {
        const rows = [
          ["Serving Size", "12 oz (355mL)"],
          ["Calories", prod.macros.calories],
          ["Complete Protein", prod.macros.protein],
          ["Added L-Leucine", prod.macros.leucine],
          ["Prebiotic Fiber", prod.macros.fiber],
          ["Total Carbs", prod.macros.carbs],
          ["Added Sugar", prod.macros.addedSugar],
          ["Sodium", prod.macros.sodium],
          ["Potassium", prod.macros.potassium],
          ["Magnesium", prod.macros.magnesium]
        ];
        nutGrid.innerHTML = rows.map(r =>
          '<div class="nutrition-row"><span>' + r[0] + '</span><strong>' + r[1] + '</strong></div>'
        ).join("");
      }

      if (thumbsWrap) {
        thumbsWrap.innerHTML = prod.images.map((img, i) =>
          '<button type="button" class="pdp-thumb' + (i === 0 ? " is-active" : "") + (img.cover ? " is-cover" : "") + '" data-thumb="' + i + '" aria-label="View image ' + (i + 1) + '">' +
            '<img src="' + img.src + '" alt="' + img.alt + '">' +
          '</button>'
        ).join("");
        thumbsWrap.querySelectorAll("[data-thumb]").forEach(b => {
          b.addEventListener("click", () => {
            currentImgIdx = Number(b.getAttribute("data-thumb"));
            renderStageImage();
          });
        });
      }

      document.querySelectorAll("[data-flavor-opt]").forEach(b => {
        b.classList.toggle("is-active", b.getAttribute("data-flavor-opt") === currentFlavor);
      });
      document.querySelectorAll("[data-pack-opt]").forEach(b => {
        b.classList.toggle("is-active", Number(b.getAttribute("data-pack-opt")) === currentPack);
      });

      const url = new URL(window.location.href);
      url.searchParams.set("flavor", currentFlavor);
      window.history.replaceState({}, "", url.toString());

      renderStageImage();
      renderPdpPricing();
    }

    document.querySelectorAll("[data-flavor-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentFlavor = btn.getAttribute("data-flavor-opt");
        renderPdpProduct();
      });
    });

    document.querySelectorAll("[data-pack-opt]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentPack = Number(btn.getAttribute("data-pack-opt"));
        document.querySelectorAll("[data-pack-opt]").forEach(b => {
          b.classList.toggle("is-active", Number(b.getAttribute("data-pack-opt")) === currentPack);
        });
        renderPdpPricing();
      });
    });

    document.querySelectorAll("[data-freq]").forEach(opt => {
      opt.addEventListener("click", e => {
        if (e.target.tagName === "SELECT") return;
        isSub = opt.getAttribute("data-freq") === "sub";
        document.querySelectorAll("[data-freq]").forEach(o => {
          o.classList.toggle("is-active", (o.getAttribute("data-freq") === "sub") === isSub);
        });
        renderPdpPricing();
      });
    });

    if (atcBtn) {
      atcBtn.addEventListener("click", () => {
        const cadence = cadenceSel ? cadenceSel.value : "Every 30 Days";
        addToCart(currentFlavor, currentPack, isSub, cadence);
      });
    }

    document.querySelectorAll(".pdp-acc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".pdp-acc-item");
        item.classList.toggle("is-open");
      });
    });

    renderPdpProduct();
  }

  bindQuickAddButtons(document);
  renderCart();
})();
