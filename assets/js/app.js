/* ============================================================================
   BHARATVANSH EXPORTS — Interactive Application Logic
   Founder & CEO: Ashish Kumar Maurya
   Features:
   - Dynamic 3D perspective tilt product catalog with category filtering
   - Product quick-spec modal synced with Quote form pre-selection
   - Interactive 3D globe corridor selector
   - Full B2B Quote Inquiry validation, Reference ID generator,
     1-click Email (mailto:), WhatsApp, and downloadable quote brief.
   ============================================================================ */

import { initMorphHero, TRADE_ROUTES } from "./morph_hero.js";

// ---------------------------------------------------------------------------
// EASY LIVE CONFIGURATION (Update once you have official email/WhatsApp/Formspree)
// ---------------------------------------------------------------------------
const BVE_CONFIG = {
  companyName: "Bharatvansh Exports",
  founder: "Ashish Kumar Maurya",
  gstin: "09JRQPM8104R1ZL",
  instagramUrl: "https://www.instagram.com/bharatvanshexports",
  // Official Trade Inquiries Email
  inquiryEmail: "bharatvanshexports.trade@gmail.com",
  // WhatsApp Business / Trade Desk number (international format, digits only)
  whatsappNumber: "918090782658",
  // Official automatic email delivery via FormSubmit (sends straight to company Gmail!)
  // NOTE: On the very first test submit, click the 1-time "Activate Form" link in your Gmail inbox.
  formEndpoint: "https://formsubmit.co/ajax/bharatvanshexports.trade@gmail.com"
};

