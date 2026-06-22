/* ============================================================
   EDVANTIS — main.js
   Lightweight interactions for the static storefront.
   NOTE: This is a B2B catalog demo. Prices/ordering are gated
   behind an approved wholesale account. Account requests are
   handled by email (info@edvantisgroup.co), not online signup.
   ============================================================ */

/* ------------------------------------------------------------
   PRODUCT DATA — single source of truth for search.
   To add a product: add an object here AND a card in products.html.
   `img` should match a file in images/ (see CODEX_IMAGE_GUIDE.md).
   ------------------------------------------------------------ */
var EDVANTIS_PRODUCTS = [
  {
    id: "1", sku: "EDV-BJ-1001", name: "ASTM F-136 Titanium Labret Stud", cat: "Body Jewelry",
    material: "Titanium", img: "images/prod-1.webp",
    alts: ["images/prod-1-alt1.webp", "images/prod-1-alt2.webp", "images/prod-1-alt3.webp"],
    desc: "Precision-machined implant-grade titanium labret stud designed for fresh and healed piercings. Smooth internally-threaded design for safe, comfortable insertion. Supplied in trade packs for professional studios.",
    specs: [["Material","Titanium ASTM F-136 (Ti6Al4V ELI)"],["Gauge","16g / 18g"],["Threading","Internally threaded"],["Finish","Mirror polished"],["Compliance","ISO 13485 manufacturing"],["MOQ","Trade pack — ask your account manager"]]
  },
  {
    id: "2", sku: "EDV-TS-2001", name: "Pro Rotary Tattoo Pen Machine", cat: "Tattoo Supplies",
    material: "Steel", img: "images/prod-2.webp", alts: [],
    desc: "Lightweight, quiet rotary tattoo pen with a precision Swiss-style motor. Balanced for lining and shading, compatible with standard cartridge systems.",
    specs: [["Motor","Coreless rotary"],["Stroke","3.5 mm"],["Grip","Ø 30 mm aluminium"],["Compatibility","Standard cartridges"],["Voltage","5–12 V"],["MOQ","Trade pack — ask your account manager"]]
  },
  {
    id: "3", sku: "EDV-PS-3001", name: "Sterile Piercing Needles (Box of 100)", cat: "Piercing Supplies",
    material: "Steel", img: "images/prod-3.webp", alts: [],
    desc: "Individually blister-packed, EO-sterilised single-use piercing needles with a tri-bevel point for clean, low-trauma piercings. Box of 100.",
    specs: [["Material","316 surgical steel"],["Point","Tri-bevel"],["Sterilisation","EO gas, single-use"],["Gauges","20g–10g"],["Pack","100 per box"],["MOQ","Trade pack — ask your account manager"]]
  },
  {
    id: "4", sku: "EDV-AC-4001", name: "Sterile Saline Aftercare Spray 100ml", cat: "Aftercare",
    material: "—", img: "images/prod-4.webp", alts: [],
    desc: "Drug-free sterile saline wound wash for piercing aftercare. Isotonic 0.9% solution in a 360° fine-mist spray. 100 ml.",
    specs: [["Solution","0.9% sterile saline"],["Additives","None (drug-free)"],["Spray","360° fine mist"],["Volume","100 ml"],["Shelf life","24 months"],["MOQ","Trade pack — ask your account manager"]]
  },
  {
    id: "5", sku: "EDV-BJ-1005", name: "Hinged Titanium Segment Ring", cat: "Body Jewelry",
    material: "Titanium", img: "images/prod-5.webp", alts: [],
    desc: "Implant-grade titanium hinged segment ring (clicker) with a secure snap closure. Smooth seamless profile for comfortable everyday wear.",
    specs: [["Material","Titanium ASTM F-136"],["Closure","Hinged clicker"],["Gauge","16g"],["Diameter","6–12 mm"],["Finish","Mirror polished"],["MOQ","Trade pack — ask your account manager"]]
  },
  {
    id: "6", sku: "EDV-TS-2006", name: "Tattoo Cartridge Needles (Box of 20)", cat: "Tattoo Supplies",
    material: "Steel", img: "images/prod-6.webp", alts: [],
    desc: "Membrane-sealed disposable tattoo cartridges with medical-grade stainless needles. Consistent taper and tight groupings for clean lines and smooth shading. Box of 20.",
    specs: [["Material","Medical stainless steel"],["Membrane","Anti-backflow"],["Configs","RL / RS / RM / M1"],["Sterilisation","EO gas, single-use"],["Pack","20 per box"],["MOQ","Trade pack — ask your account manager"]]
  },
  {
    id: "7", sku: "EDV-BJ-1007", name: "Titanium Dermal Anchor Tops", cat: "Body Jewelry",
    material: "Titanium", img: "images/prod-7.webp", alts: [],
    desc: "Internally-threaded titanium dermal anchor tops with gem ends. Interchangeable design for single-point surface piercings.",
    specs: [["Material","Titanium ASTM F-136"],["Threading","Internal 0.8/1.2 mm"],["Top sizes","2.5–5 mm"],["Gem","CZ / synthetic opal"],["Finish","Polished"],["MOQ","Trade pack — ask your account manager"]]
  },
  {
    id: "8", sku: "EDV-TE-8001", name: "Self-Seal Sterilization Pouches (200)", cat: "Tools & Equipment",
    material: "—", img: "images/prod-8.webp", alts: [],
    desc: "Self-seal autoclave pouches with internal and external steam indicators. For sterilising instruments and reusable tools. Pack of 200.",
    specs: [["Type","Self-seal autoclave"],["Indicators","Steam (internal + external)"],["Size","90 × 165 mm"],["Standard","EN 868 / ISO 11607"],["Pack","200 per box"],["MOQ","Trade pack — ask your account manager"]]
  }
];

