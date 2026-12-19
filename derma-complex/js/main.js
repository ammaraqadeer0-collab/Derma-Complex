/* =========================================================
   DERMA COMPLEX - MAIN SCRIPT
   1. Shared header & footer (edit the menu in one place)
   2. Mobile menu, back-to-top, scroll animations
   3. Builds cards from data.js (skin types, remedies, products)
   4. Filters, skin-type quiz, remedy detail page, contact form
   ========================================================= */

const NAV_LINKS = [
  { href: "index.html", label: "Home", page: "home" },
  { href: "skin-types.html", label: "Skin Types", page: "skin-types" },
  { href: "remedies.html", label: "Remedies", page: "remedies" },
  { href: "skin-care-tips.html", label: "Skin Care Tips", page: "tips" },
  { href: "related-products.html", label: "Related Products", page: "products" },
  { href: "about-safety.html", label: "About & Safety", page: "about" },
  { href: "faqs.html", label: "FAQs", page: "faqs" },
  { href: "contact.html", label: "Contact", page: "contact" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", short: "Fb", url: "#" },
  { label: "Instagram", short: "Ig", url: "#" },
  { label: "YouTube", short: "Yt", url: "#" },
  { label: "X", short: "X", url: "#" },
  { label: "LinkedIn", short: "In", url: "#" },
  { label: "TikTok", short: "Tt", url: "#" },
];

const typeName = (id) => (SKIN_TYPES.find((t) => t.id === id) || { name: id }).name;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- 1. Header & footer ---------- */
function buildHeader() {
  const header = $("#site-header");
  if (!header) return;
  const current = document.body.dataset.page;
  header.className = "site-header";
  header.innerHTML = `
    <div class="container nav-wrap">
      <a class="logo" href="index.html" aria-label="Derma Complex home">
        <img class="logo-img" src="images/logo-mark.png" alt="" width="46" height="46">
        <span>Derma <em>Complex</em></span>
      </a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu">
        <span></span><span></span><span></span>
      </button>
      <nav id="main-nav" class="main-nav" aria-label="Main">
        <ul>
          ${NAV_LINKS.map((l) => `<li><a href="${l.href}" ${l.page === current ? 'class="active" aria-current="page"' : ""}>${l.label}</a></li>`).join("")}
        </ul>
      </nav>
    </div>`;

  const toggle = $(".menu-toggle", header);
  const nav = $(".main-nav", header);
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    document.body.classList.toggle("no-scroll", open);
  });

  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 10), { passive: true });
}

function buildFooter() {
  const footer = $("#site-footer");
  if (!footer) return;
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-grid">
      <div>
        <a class="logo logo-light" href="index.html"><img class="logo-img" src="images/logo-mark.png" alt="" width="46" height="46"><span>Derma <em>Complex</em></span></a>
        <p class="footer-about">Clear, honest skincare information organised by skin type. We don't sell products.</p>
        <p class="footer-tagline">Real Skin. Real Care. Better Choices.</p>
        <div class="socials">
          ${SOCIAL_LINKS.filter((s) => s.url && s.url !== "#").map((s) => `<a href="${s.url}" aria-label="${s.label}" title="${s.label}">${s.short}</a>`).join("")}
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>${NAV_LINKS.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}<li><a href="downloads/Derma_Complex_Patch_Test_Checklist.pdf" download>Download patch test checklist</a></li><li><a href="contact.html#partner">Advertise &amp; partner with us</a></li></ul>
      </div>
      <div>
        <h4>Skin Types</h4>
        <ul>${SKIN_TYPES.map((t) => `<li><a href="skin-types.html#${t.id}">${t.name} skin</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:${CONTACT.phone.replace(/\s/g, "")}">${CONTACT.phone}</a></li>
          <li><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <p class="disclaimer">Disclaimer: Derma Complex is for educational purposes only and does not provide medical advice, diagnosis or treatment. Consult a dermatologist for persistent or worsening skin concerns.</p>
      <p>&copy; ${new Date().getFullYear()} Derma Complex. All rights reserved.</p>
    </div>`;
}

/* ---------- 2. Back to top & reveal ---------- */
function setupBackToTop() {
  const btn = document.createElement("button");
  btn.className = "to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = "&uarr;";
  document.body.appendChild(btn);
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 600), { passive: true });
}

function setupReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
}

/* ---------- 3. Card builders ---------- */
const tags = (types) => `<div class="tags">${types.map((t) => `<span class="tag tag-${t}">${typeName(t)}</span>`).join("")}</div>`;

function skinCard(t) {
  return `
    <article class="card skin-card reveal">
      <img src="${t.image}" alt="Close-up portrait representing ${t.name.toLowerCase()} skin" loading="lazy">
      <div class="card-body">
        <h3>${t.name} Skin</h3>
        <p>${t.short}</p>
        <a class="text-link" href="skin-types.html#${t.id}">Learn more &rarr;</a>
      </div>
    </article>`;
}

function remedyCard(r) {
  return `
    <article class="card remedy-card reveal" data-types="${r.types.join(" ")}">
      <img src="${r.image}" alt="${r.name} illustration" loading="lazy">
      <div class="card-body">
        <h3>${r.name}</h3>
        <p>${r.tagline}</p>
        ${tags(r.types)}
        <a class="text-link" href="remedy.html?id=${r.id}">Read the guide &rarr;</a>
      </div>
    </article>`;
}

function productCard(p) {
  const affiliate = !!p.affiliateUrl;
  const href = affiliate ? p.affiliateUrl : p.url;
  const rel = affiliate ? "sponsored nofollow noopener" : "nofollow noopener";
  return `
    <article class="card product-card reveal" data-types="${p.types.join(" ")}">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="card-body">
        <span class="eyebrow">${p.category}</span>
        <h3>${p.name}</h3>
        <p><span class="pk-badge">${p.brand}</span> ${p.desc}</p>
        ${tags(p.types)}
        <a class="btn btn-outline btn-sm" href="${href}" target="_blank" rel="${rel}">View at ${p.store}</a>
      </div>
    </article>`;
}