// ---------------------------------------------------------------------------
// PRODUCT CATALOG (8 Core Agro Export Commodities — GST/HSN Aligned)
// ---------------------------------------------------------------------------
const PRODUCTS = [
  {
    id: "red-onion",
    name: "Fresh Red Onions",
    category: "vegetables",
    origin: "Nashik & Lasalgaon, Maharashtra",
    hsn: "HSN 0703.10.10",
    badge: "Export Flagship",
    image: "assets/images/red_onion.jpg",
    shortDesc: "Export-grade Nasik red onions with uniform sizing, tight double-dry burgundy skins, and superior transit shelf life.",
    sizeLabel: "45mm – 65mm+",
    packLabel: "5 / 10 / 25 kg Mesh",
    load: "24–26 MT (20ft FCL)",
    transitTemp: "Ambient Vent / 0–2°C Reefer",
    shelfLife: "60–90 Days (Rabi Crop)",
    euDocs: "PPQS Phyto Certificate, MRL Report, Certificate of Origin",
    season: "Peak Bulk: Mar–May (Rabi) · Year-Round Supply"
  },
  {
    id: "green-chilli",
    name: "Fresh Green Chillies",
    category: "vegetables",
    origin: "Guntur, AP & Nasik Belt",
    hsn: "HSN 0709.60.10",
    badge: "EU MRL Tested",
    image: "assets/images/green_chilli.jpg",
    shortDesc: "Vibrant emerald-green G4 & Teja varieties with firm stems, crisp pungency, and cold-chain pre-cooling for EU retail.",
    sizeLabel: "8–12 cm Uniform",
    packLabel: "3.8 / 5 kg Vent Cartons",
    load: "Air Cargo / 40ft Reefer",
    transitTemp: "7°C – 10°C (85–90% RH)",
    shelfLife: "10–14 Days Cold Chain",
    euDocs: "EU MRL NABL Lab Test, PPQS Phyto, Traceability Lot",
    season: "Year-Round Harvest Availability"
  },
  {
    id: "fresh-garlic",
    name: "Fresh Garlic Bulbs",
    category: "vegetables",
    origin: "Madhya Pradesh & Gujarat",
    hsn: "HSN 0703.20.00",
    badge: "Cured Bold",
    image: "assets/images/fresh_garlic.jpg",
    shortDesc: "Clean ivory-skinned bold white garlic cloves, naturally cured to reduce moisture and ensure intact delivery across Europe.",
    sizeLabel: "40mm – 60mm Bold",
    packLabel: "10 / 20 kg Mesh Bags",
    load: "24–26 MT (20ft / 40ft)",
    transitTemp: "0°C – 2°C Dry Reefer",
    shelfLife: "90–150 Days Properly Stored",
    euDocs: "PPQS Phyto Certificate, Quality & Grading Sheet",
    season: "Peak Harvest: Feb–May"
  },
  {
    id: "fresh-ginger",
    name: "Fresh Ginger",
    category: "vegetables",
    origin: "Kerala, Karnataka & Assam",
    hsn: "HSN 0910.11",
    badge: "Washed Grade",
    image: "assets/images/fresh_ginger.jpg",
    shortDesc: "Mature, plump, golden-tan Indian ginger rhizomes—thoroughly washed, air-dried, and free from soil or bruising.",
    sizeLabel: "150g – 250g+ Hands",
    packLabel: "5 / 10 kg Corrugated",
    load: "18–22 MT (40ft Reefer)",
    transitTemp: "12°C – 13°C (85% RH)",
    shelfLife: "30–45 Days Cold Chain",
    euDocs: "PPQS Phyto, MRL Screening, Residue Compliance",
    season: "Peak Harvest: Nov–Mar"
  },
  {
    id: "pomegranates",
    name: "Bhagwa Pomegranates",
    category: "fruits-grains",
    origin: "Solapur & Nashik, Maharashtra",
    hsn: "HSN 0810.90.90",
    badge: "EU Retail Spec",
    image: "assets/images/pomegranates.jpg",
    shortDesc: "Deep ruby-red Bhagwa pomegranates packed with sweet, soft-seeded jewel arils, sourced from export-aligned orchards.",
    sizeLabel: "250g – 400g+ Fruit",
    packLabel: "3.5 / 4 kg Tray Cartons",
    load: "16–18 MT (40ft Reefer)",
    transitTemp: "5°C – 7°C (90–95% RH)",
    shelfLife: "35–45 Days Cold Chain",
    euDocs: "APEDA HortiNet Pathway, MRL Report, PPQS Phyto",
    season: "Mrig & Hast Bahar Cycles"
  },
  {
    id: "basmati-rice",
    name: "1121 Basmati Rice",
    category: "fruits-grains",
    origin: "Punjab, Haryana & UP",
    hsn: "HSN 1006.30",
    badge: "Extra-Long Grain",
    image: "assets/images/basmati_rice.jpg",
    shortDesc: "Aged extra-long grain 1121 Indian Basmati (8.3mm+) known for exquisite aroma, non-sticky elongation, and EU food safety.",
    sizeLabel: "8.3mm+ Avg. Length",
    packLabel: "5 / 10 / 25 kg PP / Jute",
    load: "24–25 MT (20ft FCL)",
    transitTemp: "Dry Container (Moisture <12.5%)",
    shelfLife: "24 Months Ambient Dry",
    euDocs: "Fumigation Cert, COA, Pesticide Residue Test",
    season: "Year-Round Aged Stock"
  },
  {
    id: "turmeric",
    name: "Turmeric Fingers & Powder",
    category: "spices",
    origin: "Erode, TN & Nizamabad",
    hsn: "HSN 0910.30",
    badge: "High Curcumin",
    image: "assets/images/turmeric.jpg",
    shortDesc: "Golden polished dried turmeric fingers and finely milled powder rich in natural curcumin (3%–5%) for European spice blenders.",
    sizeLabel: "3% – 5% Curcumin",
    packLabel: "25 / 50 kg Kraft / Jute",
    load: "18–20 MT (20ft FCL)",
    transitTemp: "Ambient Dry Container",
    shelfLife: "18–24 Months Sealed",
    euDocs: "Lab COA (Curcumin/Aflatoxin), Phyto, Origin Cert",
    season: "New Crop: Jan–Apr"
  },
  {
    id: "red-chilli-dried",
    name: "Dried Red Chillies",
    category: "spices",
    origin: "Guntur, AP & Byadgi",
    hsn: "HSN 0904.21.10",
    badge: "High ASTA Color",
    image: "assets/images/red_chilli_dried.jpg",
    shortDesc: "Sun-dried whole crimson chillies (stemless & with-stem) selected for deep natural color, balanced heat, and low moisture.",
    sizeLabel: "ASTA 40–100+ Grades",
    packLabel: "5 / 10 / 25 kg Bags",
    load: "12–14 MT (40ft HC)",
    transitTemp: "Ambient Dry (<10% Moist.)",
    shelfLife: "12–18 Months Dry",
    euDocs: "Aflatoxin/Sudan-Free COA, PPQS Phyto, Fumigation",
    season: "Peak Harvest: Jan–Apr"
  }
];