/* Look up a product by its id. */
function edvantisFindProduct(id) {
  for (var i = 0; i < EDVANTIS_PRODUCTS.length; i++) {
    if (EDVANTIS_PRODUCTS[i].id === String(id)) return EDVANTIS_PRODUCTS[i];
  }
  return null;
}

/* Search helper — case-insensitive match across name / category / material. */
function edvantisSearch(query) {
  var q = (query || "").trim().toLowerCase();
  if (!q) return [];
  return EDVANTIS_PRODUCTS.filter(function (p) {
    return (p.name + " " + p.cat + " " + p.material).toLowerCase().indexOf(q) !== -1;
  });
}

/* Small reusable product-card markup (used by search + related). */
function edvantisCardHTML(p) {
  return '<article class="prod-card reveal is-visible">' +
    '<div class="thumb"><img src="' + p.img + '" alt="' + escapeHtml(p.name) + '" onerror="this.style.opacity=0"/></div>' +
    '<div class="body"><span class="cat">' + escapeHtml(p.cat) + '</span>' +
    '<h3>' + escapeHtml(p.name) + '</h3>' +
    '<div class="price-row"><span class="price-locked">Trade login for price</span>' +
    '<a href="product.html?id=' + p.id + '" class="btn btn-dark">View</a></div></div></article>';
}

