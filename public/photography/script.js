(function () {
  const $ = (id) => document.getElementById(id);
  const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };

  // ---- Site text from photos.js
  document.querySelectorAll('[data-site="name"]').forEach((el) => (el.textContent = SITE.name));
  $("about-text").textContent = SITE.about;
  $("year").textContent = new Date().getFullYear();
  $("email-link").textContent = SITE.email;
  $("email-link").href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Booking enquiry");
  if (SITE.instagram) {
    const handle = SITE.instagram.replace(/^@/, "");
    $("insta-link").href = /^https?:/.test(handle) ? handle : "https://instagram.com/" + handle;
    $("insta-link").textContent = /^https?:/.test(handle) ? "Instagram" : "@" + handle + " on Instagram";
  } else $("insta-link").remove();

  // ---- Opening: the hero photo plus one portrait
  const isCover = (p) => p.category === "Editorial";
  const hero = PHOTOS.find((p) => p.hero) || PHOTOS[0];
  const second = PHOTOS.find((p) => p.feature) || PHOTOS.find((p) => p !== hero && !isCover(p));
  if (hero) { $("hero-a").src = hero.src; $("hero-a").alt = hero.title || ""; }
  if (second) { $("hero-b").src = second.src; $("hero-b").alt = second.title || ""; }
  const aboutPhoto = PHOTOS.find((p) => p.about) || PHOTOS.filter((p) => !isCover(p) && p !== hero && p !== second)[0];
  if (aboutPhoto) { $("about-img").src = aboutPhoto.src; $("about-img").alt = aboutPhoto.title || ""; }
  else $("about-img").remove();

  // ---- Covers (photos in the "Editorial" category)
  const covers = PHOTOS.filter(isCover);
  if (covers.length) {
    covers.forEach((p, i) => {
      const fig = make("figure", "cover");
      const btn = make("button", "cover-open");
      btn.type = "button";
      btn.setAttribute("aria-label", "View " + (p.title || "cover") + " larger");
      const img = make("img"); img.src = p.src; img.alt = p.title || ""; img.loading = "lazy";
      btn.appendChild(img);
      fig.appendChild(btn);
      fig.appendChild(make("figcaption", "", "Issue " + String(i + 1).padStart(2, "0") + ": " + (p.title || "").replace(/\s*\(Cover\)\s*/i, "")));
      btn.onclick = () => openLightbox(covers, i, btn);
      $("covers").appendChild(fig);
    });
  } else $("issues").remove();

  // ---- Filters (covers already have their own section, so the gallery skips them)
  const WORK = covers.length ? PHOTOS.filter((p) => !isCover(p)) : PHOTOS;
  const categories = ["All", ...new Set(WORK.map((p) => p.category).filter(Boolean))];
  let current = "All";
  let visible = WORK;
  const filters = $("filters");
  if (categories.length > 2) {
    categories.forEach((cat) => {
      const b = make("button", "", cat);
      b.type = "button";
      b.setAttribute("aria-pressed", String(cat === current));
      b.onclick = () => {
        current = cat;
        filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        render();
      };
      filters.appendChild(b);
    });
  }

  // ---- Gallery: landscapes take a wide cell, portraits a narrow one
  const gallery = $("gallery");
  function render() {
    visible = current === "All" ? WORK : WORK.filter((p) => p.category === current);
    gallery.innerHTML = "";
    visible.forEach((p, i) => {
      const fig = make("figure", "shot" + (isCover(p) ? " is-cover" : "") + (p.wide ? " wide" : ""));
      const btn = make("button", "shot-open");
      btn.type = "button";
      btn.setAttribute("aria-label", "View " + (p.title || "photo") + " larger");
      const img = make("img");
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = p.title || "";
      const sized = () => {
        if (p.wide === undefined && img.naturalWidth > img.naturalHeight * 1.1) fig.classList.add("wide");
        img.classList.add("loaded");
      };
      img.addEventListener("load", sized);
      img.src = p.src;
      if (img.complete && img.naturalWidth) sized();
      btn.appendChild(img);
      fig.appendChild(btn);
      const cap = make("figcaption");
      cap.appendChild(make("span", "shot-title", p.title || ""));
      if (p.category) cap.appendChild(make("span", "shot-cat", p.category));
      fig.appendChild(cap);
      btn.onclick = () => openLightbox(visible, i, btn);
      gallery.appendChild(fig);
    });
  }
  render();

  // ---- Lightbox (native <dialog>: focus stays inside, Esc closes)
  const lb = $("lightbox");
  let list = [], index = 0, opener = null;
  function show() {
    const p = list[index];
    $("lb-img").src = p.src;
    $("lb-img").alt = p.title || "";
    $("lb-caption").textContent = (p.title || "") + (list.length > 1 ? "   " + (index + 1) + " / " + list.length : "");
    lb.querySelector(".lb-prev").hidden = lb.querySelector(".lb-next").hidden = list.length < 2;
  }
  function openLightbox(items, i, from) {
    list = items; index = i; opener = from; show();
    lb.showModal();
    document.documentElement.classList.add("lb-open");
  }
  function close() { lb.close(); }
  lb.addEventListener("close", () => { document.documentElement.classList.remove("lb-open"); if (opener) opener.focus(); });
  function step(d) { index = (index + d + list.length) % list.length; show(); }
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => step(-1);
  lb.querySelector(".lb-next").onclick = () => step(1);
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  // ---- Header gets a surface once you scroll past the opening
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