// ---------------------------------------------------------------------------
// RENDER PRODUCTS WITH 3D TILT
// ---------------------------------------------------------------------------
const productGrid = document.getElementById("product-grid");
const productChecksWrap = document.getElementById("product-checks");

function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = PRODUCTS.map((p) => `
    <article class="product-card reveal" data-category="${p.category}" data-id="${p.id}">
      <div class="product-media">
        <span class="hsn-chip">${p.hsn}</span>
        <span class="grade-chip">${p.badge}</span>
        <img src="${p.image}" alt="${p.name} - Indian export quality by Bharatvansh Exports" loading="lazy" width="640" height="480" />
      </div>
      <div class="product-body">
        <div class="product-origin">${p.origin}</div>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.shortDesc}</p>
        <div class="product-specs">
          <div><span>Specification</span><strong>${p.sizeLabel}</strong></div>
          <div><span>Packaging</span><strong>${p.packLabel}</strong></div>
        </div>
        <div class="product-actions">
          <button type="button" class="btn btn-gold btn-sm js-quote-product" data-product="${p.name}">Request Quote</button>
          <button type="button" class="btn btn-outline btn-sm js-view-spec" data-id="${p.id}" aria-label="View specifications for ${p.name}">Specs</button>
        </div>
      </div>
    </article>
  `).join("");

  // Populate multi-select product checkboxes inside Quote form
  if (productChecksWrap) {
    productChecksWrap.innerHTML = PRODUCTS.map((p, idx) => `
      <label class="check-chip${idx < 2 ? " checked" : ""}">
        <input type="checkbox" name="products" value="${p.name}" ${idx < 2 ? "checked" : ""} />
        <span>${p.name}</span>
      </label>
    `).join("");

    productChecksWrap.querySelectorAll(".check-chip input").forEach((inp) => {
      inp.addEventListener("change", () => {
        inp.closest(".check-chip").classList.toggle("checked", inp.checked);
      });
    });
  }

  attachTiltHandlers();
  attachCardActions();
  observeReveals();
}

function attachTiltHandlers() {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduced) return;

  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -9;
      const ry = ((x / rect.width) - 0.5) * 9;
      card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

// ---------------------------------------------------------------------------
// FILTER TABS
// ---------------------------------------------------------------------------
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden-card", !show);
    });
  });
});

// ---------------------------------------------------------------------------
// QUICK SPEC MODAL & QUOTE PRE-SELECTION
// ---------------------------------------------------------------------------
const modal = document.getElementById("spec-modal");
const modalBody = document.getElementById("spec-modal-body");

function selectProductInQuote(productName) {
  const quoteEl = document.getElementById("quote");
  if (productChecksWrap) {
    productChecksWrap.querySelectorAll("input[name='products']").forEach((inp) => {
      if (inp.value === productName) {
        inp.checked = true;
        inp.closest(".check-chip").classList.add("checked");
      }
    });
  }
  if (quoteEl) {
    quoteEl.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => {
      const nameInput = document.getElementById("q-name");
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 650);
  }
}