function setText(id, value) {
  var el = document.getElementById(id);
  if (el) el.textContent = value;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

document.addEventListener("DOMContentLoaded", function () {

  /* ===== SEARCH: wire every .search form (header) ===== */
  document.querySelectorAll("form.search").forEach(function (form) {
    var input = form.querySelector("input");
    if (!input) return;

    // Submit (Enter or button) → go to results page
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (q) window.location.href = "search.html?q=" + encodeURIComponent(q);
    });

    // Live autocomplete dropdown
    var box = document.createElement("div");
    box.className = "search-suggest";
    form.appendChild(box);

    function render() {
      var results = edvantisSearch(input.value).slice(0, 6);
      if (!results.length) { box.classList.remove("open"); box.innerHTML = ""; return; }
      box.innerHTML = results.map(function (p) {
        return '<a href="product.html?id=' + p.id + '">' +
                 '<img src="' + p.img + '" alt="" onerror="this.style.visibility=\'hidden\'"/>' +
                 '<span><strong>' + escapeHtml(p.name) + '</strong><small>' + escapeHtml(p.cat) + '</small></span>' +
               '</a>';
      }).join("");
      box.classList.add("open");
    }
    input.addEventListener("input", render);
    input.addEventListener("focus", render);
    // close on outside click
    document.addEventListener("click", function (e) {
      if (!form.contains(e.target)) box.classList.remove("open");
    });
  });

  /* ===== SEARCH RESULTS PAGE (search.html) ===== */
  var resultsEl = document.getElementById("search-results");
  if (resultsEl) {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("q") || "";
    var titleEl = document.getElementById("search-title");
    var matches = edvantisSearch(q);
    if (titleEl) {
      titleEl.textContent = q
        ? matches.length + ' result' + (matches.length === 1 ? "" : "s") + ' for "' + q + '"'
        : "Enter a search term";
    }
    var headInput = document.querySelector("form.search input");
    if (headInput && q) headInput.value = q;

    resultsEl.innerHTML = matches.length
      ? matches.map(edvantisCardHTML).join("")
      : '<p style="grid-column:1/-1; text-align:center; color:var(--color-muted);">' +
        'No products matched. Try “titanium”, “tattoo”, “needles” or email ' +
        '<a href="mailto:info@edvantisgroup.co" style="color:var(--color-brand)">info@edvantisgroup.co</a>.</p>';
  }

  /* ===== CATALOG PAGE (products.html?cat=) ===== */
  var catalogGrid = document.getElementById("catalog-grid");
  if (catalogGrid) {
    var cat = new URLSearchParams(window.location.search).get("cat") || "";
    var titleEl = document.getElementById("catalog-title");
    var crumbEl = document.getElementById("catalog-crumb");
    var heading = cat ? cat : "All Products";
    if (titleEl) titleEl.textContent = heading;
    if (crumbEl) crumbEl.textContent = heading;
    document.title = heading + " — EDVANTIS";

    // Highlight the active category link in the sidebar
    document.querySelectorAll(".cat-filter").forEach(function (a) {
      var aCat = new URLSearchParams(a.search).get("cat") || "";
      if (aCat === cat) a.classList.add("active");
    });

    function renderCatalog() {
      // active material checkboxes
      var mats = [];
      document.querySelectorAll(".mat-filter:checked").forEach(function (c) { mats.push(c.value); });

      var list = EDVANTIS_PRODUCTS.filter(function (p) {
        var catOk = !cat || p.cat === cat;
        var matOk = !mats.length || mats.indexOf(p.material) !== -1;
        return catOk && matOk;
      });

      catalogGrid.innerHTML = list.length
        ? list.map(edvantisCardHTML).join("")
        : '<p style="grid-column:1/-1; text-align:center; color:var(--color-muted); padding:30px 0;">' +
          'No products in <strong>' + escapeHtml(heading) + '</strong> yet. ' +
          'New stock is added regularly — email ' +
          '<a href="mailto:info@edvantisgroup.co" style="color:var(--color-brand)">info@edvantisgroup.co</a> ' +
          'to request items.</p>';
    }

    document.querySelectorAll(".mat-filter").forEach(function (c) {
      c.addEventListener("change", renderCatalog);
    });
    renderCatalog();
  }

  /* ===== PRODUCT DETAIL PAGE (product.html?id=) ===== */
  var pdTitle = document.getElementById("pd-title");
  if (pdTitle) {
    var pid = new URLSearchParams(window.location.search).get("id") || "1";
    var p = edvantisFindProduct(pid) || EDVANTIS_PRODUCTS[0];

    document.title = p.name + " — EDVANTIS";
    pdTitle.textContent = p.name;
    setText("pd-cat", p.cat);
    setText("pd-crumb-cat", p.cat);
    setText("pd-crumb-name", p.name);
    setText("pd-sku", "SKU: " + p.sku);

    var mainImg = document.getElementById("pd-main");
    if (mainImg) { mainImg.src = p.img; mainImg.alt = p.name; }

    // Gallery thumbs: main image + any alternates
    var gallery = [p.img].concat(p.alts || []);
    var thumbsWrap = document.getElementById("pd-thumbs");
    if (thumbsWrap) {
      thumbsWrap.innerHTML = gallery.map(function (src, i) {
        return '<img src="' + src + '" alt="view ' + (i + 1) + '"' +
               (i === 0 ? ' class="active"' : '') +
               ' onerror="this.remove()"/>';
      }).join("");
      thumbsWrap.querySelectorAll("img").forEach(function (t) {
        t.addEventListener("click", function () {
          if (mainImg) mainImg.src = t.src;
          thumbsWrap.querySelectorAll("img").forEach(function (x) { x.classList.remove("active"); });
          t.classList.add("active");
        });
      });
    }

    // Specs table
    var specsEl = document.getElementById("pd-specs");
    if (specsEl) {
      specsEl.innerHTML = (p.specs || []).map(function (row) {
        return "<li><span>" + escapeHtml(row[0]) + "</span><span>" + escapeHtml(row[1]) + "</span></li>";
      }).join("");
    }
    setText("pd-desc", p.desc);

    // CTA mailto with the right SKU
    var reqBtn = document.getElementById("pd-request");
    if (reqBtn) {
      reqBtn.href = "mailto:info@edvantisgroup.co?subject=" +
        encodeURIComponent("Quote request " + p.sku) +
        "&body=" + encodeURIComponent("Product: " + p.name + " (" + p.sku + ")");
    }

    // Related: up to 4 other products, same category first
    var relatedEl = document.getElementById("pd-related");
    if (relatedEl) {
      var others = EDVANTIS_PRODUCTS.filter(function (x) { return x.id !== p.id; });
      others.sort(function (a, b) {
        return (a.cat === p.cat ? -1 : 0) - (b.cat === p.cat ? -1 : 0);
      });
      relatedEl.innerHTML = others.slice(0, 4).map(edvantisCardHTML).join("");
    }
  }

  /* ===== HEADER: subtle shadow once scrolled ===== */
  var header = document.querySelector(".header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ===== SCROLL REVEAL: fade/rise elements into view ===== */
  var revealEls = document.querySelectorAll(
    ".section-title, .section-sub, .cat-card, .prod-card, .feature, .band > div, .band > img, .form-card, .page-head h1"
  );
  revealEls.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ===== MOBILE NAV TOGGLE ===== */
  var navToggle = document.querySelector(".nav-toggle");
  var mainnav = document.querySelector(".mainnav");
  if (navToggle && mainnav) {
    navToggle.addEventListener("click", function () { mainnav.classList.toggle("open"); });
  }

  /* ===== NEWSLETTER (demo only) ===== */
  var newsForm = document.querySelector("#newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you! For wholesale access, please email info@edvantisgroup.co");
      newsForm.reset();
    });
  }

  /* ===== ACCOUNT / CONTACT request form (demo only) ===== */
  var reqForm = document.querySelector("#account-form");
  if (reqForm) {
    reqForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert(
        "Request received (demo). Our team will review and contact you.\n\n" +
        "To open a wholesale account directly, email info@edvantisgroup.co"
      );
      reqForm.reset();
    });
  }

  /* ===== PRODUCT DETAIL: swap main image on thumb click ===== */
  var thumbs = document.querySelectorAll(".detail .thumbs img");
  var mainImg = document.querySelector(".detail .gallery > img");
  thumbs.forEach(function (t) {
    t.addEventListener("click", function () {
      if (mainImg) mainImg.src = t.src;
      thumbs.forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
    });
  });

  /* ===== "Request wholesale price" buttons ===== */
  document.querySelectorAll("[data-request-price]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.location.href =
        "mailto:info@edvantisgroup.co?subject=Wholesale%20price%20request&body=Product:%20" +
        encodeURIComponent(btn.getAttribute("data-request-price"));
    });
  });
});
