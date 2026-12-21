/* ============================================================
   YLD Flagship Interactive Engine
   Cart Drawer · Subscribe & Save · Pinned Flavor Choreography
   Walkthrough Feedback Export · Carousel · Script Tabs
   ============================================================ */

(function () {
  // 1. Scroll progress bar
  const bar = document.getElementById("scrollProgress");
  if (bar) {
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      bar.style.width = pct + "%";
    }, { passive: true });
  }

  // 2. Mobile Nav Drawer
  const mobToggle = document.getElementById("mobileMenuBtn");
  const mobDrawer = document.getElementById("mobileDrawer");
  if (mobToggle && mobDrawer) {
    mobToggle.addEventListener("click", () => {
      mobDrawer.classList.toggle("open");
    });
  }

  // 3. Cart State & Subscribe & Save 15%
  const CATALOG = {
    "YLD-VARIETY-12PK-1": {
      sku: "YLD-VARIETY-12PK-1",
      name: "Variety Case (12-Pack)",
      price: 72.00,
      img: "assets/lifestyle-trio.png"
    },
    "YLD-BEEF-12PK-1": {
      sku: "YLD-BEEF-12PK-1",
      name: "Beef Recovery Bone Broth (12-Pack)",
      price: 72.00,
      img: "assets/beef-can.png"
    },
    "YLD-CHICKEN-12PK-1": {
      sku: "YLD-CHICKEN-12PK-1",
      name: "Chicken Recovery Bone Broth (12-Pack)",
      price: 72.00,
      img: "assets/chicken-can.png"
    },
    "YLD-TOMATO-12PK-1": {
      sku: "YLD-TOMATO-12PK-1",
      name: "Tomato Basil Chicken Broth (12-Pack)",
      price: 72.00,
      img: "assets/tomato-can.png"
    }
  };

  let isSub = true;
  let cart = [];
  try {
    const saved = localStorage.getItem("yld_flagship_cart");
    if (saved) cart = JSON.parse(saved);
  } catch (_) {}

  const saveCart = () => {
    try { localStorage.setItem("yld_flagship_cart", JSON.stringify(cart)); } catch (_) {}
  };

  const getUnitPrice = (base, sub) => sub ? +(base * 0.85).toFixed(2) : base;

  const updatePriceDisplays = () => {
    document.querySelectorAll("[data-price-base]").forEach(el => {
      const base = parseFloat(el.getAttribute("data-price-base") || "72");
      const val = getUnitPrice(base, isSub);
      el.textContent = "$" + val.toFixed(2);
    });
    document.querySelectorAll("[data-per-can]").forEach(el => {
      const base = parseFloat(el.getAttribute("data-per-can") || "72");
      const val = getUnitPrice(base, isSub) / 12;
      el.textContent = "$" + val.toFixed(2) + " / can" + (isSub ? " · Sub 15% Off" : " · One-Time");
    });
    document.querySelectorAll(".sub-btn").forEach(btn => {
      const mode = btn.getAttribute("data-mode");
      btn.classList.toggle("active", (mode === "sub") === isSub);
    });
  };

  document.querySelectorAll(".sub-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      isSub = btn.getAttribute("data-mode") === "sub";
      updatePriceDisplays();
    });
  });
  updatePriceDisplays();

  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const cartItemsEl = document.getElementById("cartItems");
  const cartSubEl = document.getElementById("cartSubtotal");
  const shipMsgEl = document.getElementById("shipMsg");
  const shipFillEl = document.getElementById("shipFill");
  const countEls = document.querySelectorAll(".cart-count");

  const renderCart = () => {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    countEls.forEach(el => { el.textContent = String(totalQty); });
    if (!cartItemsEl) return;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<div style="text-align:center;padding:36px 12px;color:#5A554A;">Your recovery box is empty.<br><small>Add any 12-pack to start your savory ritual.</small></div>';
      if (cartSubEl) cartSubEl.textContent = "$0.00";
      if (shipMsgEl) shipMsgEl.textContent = "Add $100.00 for Free Express Shipping";
      if (shipFillEl) shipFillEl.style.width = "0%";
      return;
    }

    let sub = 0;
    cartItemsEl.innerHTML = cart.map((item, idx) => {
      const unit = getUnitPrice(item.price, item.sub);
      sub += unit * item.qty;
      return `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}">
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span>${item.sub ? "Subscribe & Save 15%" : "One-Time"} · $${unit.toFixed(2)}</span>
            <div class="qty-ctrl">
              <button data-q="-1" data-idx="${idx}" aria-label="Decrease">−</button>
              <span>${item.qty}</span>
              <button data-q="1" data-idx="${idx}" aria-label="Increase">+</button>
            </div>
          </div>
          <button data-rm="${idx}" aria-label="Remove" style="font-size:1.1rem;color:#5A554A;">×</button>
        </div>
      `;
    }).join("");

    if (cartSubEl) cartSubEl.textContent = "$" + sub.toFixed(2);
    const goal = 100;
    const pct = Math.min(100, (sub / goal) * 100);
    if (shipFillEl) shipFillEl.style.width = pct + "%";
    if (shipMsgEl) {
      shipMsgEl.textContent = sub >= goal
        ? "Unlocked: Free Express Cold-Chain Shipping!"
        : "Add $" + (goal - sub).toFixed(2) + " more for Free Express Shipping";
    }

    cartItemsEl.querySelectorAll("[data-q]").forEach(b => {
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-idx"));
        const d = Number(b.getAttribute("data-q"));
        cart[i].qty += d;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        saveCart();
        renderCart();
      });
    });
    cartItemsEl.querySelectorAll("[data-rm]").forEach(b => {
      b.addEventListener("click", () => {
        cart.splice(Number(b.getAttribute("data-rm")), 1);
        saveCart();
        renderCart();
      });
    });
  };

  const openCart = () => {
    if (drawer) drawer.classList.add("open");
    if (backdrop) backdrop.classList.add("open");
    renderCart();
  };
  const closeCart = () => {
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
  };

  document.querySelectorAll("[data-open-cart]").forEach(b => b.addEventListener("click", openCart));
  document.querySelectorAll("[data-close-cart]").forEach(b => b.addEventListener("click", closeCart));
  if (backdrop) backdrop.addEventListener("click", closeCart);

  const addToCart = (sku) => {
    const prod = CATALOG[sku];
    if (!prod) return;
    const existing = cart.find(i => i.sku === sku && i.sub === isSub);
    if (existing) existing.qty += 1;
    else cart.push({ ...prod, sub: isSub, qty: 1 });
    saveCart();
    openCart();
  };

  document.querySelectorAll("[data-add-sku]").forEach(btn => {
    btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add-sku")));
  });
  renderCart();

  // 4. Pinned Scroll-Driven Flavor & Macro Stage (index.html)
  const flavorZone = document.getElementById("flavorStageZone");
  if (flavorZone) {
    const FLAVORS = [
      {
        sku: "YLD-BEEF-12PK-1",
        bg: "#26180B",
        accent: "#E1983D",
        badge: "01 / BEEF RECOVERY BONE BROTH",
        title: "Beef Bone Broth",
        notes: "Slow-simmered with sea salt, cracked black pepper, and a bright hint of apple cider vinegar. Deep roasted savoriness engineered to drink ice-cold post-training or warmed in a mug.",
        img: "assets/beef-can.png",
        calories: "100 Cal",
        protein: "20g", proteinPct: 100,
        leucine: "3g L-Leucine", leucinePct: 100,
        sodium: "590mg Sodium", sodiumPct: 92,
        potassium: "470mg Potassium · 40mg Mg", potPct: 78,
        fiber: "3g Chicory Inulin Fiber", fiberPct: 85,
        rituals: ["Post-HYROX Recovery", "16:8 Break-Fast", "Zero Whey Bloat", "Evening Glycine Nightcap"]
      },
      {
        sku: "YLD-CHICKEN-12PK-1",
        bg: "#1D2115",
        accent: "#8EA05B",
        badge: "02 / CHICKEN RECOVERY BONE BROTH",
        title: "Chicken Recovery",
        notes: "Slow-simmered chicken bone broth balanced with sea salt, aromatic notes of fennel, and a crisp apple cider vinegar finish. Only 90 calories with 590mg potassium for effortless daily hydration.",
        img: "assets/chicken-can.png",
        calories: "90 Cal",
        protein: "20g", proteinPct: 100,
        leucine: "3g L-Leucine", leucinePct: 100,
        sodium: "560mg Sodium", sodiumPct: 88,
        potassium: "590mg Potassium · 45mg Mg", potPct: 96,
        fiber: "3g Chicory Inulin Fiber", fiberPct: 85,
        rituals: ["Morning Desk Fast-Break", "Post-Run Electrolytes", "Gut-Friendly Prebiotic", "Drink Cold or Warm"]
      },
      {
        sku: "YLD-TOMATO-12PK-1",
        bg: "#2B120D",
        accent: "#E05A3F",
        badge: "03 / TOMATO BASIL CHICKEN BROTH",
        title: "Tomato Basil Chicken",
        notes: "Not your grandmother's bone broth. Slow-simmered chicken base elevated with bright, savory vine-ripened tomato and aromatic basil. 600mg potassium and 20g protein with zero added sugar.",
        img: "assets/tomato-can.png",
        calories: "100 Cal",
        protein: "20g", proteinPct: 100,
        leucine: "3g L-Leucine", leucinePct: 100,
        sodium: "570mg Sodium", sodiumPct: 90,
        potassium: "600mg Potassium · 45mg Mg", potPct: 100,
        fiber: "3g Chicory Inulin Fiber", fiberPct: 85,
        rituals: ["3PM Savory Slump Swap", "Clean Mom Fridge Staple", "Culinary Umami", "Keto & Paleo Ready"]
      }
    ];

    let currentIdx = -1;
    const imgEl = document.getElementById("stageCanImg");
    const badgeEl = document.getElementById("stageBadge");
    const titleEl = document.getElementById("stageTitle");
    const notesEl = document.getElementById("stageNotes");
    const calEl = document.getElementById("stageCal");
    const barsEl = document.getElementById("stageBars");
    const tagsEl = document.getElementById("stageTags");
    const ctaBtn = document.getElementById("stageAddBtn");
    const pills = document.querySelectorAll(".flavor-pill");

    const setFlavor = (idx) => {
      if (idx === currentIdx) return;
      currentIdx = idx;
      const f = FLAVORS[idx];
      flavorZone.style.backgroundColor = f.bg;
      if (imgEl) {
        imgEl.style.opacity = "0.25";
        imgEl.style.transform = "scale(0.94) rotate(-2deg)";
        setTimeout(() => {
          imgEl.src = f.img;
          imgEl.alt = f.title;
          imgEl.style.opacity = "1";
          imgEl.style.transform = "scale(1) rotate(0deg)";
        }, 120);
      }
      if (badgeEl) badgeEl.textContent = f.badge;
      if (titleEl) titleEl.textContent = f.title;
      if (notesEl) notesEl.textContent = f.notes;
      if (calEl) calEl.textContent = f.calories + " · 12 fl oz (355mL) · 0g Added Sugar";
      if (barsEl) {
        barsEl.innerHTML = [
          { k: "Complete Protein", v: f.protein, p: f.proteinPct },
          { k: "mTOR Trigger (Fortified)", v: f.leucine, p: f.leucinePct },
          { k: "Bioavailable Electrolytes", v: f.potassium, p: f.potPct },
          { k: "Sea Salt Hydration", v: f.sodium, p: f.sodiumPct },
          { k: "Prebiotic Gut Support", v: f.fiber, p: f.fiberPct }
        ].map(m => `
          <div>
            <div class="macro-row-top"><span>${m.k}</span><strong>${m.v}</strong></div>
            <div class="macro-track"><div class="macro-fill" style="width:${m.p}%;background:${f.accent}"></div></div>
          </div>
        `).join("");
      }
      if (tagsEl) {
        tagsEl.innerHTML = f.rituals.map(t => `<span class="tag-chip">${t}</span>`).join("");
      }
      if (ctaBtn) {
        ctaBtn.setAttribute("data-stage-sku", f.sku);
        ctaBtn.textContent = "Add " + f.title + " 12-Pack →";
      }
      pills.forEach((p, i) => p.classList.toggle("active", i === idx));
    };

    pills.forEach((p, i) => p.addEventListener("click", () => setFlavor(i)));
    if (ctaBtn) {
      ctaBtn.addEventListener("click", () => addToCart(ctaBtn.getAttribute("data-stage-sku") || "YLD-BEEF-12PK-1"));
    }

    setFlavor(0);

    window.addEventListener("scroll", () => {
      if (window.innerWidth <= 820) return;
      const rect = flavorZone.getBoundingClientRect();
      const scrollable = flavorZone.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(0.999, Math.max(0, -rect.top / scrollable));
      const idx = Math.floor(progress * FLAVORS.length);
      setFlavor(idx);
    }, { passive: true });
  }

  // 5. Walkthrough Ratings & Feedback Export (walkthrough.html)
  const exportBtn = document.getElementById("exportFeedbackBtn");
  if (exportBtn) {
    const state = {};
    const updateCounts = () => {
      let love = 0, tweak = 0, question = 0;
      Object.values(state).forEach(v => {
        if (v.rating === "love") love++;
        if (v.rating === "tweak") tweak++;
        if (v.rating === "question") question++;
      });
      const elL = document.getElementById("cntLove");
      const elT = document.getElementById("cntTweak");
      const elQ = document.getElementById("cntQuestion");
      if (elL) elL.textContent = String(love);
      if (elT) elT.textContent = String(tweak);
      if (elQ) elQ.textContent = String(question);
    };

    document.querySelectorAll(".rate-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const ch = btn.getAttribute("data-ch");
        const rate = btn.getAttribute("data-rate");
        if (!state[ch]) state[ch] = { rating: "", note: "" };
        state[ch].rating = rate;
        document.querySelectorAll(`.rate-btn[data-ch="${ch}"]`).forEach(b => b.classList.toggle("active", b === btn));
        updateCounts();
      });
    });

    document.querySelectorAll(".note-input").forEach(inp => {
      inp.addEventListener("input", () => {
        const ch = inp.getAttribute("data-ch");
        if (!state[ch]) state[ch] = { rating: "", note: "" };
        state[ch].note = inp.value;
      });
    });

    exportBtn.addEventListener("click", () => {
      const payload = {
        brand: "YLD Recovery Bone Broth",
        exportedAt: new Date().toISOString(),
        chapters: state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "yld-walkthrough-feedback.json";
      a.click();
      URL.revokeObjectURL(url);
      exportBtn.textContent = "Feedback Exported ✓";
      setTimeout(() => { exportBtn.textContent = "Export Feedback JSON"; }, 2200);
    });
  }

  // 6. Creative Studio Carousel & Script Tabs (creative.html)
  const carouselRoot = document.getElementById("igCarousel");
  if (carouselRoot) {
    const SLIDES = [
      {
        tag: "SLIDE 01 / THE HOOK",
        title: "The era of the sweet, bloated protein shake is over.",
        body: "Why are we still choking down chalky sucralose shakes after a hard session? YLD is the first non-carbonated, savory 12 oz bone broth engineered for real athletic recovery.",
        stat: "20g Protein · 0g Added Sugar · 0 Artificial Sweeteners",
        img: "assets/yld-savory-pour.jpg"
      },
      {
        tag: "SLIDE 02 / THE BIOLOGICAL GAP",
        title: "Why ordinary bone broth wasn't enough for muscle repair.",
        body: "Traditional bone broth is elite for joints and gut lining, but naturally low in L-Leucine. YLD fortifies every can with 3g L-Leucine to flip the mTOR switch for muscle protein synthesis.",
        stat: "3g L-Leucine + Bioavailable Collagen",
        img: "assets/yld-athlete-hyrox.jpg"
      },
      {
        tag: "SLIDE 03 / GUT-FRIENDLY PREBIOTIC",
        title: "Recovery that settles your stomach instead of wrecking it.",
        body: "Whey shakes bloat. Carbonated drinks sit heavy. YLD includes 3g of Chicory Inulin prebiotic fiber to feed beneficial gut bacteria while delivering 470–600mg potassium.",
        stat: "3g Chicory Inulin · Dairy-Free · Soy-Free",
        img: "assets/yld-fasting-ritual.jpg"
      },
      {
        tag: "SLIDE 04 / MLB DIETITIAN APPROVED",
        title: "Trusted by former MLB & Collegiate Sports Dietitian Tony Castillo.",
        body: "“YLD is the exact protocol I trust to break a fast and fuel performance. It delivers clean, bioavailable nutrition for cellular repair.”",
        stat: "4.9/5 Verified Rating · MS, RD, LDN Approved",
        img: "assets/tonyc-headshot.png"
      },
      {
        tag: "SLIDE 05 / THE RITUAL CTA",
        title: "Crack it ice-cold post-workout or pour warm at night.",
        body: "Start with the 12-Pack Variety Case (Beef, Chicken, Tomato Basil) and lock in 15% off with Subscribe & Save.",
        stat: "$61.20 Sub & Save ($5.10/can) · Free Shipping $100+",
        img: "assets/lifestyle-trio.png"
      }
    ];
    let sIdx = 0;
    const renderSlide = () => {
      const s = SLIDES[sIdx];
      document.getElementById("cTag").textContent = s.tag;
      document.getElementById("cTitle").textContent = s.title;
      document.getElementById("cBody").textContent = s.body;
      document.getElementById("cStat").textContent = s.stat;
      const img = document.getElementById("cImg");
      img.src = s.img;
      img.alt = s.title;
      document.querySelectorAll(".c-dot").forEach((d, i) => d.classList.toggle("active", i === sIdx));
    };
    document.getElementById("cPrev").addEventListener("click", () => { sIdx = (sIdx - 1 + SLIDES.length) % SLIDES.length; renderSlide(); });
    document.getElementById("cNext").addEventListener("click", () => { sIdx = (sIdx + 1) % SLIDES.length; renderSlide(); });
    document.querySelectorAll(".c-dot").forEach((d, i) => d.addEventListener("click", () => { sIdx = i; renderSlide(); }));
    renderSlide();
  }

  const scriptTabs = document.querySelectorAll(".script-tab");
  if (scriptTabs.length) {
    scriptTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-script");
        scriptTabs.forEach(t => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".script-panel").forEach(p => {
          p.style.display = p.id === target ? "block" : "none";
        });
      });
    });
  }
})();