/* ---------- Monetization: ads and partner picks ---------- */
function adBlock(slot) {
  const id = MONETIZE.adSlots[slot];
  if (MONETIZE.adsenseClient && id) {
    return `<div class="ad-slot"><span class="ad-label">Advertisement</span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="${MONETIZE.adsenseClient}" data-ad-slot="${id}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;
  }
  if (MONETIZE.showAdPlaceholders) {
    return `<div class="ad-slot ad-placeholder"><span class="ad-label">Advertisement</span><p>Ad space (add your AdSense IDs in js/data.js)</p></div>`;
  }
  return "";
}

function initAds() {
  if (!MONETIZE.adsenseClient || !$(".adsbygoogle")) return;
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(MONETIZE.adsenseClient);
  document.head.appendChild(s);
  $$(".adsbygoogle").forEach(() => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {} });
}

function pickOnePerBrand(count) {
  const seen = new Set();
  return PRODUCTS.filter((p) => !seen.has(p.brand) && seen.add(p.brand)).slice(0, count);
}

function partnerPicksHTML(items, title, sub) {
  return `
    <div class="center reveal">
      <span class="eyebrow">Partner picks</span>
      <h2>${title}</h2>
      <p class="lead">${sub}</p>
    </div>
    <div class="grid grid-3">${items.map(productCard).join("")}</div>
    <p class="small muted center disclosure-line">${MONETIZE.disclosure} <a href="related-products.html">See all products</a></p>`;
}

function miniPicks(typeId, typeName) {
  const items = PRODUCTS.filter((p) => p.types.includes(typeId)).slice(0, 3);
  if (!items.length) return "";
  return `<div class="mini-picks">
    <h4>Partner picks for ${typeName.toLowerCase()} skin <span class="sponsor-tag">Partner links</span></h4>
    <ul>${items.map((p) => `<li><a href="${p.affiliateUrl || p.url}" target="_blank" rel="${p.affiliateUrl ? "sponsored " : ""}nofollow noopener"><strong>${p.name}</strong> <span>View at ${p.store} &rarr;</span></a></li>`).join("")}</ul>
    <p class="small muted">${MONETIZE.disclosure}</p>
  </div>`;
}

function renderCollections() {
  $$("[data-render]").forEach((el) => {
    switch (el.dataset.render) {
      case "skin-cards":
        el.innerHTML = SKIN_TYPES.map(skinCard).join("");
        break;
      case "featured-remedies": {
        const ids = (el.dataset.ids || "").split(",");
        el.innerHTML = REMEDIES.filter((r) => ids.includes(r.id)).map(remedyCard).join("");
        break;
      }
      case "remedies":
        el.innerHTML = REMEDIES.map(remedyCard).join("");
        break;
      case "ad":
        el.innerHTML = adBlock(el.dataset.slot || "content");
        break;
      case "partner-picks":
        el.innerHTML = partnerPicksHTML(pickOnePerBrand(+el.dataset.count || 3), el.dataset.title || "Skincare worth a look", el.dataset.sub || "Dermatologist-backed Pakistani brands, matched to your skin type.");
        break;
      case "products":
        el.innerHTML = PRODUCTS.map(productCard).join("");
        break;
      case "skin-details":
        el.innerHTML = SKIN_TYPES.map((t) => `
          <article class="type-detail reveal" id="${t.id}">
            <img src="${t.image}" alt="Close-up portrait representing ${t.name.toLowerCase()} skin" loading="lazy">
            <div>
              <h3>${t.name} Skin</h3>
              <p class="lead-sm">${t.short}</p>
              <div class="two-col">
                <div><h4>How to recognise it</h4><ul class="check-list">${t.signs.map((s) => `<li>${s}</li>`).join("")}</ul></div>
                <div><h4>Care focus</h4><ul class="check-list sage">${t.focus.map((s) => `<li>${s}</li>`).join("")}</ul></div>
              </div>
              <a class="text-link" href="remedies.html?type=${t.id}">Remedies for ${t.name.toLowerCase()} skin &rarr;</a>
              ${miniPicks(t.id, t.name)}
            </div>
          </article>`).join("");
        break;
    }
  });
}

/* ---------- 4a. Skin-type filter (remedies & products) ---------- */
function setupFilters() {
  $$(".filter-bar").forEach((bar) => {
    const grid = $(bar.dataset.target);
    if (!grid) return;
    const empty = $(bar.dataset.empty || ".no-results");

    bar.innerHTML = [{ id: "all", name: "All" }, ...SKIN_TYPES]
      .map((t) => `<button type="button" class="chip" data-filter="${t.id}" aria-pressed="false">${t.name}</button>`).join("");

    const apply = (filter) => {
      let shown = 0;
      $$(".card", grid).forEach((card) => {
        const match = filter === "all" || card.dataset.types.split(" ").includes(filter);
        card.hidden = !match;
        if (match) { shown++; card.classList.add("visible"); }
      });
      $$(".chip", bar).forEach((c) => c.setAttribute("aria-pressed", c.dataset.filter === filter));
      if (empty) empty.hidden = shown > 0;
    };

    bar.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (chip) apply(chip.dataset.filter);
    });

    // remedies.html?type=dry pre-selects a filter
    const fromUrl = new URLSearchParams(location.search).get("type");
    apply(SKIN_TYPES.some((t) => t.id === fromUrl) ? fromUrl : "all");
  });
}

/* ---------- 4b. Skin-type quiz ---------- */
function setupQuiz() {
  const form = $("#skin-quiz");
  if (!form) return;
  const result = $("#quiz-result");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const answers = $$("fieldset", form).map((fs) => {
      const checked = $("input:checked", fs);
      return checked ? checked.value : null;
    });
    if (answers.includes(null)) {
      result.innerHTML = `<p class="form-error">Please answer all four questions.</p>`;
      result.hidden = false;
      return;
    }
    const score = {};
    answers.forEach((a) => (score[a] = (score[a] || 0) + 1));
    const best = Object.keys(score).sort((a, b) => score[b] - score[a])[0];
    const t = SKIN_TYPES.find((s) => s.id === best);
    result.innerHTML = `
      <p class="eyebrow">Your likely skin type</p>
      <h3>${t.name} Skin</h3>
      <p>${t.short}</p>
      <div class="btn-row">
        <a class="btn" href="#${t.id}">See care focus</a>
        <a class="btn btn-outline" href="remedies.html?type=${t.id}">Matching remedies</a>
      </div>
      <p class="small muted">This quiz is only a guide. Skin can change with season, age and hormones.</p>`;
    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

/* ---------- 4c. Remedy detail page (remedy.html?id=...) ---------- */
function renderRemedyDetail() {
  const el = $("#remedy-detail");
  if (!el) return;
  const id = new URLSearchParams(location.search).get("id");
  const r = REMEDIES.find((x) => x.id === id) || REMEDIES[0];
  document.title = `${r.name} | Derma Complex`;
  const list = (items) => `<ul class="check-list">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

  el.innerHTML = `
    <div class="detail-hero">
      <img src="${r.image}" alt="${r.name} illustration">
      <div>
        <a class="text-link back" href="remedies.html">&larr; All remedies</a>
        <h1>${r.name}</h1>
        <p class="lead">${r.tagline}</p>
        <p class="small muted">Suitable for:</p>
        ${tags(r.types)}
      </div>
    </div>
    <div class="detail-grid">
      <section class="panel"><h2>Ingredients</h2>${list(r.ingredients)}</section>
      <section class="panel"><h2>How to prepare &amp; use</h2><ol class="steps">${r.steps.map((s) => `<li>${s}</li>`).join("")}</ol></section>
      <section class="panel"><h2>Potential benefits</h2>${list(r.benefits)}</section>
      <section class="panel panel-warn"><h2>Possible reactions</h2>${list(r.risks)}</section>
      <section class="panel"><h2>Long-term use</h2><p>${r.longTerm}</p></section>
      <section class="panel panel-warn"><h2>Precautions</h2>${list(r.precautions)}</section>
    </div>
    <div class="notice">
      <strong>Patch test first.</strong> Apply a small amount behind the ear or on the inner arm and wait 24–48 hours.
      Home remedies do not cure skin conditions. See a dermatologist for anything persistent, painful or worsening.
    </div>
    ${(() => { const pk = PRODUCTS.filter((p) => p.types.some((x) => r.types.includes(x))).slice(0, 3); return pk.length ? `<div class="pair-with"><div class="center"><span class="eyebrow">Partner picks</span><h2>Pair ${r.name} with</h2><p class="lead">Ready-made products for the same skin types.</p></div><div class="grid grid-3">${pk.map(productCard).join("")}</div><p class="small muted center disclosure-line">${MONETIZE.disclosure}</p></div>` : ""; })()}
    <div class="ad-wrap">${adBlock("content")}</div>
    <h2 class="section-title center">More remedies</h2>
    <div class="grid grid-3">${REMEDIES.filter((x) => x.id !== r.id).slice(0, 3).map(remedyCard).join("")}</div>`;
}

/* ---------- 4d. Contact form (front-end validation only) ---------- */
function setupContactForm() {
  const form = $("#contact-form");
  if (!form) return;
  const status = $("#form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    $$("[required]", form).forEach((field) => {
      const ok = field.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()) : field.value.trim() !== "";
      field.classList.toggle("invalid", !ok);
      field.setAttribute("aria-invalid", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      status.textContent = "Please fill in the highlighted fields.";
      status.className = "form-status error";
      return;
    }
    // No server is connected yet: see README to connect a form service.
    status.textContent = `Thank you, ${form.name.value.trim()}! Your message is ready to send. We usually reply within 2–3 working days.`;
    status.className = "form-status success";
    form.reset();
  });
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  buildHeader();
  buildFooter();
  renderCollections();
  renderRemedyDetail();
  initAds();
  setupFilters();
  setupQuiz();
  setupContactForm();
  setupBackToTop();
  setupReveal();

  // Jump to #anchor after cards are built (e.g. skin-types.html#oily)
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(() => target.scrollIntoView({ block: "start" }), 50);
  }
});
