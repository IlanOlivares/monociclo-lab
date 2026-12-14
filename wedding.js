/* Monociclo Lab: a single wedding gallery. The wedding is chosen by ?w=<slug> and read from weddings.js. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const all = window.WEDDINGS || [];
  const params = new URLSearchParams(location.search);
  const idx = Math.max(0, all.findIndex(w => w.slug === params.get("w")));
  const wed = all[idx];
  if (!wed) { location.replace("index.html#weddings"); return; }
  const next = all[(idx + 1) % all.length];

  const text = {
    en: { skip: "Skip to content", all: "All weddings", films: "Films", inquire: "Inquire", next: "Next wedding", close: "Tell us about your day", world: "Worldwide", shut: "Close", prev: "Previous", fwd: "Next", count: n => `${n} photographs`, alt: (n, i) => `${n}, photograph ${i}`, title: n => `${n} | Monociclo Lab` },
    es: { skip: "Saltar al contenido", all: "Todas las bodas", films: "Películas", inquire: "Contacto", next: "Siguiente boda", close: "Cuéntennos de su día", world: "Todo el mundo", shut: "Cerrar", prev: "Anterior", fwd: "Siguiente", count: n => `${n} fotografías`, alt: (n, i) => `${n}, fotografía ${i}`, title: n => `${n} | Monociclo Lab` }
  };
  const store = {
    get() { try { return localStorage.getItem("ml-lang"); } catch { return null; } },
    set(v) { try { localStorage.setItem("ml-lang", v); } catch {} }
  };
  let lang = "en";
  const src = (i, small) => `assets/weddings/${wed.slug}/${String(i + 1).padStart(2, "0")}${small ? "-sm" : ""}.jpg`;

  function setLang(v) {
    lang = v === "es" ? "es" : "en";
    const t = text[lang];
    $$("[data-t]").forEach(el => { el.textContent = t[el.dataset.t]; });
    document.documentElement.lang = lang;
    document.title = t.title(wed.name);
    $("#gal-count").textContent = t.count(wed.photos.length);
    $$(".gal .shot img").forEach((img, i) => { img.alt = t.alt(wed.name, i + 1); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$('a[href^="index.html"]').forEach(a => { const u = new URL(a.getAttribute("href"), location.href); u.searchParams.set("lang", lang); a.href = u.pathname.split("/").pop() + u.search + u.hash; });
  }

  // Title, with the same masked rise as the chapter titles
  const title = $("#gal-title");
  const o = document.createElement("span"), inner = document.createElement("span");
  o.className = "rise"; inner.textContent = wed.name; o.append(inner); title.append(o);
  const nextLink = $("#gal-next");
  nextLink.textContent = next.name; nextLink.href = `wedding.html?w=${next.slug}`;

  // Layout: an editorial rhythm of full-width frames, pairs and offset singles
  const gal = $("#gal");
  const cycle = ["full", "pair", "left", "pair", "right", "pair", "center"];
  let i = 0, step = 0;
  const shot = n => {
    const [w, h] = wed.photos[n];
    const b = document.createElement("button");
    b.type = "button"; b.className = "shot"; b.dataset.n = n;
    b.style.aspectRatio = `${w} / ${h}`; b.style.flex = `${(w / h).toFixed(4)} 1 0`;
    const img = document.createElement("img");
    img.loading = n < 2 ? "eager" : "lazy"; img.decoding = "async";
    img.srcset = `${src(n, true)} ${w >= h ? 700 : 560}w, ${src(n)} ${w}w`;
    img.sizes = "(max-width: 820px) 92vw, 60vw";
    img.src = src(n);
    img.addEventListener("load", () => img.classList.add("is-in"));
    b.append(img);
    return b;
  };
  while (i < wed.photos.length) {
    let kind = cycle[step++ % cycle.length];
    const portrait = n => wed.photos[n] && wed.photos[n][1] > wed.photos[n][0];
    const left = wed.photos.length - i;
    if (portrait(i) || portrait(i + 1)) kind = left >= 2 ? "pair" : "center";
    if (kind === "pair" && left < 2) kind = "full";
    const row = document.createElement("div");
    row.className = `gal__row gal__row--${kind}`;
    row.append(shot(i++));
    if (kind === "pair") row.append(shot(i++));
    gal.append(row);
  }

  setLang(params.get("lang") || store.get() || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en"));
  $$(".lang button").forEach(b => b.addEventListener("click", () => { setLang(b.dataset.lang); store.set(lang); }));

  // Motion: smooth scroll, entrances, hiding navigation
  let lenis = null;
  if (!still) document.documentElement.classList.add("anim");
  if (!still && fine && window.Lenis) lenis = new Lenis({ anchors: true, autoRaf: true, lerp: 0.1 });
  const seen = $$(".shot, [data-rise]");
  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-seen"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    seen.forEach(el => io.observe(el));
  } else seen.forEach(el => el.classList.add("is-seen"));

  const nav = $(".nav"), foot = $(".foot");
  let lastY = scrollY, ticking = false;
  const frame = () => {
    const y = scrollY;
    if (y > 300 && y - lastY > 4) nav.classList.add("is-hidden");
    else if (y - lastY < -4 || y <= 300) nav.classList.remove("is-hidden");
    lastY = y;
    const dark = foot.getBoundingClientRect().top <= 56;
    document.body.classList.toggle("is-dark", dark);
    document.body.classList.toggle("is-light", !dark);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });

  // Viewer: one photograph at a time, with arrow keys
  const viewer = $(".viewer"), stage = $(".viewer__stage"), count = $(".viewer__count");
  let at = 0;
  const show = n => {
    at = (n + wed.photos.length) % wed.photos.length;
    const img = document.createElement("img");
    img.src = src(at); img.alt = text[lang].alt(wed.name, at + 1);
    stage.textContent = ""; stage.append(img);
    count.textContent = `${at + 1} / ${wed.photos.length}`;
  };
  gal.addEventListener("click", e => {
    const b = e.target.closest(".shot");
    if (!b) return;
    show(Number(b.dataset.n)); viewer.showModal(); if (lenis) lenis.stop();
  });
  $(".viewer__prev").addEventListener("click", () => show(at - 1));
  $(".viewer__next").addEventListener("click", () => show(at + 1));
  $(".viewer__close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", e => { if (e.target === viewer || e.target === stage) viewer.close(); });
  viewer.addEventListener("close", () => { stage.textContent = ""; if (lenis) lenis.start(); });
  viewer.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