function openSpecModal(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p || !modal || !modalBody) return;
  modalBody.innerHTML = `
    <img class="modal-img" src="${p.image}" alt="${p.name}" />
    <div class="modal-content">
      <div class="modal-hsn">${p.hsn} • ${p.origin}</div>
      <h3 class="modal-title">${p.name}</h3>
      <p class="modal-desc">${p.shortDesc}</p>
      <div class="modal-specs-list">
        <div><span>Grading / Size</span><strong>${p.sizeLabel}</strong></div>
        <div><span>Export Packaging</span><strong>${p.packLabel}</strong></div>
        <div><span>Container Load</span><strong>${p.load}</strong></div>
        <div><span>Transit Temp.</span><strong>${p.transitTemp}</strong></div>
        <div><span>Expected Shelf Life</span><strong>${p.shelfLife}</strong></div>
        <div><span>Harvest Window</span><strong>${p.season}</strong></div>
        <div><span>Documentation</span><strong>${p.euDocs}</strong></div>
      </div>
      <button type="button" class="btn btn-gold" style="width:100%" id="modal-quote-btn">
        Request CIF Quote for ${p.name}
      </button>
    </div>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-quote-btn").addEventListener("click", () => {
    closeSpecModal();
    selectProductInQuote(p.name);
  });
}

function closeSpecModal() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function attachCardActions() {
  document.querySelectorAll(".js-view-spec").forEach((btn) => {
    btn.addEventListener("click", () => openSpecModal(btn.dataset.id));
  });
  document.querySelectorAll(".js-quote-product").forEach((btn) => {
    btn.addEventListener("click", () => selectProductInQuote(btn.dataset.product));
  });
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeSpecModal();
  });
  document.getElementById("spec-modal-close")?.addEventListener("click", closeSpecModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSpecModal();
  });
}

// ---------------------------------------------------------------------------
// 3D TRADE GLOBE & CORRIDOR READOUT
// ---------------------------------------------------------------------------
const routePillsWrap = document.getElementById("route-pills");
const corridorGrid = document.getElementById("corridor-grid");

function updateRouteReadout(rt) {
  const nameEl = document.getElementById("route-name");
  const badgeEl = document.getElementById("route-badge");
  const transitEl = document.getElementById("route-transit");
  const airEl = document.getElementById("route-air");
  const focusEl = document.getElementById("route-focus");
  if (nameEl) nameEl.textContent = rt.name;
  if (badgeEl) badgeEl.textContent = `${rt.code} • ${rt.mode}`;
  if (transitEl) transitEl.textContent = rt.transit;
  if (airEl) airEl.textContent = rt.air;
  if (focusEl) focusEl.textContent = rt.focus;

  document.querySelectorAll(".route-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.route === rt.id);
  });
}

if (routePillsWrap) {
  routePillsWrap.innerHTML = TRADE_ROUTES.map((rt, i) => `
    <button type="button" class="route-pill${i === 0 ? " active" : ""}" data-route="${rt.id}">
      ${rt.port.replace("Port of ", "")}
    </button>
  `).join("");
  routePillsWrap.querySelectorAll(".route-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.bveFocusPort) window.bveFocusPort(btn.dataset.route);
    });
  });
}

if (corridorGrid) {
  corridorGrid.innerHTML = TRADE_ROUTES.map((rt) => `
    <article class="corridor-card reveal">
      <div class="corridor-head">
        <div>
          <h3 class="corridor-country">${rt.name.split(" (")[0]}</h3>
          <div class="corridor-port">${rt.port}</div>
        </div>
        <span class="corridor-code">${rt.code}</span>
      </div>
      <div class="corridor-details">
        <div><span>Sea Transit</span><strong>${rt.transit}</strong></div>
        <div><span>Air Express</span><strong>${rt.air}</strong></div>
        <div style="grid-column: 1 / -1"><span>Primary Commodities</span><strong>${rt.focus}</strong></div>
      </div>
    </article>
  `).join("");
}

initMorphHero();

// ---------------------------------------------------------------------------
// MOBILE MENU (Navbar visibility & scrolled state driven by morph_hero.js)
// ---------------------------------------------------------------------------
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("mobile-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
  });
}

// ---------------------------------------------------------------------------
// SCROLL REVEAL
// ---------------------------------------------------------------------------
let revealObs;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));
    return;
  }
  if (!revealObs) {
    revealObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
  }
  document.querySelectorAll(".reveal:not(.in-view)").forEach((el) => revealObs.observe(el));
}

// ---------------------------------------------------------------------------
// B2B EXPORT QUOTE FORM (VALIDATION + LIVE SUMMARY + EMAIL / WHATSAPP / FILE)
// ---------------------------------------------------------------------------
const quoteForm = document.getElementById("quote-form");
const formError = document.getElementById("form-error");
const quoteSuccess = document.getElementById("quote-success");
const summaryBox = document.getElementById("quote-summary-text");
const refEl = document.getElementById("quote-ref-id");

const statusTitle = document.getElementById("quote-status-title");
const statusMsg = document.getElementById("quote-status-msg");
const submitEmailBtn = document.getElementById("submit-email-btn");
const submitWaBtn = document.getElementById("submit-whatsapp-btn");

let lastQuoteText = "";
let lastQuoteSubject = "";

async function handleQuoteSubmission(channel) {
  if (!quoteForm) return;
  if (formError) formError.style.display = "none";

  // Silent bot honeypot check
  const honey = document.getElementById("q-honey")?.value;
  if (honey) return;

  const fullName = document.getElementById("q-name").value.trim();
  const company = document.getElementById("q-company").value.trim();
  const email = document.getElementById("q-email").value.trim();
  const phone = document.getElementById("q-phone").value.trim();
  const country = document.getElementById("q-country").value;
  const port = document.getElementById("q-port").value.trim();
  const volume = document.getElementById("q-volume").value;
  const incoterm = document.getElementById("q-incoterm").value;
  const packaging = document.getElementById("q-packaging").value.trim();
  const timeline = document.getElementById("q-timeline").value.trim();
  const message = document.getElementById("q-message").value.trim();
  const selectedProducts = Array.from(
    quoteForm.querySelectorAll("input[name='products']:checked")
  ).map((i) => i.value);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!fullName || !company || !emailValid || !phone || !country || selectedProducts.length === 0) {
    if (formError) {
      formError.textContent = "Please complete all required fields (Name, Company, valid Business Email, Phone/WhatsApp, Destination Country, and at least 1 product).";
      formError.style.display = "block";
    }
    return;
  }

  const refId = `BVE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const dateStr = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  lastQuoteSubject = `Export Quote Inquiry [${refId}] — ${selectedProducts[0]} to ${country}`;
  lastQuoteText = [
    `BHARATVANSH EXPORTS — OFFICIAL QUOTE INQUIRY BRIEF`,
    `Reference ID: ${refId} | Date: ${dateStr} | Channel: ${channel === "whatsapp" ? "WhatsApp Direct" : "Website Email Form"}`,
    `------------------------------------------------------------`,
    `Importer Name:     ${fullName}`,
    `Company Name:      ${company}`,
    `Business Email:    ${email}`,
    `Phone / WhatsApp:  ${phone}`,
    `Destination:       ${country}${port ? " (" + port + ")" : ""}`,
    `Products:          ${selectedProducts.join(", ")}`,
    `Order Volume:      ${volume}`,
    `Preferred Term:    ${incoterm}`,
    `Packaging Spec:    ${packaging || "Standard Export Packing"}`,
    `Target Timeline:   ${timeline || "Flexible / Next Vessel"}`,
    `Notes / Quality:   ${message || "N/A"}`,
    `------------------------------------------------------------`,
    `Addressed to: ${BVE_CONFIG.founder}, Founder & CEO — ${BVE_CONFIG.companyName}`,
    `GSTIN: ${BVE_CONFIG.gstin} | Email: ${BVE_CONFIG.inquiryEmail} | WhatsApp: +91 80907 82658`
  ].join("\n");

  const waUrl = `https://wa.me/${BVE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lastQuoteText)}`;
  const mailUrl = `mailto:${BVE_CONFIG.inquiryEmail}?subject=${encodeURIComponent(lastQuoteSubject)}&body=${encodeURIComponent(lastQuoteText)}`;

  // If user chose WhatsApp button, open WhatsApp immediately (inside user click gesture so pop-up blockers allow it!)
  if (channel === "whatsapp") {
    window.open(waUrl, "_blank", "noopener");
  }

  // Disable buttons briefly while auto-emailing bharatvanshexports.trade@gmail.com
  const origEmailLabel = submitEmailBtn ? submitEmailBtn.textContent : "";
  if (submitEmailBtn) {
    submitEmailBtn.disabled = true;
    submitEmailBtn.textContent = "Sending…";
  }
  if (submitWaBtn) submitWaBtn.disabled = true;

  let emailDelivered = false;
  let needsActivation = false;
  if (BVE_CONFIG.formEndpoint) {
    try {
      const resp = await fetch(BVE_CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: lastQuoteSubject,
          _template: "table",
          _captcha: "false",
          _replyto: email,
          "Reference ID": refId,
          "Date": dateStr,
          "Channel": channel === "whatsapp" ? "WhatsApp + Auto Email Backup" : "Website Email Form",
          "Importer Name": fullName,
          "Company Name": company,
          "Business Email": email,
          "Phone / WhatsApp": phone,
          "Destination Country": country,
          "Preferred Port": port || "Not specified",
          "Products": selectedProducts.join(", "),
          "Order Volume": volume,
          "Preferred Incoterm": incoterm,
          "Packaging Spec": packaging || "Standard Export Packing",
          "Target Timeline": timeline || "Flexible / Next Vessel",
          "Quality / Notes": message || "N/A"
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && (data.success === true || data.success === "true")) {
        emailDelivered = true;
      } else if (String(data.message || "").toLowerCase().includes("activat")) {
        needsActivation = true;
      }
    } catch (_) {
      emailDelivered = false;
    }
  }

  if (submitEmailBtn) {
    submitEmailBtn.disabled = false;
    submitEmailBtn.textContent = origEmailLabel || "Submit Quote (Email)";
  }
  if (submitWaBtn) submitWaBtn.disabled = false;

  // Save backup locally in browser
  try {
    const saved = JSON.parse(localStorage.getItem("bve_inquiries") || "[]");
    saved.unshift({ refId, dateStr, channel, fullName, company, email, country, products: selectedProducts });
    localStorage.setItem("bve_inquiries", JSON.stringify(saved.slice(0, 20)));
  } catch (_) {}

  if (refEl) refEl.textContent = refId;
  if (summaryBox) summaryBox.textContent = lastQuoteText;

  if (statusTitle && statusMsg) {
    if (emailDelivered) {
      statusTitle.textContent = channel === "whatsapp"
        ? "Quote Sent to Email & Opened in WhatsApp"
        : "Quote Sent Directly to Export Desk";
      statusMsg.textContent = `Your inquiry has been delivered automatically to ${BVE_CONFIG.inquiryEmail}. You can also message us immediately on WhatsApp using the button below.`;
    } else if (needsActivation) {
      statusTitle.textContent = "Quote Prepared — Send via WhatsApp or Email";
      statusMsg.textContent = `Automatic email activation is pending for ${BVE_CONFIG.inquiryEmail}. Please click "Open in WhatsApp" or "Open Email App" below to ensure instant delivery.`;
    } else {
      statusTitle.textContent = channel === "whatsapp"
        ? "Quote Ready in WhatsApp"
        : "Quote Brief Prepared — Confirm Dispatch";
      statusMsg.textContent = `Auto-email service could not confirm delivery right now. Please tap "Open in WhatsApp" or "Open Email App" below to send your quote immediately to ${BVE_CONFIG.inquiryEmail}.`;
    }
  }

  const mailBtn = document.getElementById("dispatch-email");
  if (mailBtn) mailBtn.href = mailUrl;
  const waBtn = document.getElementById("dispatch-whatsapp");
  if (waBtn) waBtn.href = waUrl;

  quoteForm.style.display = "none";
  if (quoteSuccess) quoteSuccess.classList.add("visible");
}

if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuoteSubmission("email");
  });
}
if (submitWaBtn) {
  submitWaBtn.addEventListener("click", () => handleQuoteSubmission("whatsapp"));
}

document.getElementById("download-brief")?.addEventListener("click", () => {
  const blob = new Blob([lastQuoteText], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${(refEl?.textContent || "BVE-Quote")}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("copy-brief")?.addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(lastQuoteText);
    const orig = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = orig; }, 1800);
  } catch (_) {}
});

document.getElementById("new-inquiry-btn")?.addEventListener("click", () => {
  if (quoteSuccess) quoteSuccess.classList.remove("visible");
  if (quoteForm) {
    quoteForm.reset();
    quoteForm.style.display = "block";
    productChecksWrap?.querySelectorAll(".check-chip").forEach((chip, i) => {
      const inp = chip.querySelector("input");
      if (inp) {
        inp.checked = i < 2;
        chip.classList.toggle("checked", inp.checked);
      }
    });
  }
});

// Mark document ready for progressive scroll reveal animations
document.documentElement.classList.add("js-ready");

// Initialize catalog & animations
renderProducts();
observeReveals();
