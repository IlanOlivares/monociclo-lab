/* Monociclo Lab: language, media, scroll choreography, films, inquiry form */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // ---------- Translations ----------
  // English lives in the HTML. Spanish lives here. Edit copy in both places.
  const es = {
    "skip": "Saltar al contenido",
    "nav.work": "Fotografía",
    "nav.films": "Películas",
    "nav.studio": "Estudio",
    "nav.inquire": "Contacto",
    "hero.left": "Fotografía",
    "hero.right": "Películas",
    "hero.tag": "Fotografía y video de bodas, dondequiera que se casen.",
    "manifesto": "Fotografiamos y filmamos una boda como una sola producción. Un equipo, una mirada, desde el primer botón hasta la última canción.",
    "day.h": "El día, como sucede",
    "day.p": "No montamos una boda. La seguimos, desde una mañana tranquila hasta la última canción, y guardamos lo que tuvo de verdad.",
    "ch.morning": "La mañana",
    "ch.morning.p": "Las cartas, el vestido en su gancho, la gente que llegó temprano. Las primeras horas guardan más del día de lo que uno espera.",
    "ch.ceremony": "La ceremonia",
    "ch.ceremony.p": "Fotógrafos y videógrafos trabajan con un mismo plan, así nadie estorba en el pasillo y nada se les pide dos veces.",
    "ch.golden": "La hora dorada",
    "ch.golden.p": "Veinte minutos, solo ustedes dos, mientras la luz hace su trabajo.",
    "ch.night": "La noche",
    "ch.night.p": "Los brindis, el primer baile, la pista llenándose. Nos quedamos hasta la última canción.",
    "studio.h": "Un estudio, una mirada",
    "studio.p1": "Monociclo Lab parte de una idea: una boda debe fotografiarse y filmarse por personas que la planean juntas. Cada boda que tomamos se dirige como una sola producción, con fotógrafos y videógrafos trabajando con el mismo itinerario.",
    "studio.p2": "El equipo se ajusta a su día, desde una ceremonia íntima hasta un fin de semana completo de eventos. La edición se hace en casa, así que quien eligió el encuadre está cerca de quien lo termina.",
    "exp.h": "Lo que hacemos",
    "exp.photo.h": "Fotografía",
    "exp.photo.p": "Cobertura de todo el día, desde el arreglo hasta el último baile, entregada en una galería privada en línea con cada archivo listo para imprimir.",
    "exp.film.h": "Video",
    "exp.film.p": "Una película corta para compartir y una versión larga con su ceremonia y brindis completos.",
    "exp.both.h": "Fotografía y video",
    "exp.both.p": "Ambos, de un solo equipo que planea el día en conjunto. Así nos contratan la mayoría de nuestras parejas.",
    "exp.note": "Les enviamos nuestras colecciones y precios cuando nos escriban.",
    "films.marquee": "Películas que suenan como el día",
    "films.h": "Películas",
    "films.p": "Cada película se edita a partir del día completo, conservando los votos, los brindis y el sonido del lugar.",
    "films.play": "Ver película",
    "films.kind": "Avance de boda",
    "viewer.close": "Cerrar",
    "reach.h": "Dondequiera que se casen",
    "reach.marquee": "Haciendas, desiertos, costas, ciudades, viñedos, montañas,",
    "reach.p": "Fotografiamos y filmamos bodas donde sucedan: en Estados Unidos, en México y en el extranjero. El viaje se planea y se cotiza junto con su colección.",
    "foot.world": "Todo el mundo",
    "foot.close": "Cuéntennos de su día",
    "wed.h": "Bodas seleccionadas",
    "proc.h": "Cómo reservar",
    "proc.1.h": "Escríbannos",
    "proc.1.p": "Cuéntennos su fecha y sus planes. Respondemos en un máximo de dos días hábiles.",
    "proc.2.h": "Platiquemos",
    "proc.2.p": "Una llamada para conocer su día y resolver sus dudas.",
    "proc.3.h": "Reserven",
    "proc.3.p": "Un contrato firmado y un anticipo apartan su fecha.",
    "proc.4.h": "Planeemos",
    "proc.4.p": "Armamos el itinerario con ustedes y su organizadora unas semanas antes.",
    "proc.5.h": "Reciban",
    "proc.5.p": "Sus fotografías y su película, listas para guardar y compartir.",
    "inq.h": "Consulten su fecha",
    "inq.p": "Cuéntennos un poco sobre su boda. Respondemos en un máximo de dos días hábiles con disponibilidad y colecciones.",
    "f.names": "Sus nombres",
    "f.email": "Correo electrónico",
    "f.phone": "Teléfono (opcional)",
    "f.date": "Fecha de la boda",
    "f.venue": "Lugar y ubicación",
    "f.service": "Qué les interesa",
    "f.guests": "Número aproximado de invitados",
    "f.budget": "Presupuesto para foto y video",
    "f.budget.0": "Elijan un rango",
    "f.budget.1": "Menos de $4,000 USD",
    "f.budget.2": "$4,000 a $7,000 USD",
    "f.budget.3": "$7,000 a $10,000 USD",
    "f.budget.4": "Más de $10,000 USD",
    "f.budget.5": "Aún no sabemos",
    "f.heard": "¿Cómo supieron de nosotros?",
    "f.msg": "Algo más que debamos saber",
    "f.send": "Enviar solicitud"
  };

  const status = {
    en: {
      sending: "Sending…",
      sent: "Inquiry sent. We'll reply within two business days.",
      missing: "Fill in the highlighted fields to send your inquiry.",
      failed: "Your inquiry didn't send. Try again, or email us at ",
      mail: "Your email app should open with your inquiry ready to send."
    },
    es: {
      sending: "Enviando…",
      sent: "Solicitud enviada. Les respondemos en un máximo de dos días hábiles.",
      missing: "Completen los campos marcados para enviar su solicitud.",
      failed: "Su solicitud no se envió. Intenten de nuevo o escríbannos a ",
      mail: "Su aplicación de correo debería abrirse con la solicitud lista para enviar."
    }
  };

  const en = {};
  $$("[data-i18n]").forEach(el => { en[el.dataset.i18n] = el.textContent; });
  const metaDesc = $('meta[name="description"]');
  const meta = {
    en: { title: document.title, desc: metaDesc.content },
    es: {
      title: "Monociclo Lab | Fotografía y video de bodas",
      desc: "Monociclo Lab es un estudio de fotografía y video de bodas. Un equipo, una mirada, dondequiera que se casen."
    }
  };
  const store = {
    get() { try { return localStorage.getItem("ml-lang"); } catch { return null; } },
    set(v) { try { localStorage.setItem("ml-lang", v); } catch {} }
  };

  function splitWords(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "w"; s.textContent = w;
      el.append(s, i < words.length - 1 ? " " : "");
    });
  }

  let lang = "en";
  let measure = () => {};
  function setLang(next) {
    lang = next === "es" ? "es" : "en";
    const dict = lang === "es" ? es : en;
    $$("[data-i18n]").forEach(el => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    $$("[data-words]").forEach(splitWords);
    $$("[data-rise]").forEach(el => {
      const o = document.createElement("span"), i = document.createElement("span");
      o.className = "rise"; i.textContent = el.textContent; o.append(i);
      el.textContent = ""; el.append(o);
    });
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    metaDesc.content = meta[lang].desc;
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const hidden = $('input[name="language"]');
    if (hidden) hidden.value = lang;
    measure();
  }

  // ---------- Media (listed in media.js) ----------
  const M = window.MEDIA || { images: {}, videos: {} };
  const byKey = M.images, bySrc = {};
  Object.values(byKey).forEach(m => { bySrc[m.src] = m; });
  // Pick the smallest stored copy that is at least w pixels wide
  const imgUrl = (src, w) => {
    const m = bySrc[src];
    const s = m && (m.sizes || []).find(x => x >= w);
    return s ? src.replace(/\.jpg$/, `-${s}.jpg`) : src;
  };
  $$("img[data-img]").forEach(img => {
    const m = byKey[img.dataset.img];
    img.addEventListener("load", () => img.classList.add("is-in"));
    if (!m) return;
    const lead = !!img.closest(".hero");
    if (lead) img.fetchPriority = "high"; else { img.loading = "lazy"; img.decoding = "async"; }
    img.alt = m.alt || "";
    if (m.w && m.sizes && m.sizes.length) {
      img.srcset = [...m.sizes.map(s => `${imgUrl(m.src, s)} ${s}w`), `${m.src} ${m.w}w`].join(", ");
      img.sizes = (lead || img.closest(".shot--wide")) ? "100vw" : img.closest(".strip") ? "(max-width: 820px) 80vw, 55vw" : "(max-width: 820px) 80vw, 45vw";
    }
    img.src = m.src;
  });
  $$("img[data-thumb]").forEach(img => {
    const m = byKey[img.dataset.thumb];
    if (m && !fine) { img.loading = "lazy"; img.alt = ""; img.src = imgUrl(m.src, 300); }
  });
  $$("img[data-poster]").forEach(img => {
    const v = M.videos[img.dataset.poster];
    img.addEventListener("load", () => img.classList.add("is-in"));
    if (v && v.poster) { img.loading = "lazy"; img.src = v.poster; }
  });
  if (!still) document.documentElement.classList.add("anim");

  // ---------- Curtain: hold until the film can play ----------
  const curtain = $(".curtain");
  const ready = () => { document.body.classList.add("is-ready"); if (curtain) curtain.classList.add("is-up"); };
  if (still || !curtain) ready();
  else {
    const hv = $(".hero__video"), t0 = performance.now();
    let done = false;
    const go = () => { if (done) return; done = true; setTimeout(ready, Math.max(0, 800 - (performance.now() - t0))); };
    if (hv) { hv.addEventListener("load", go); hv.addEventListener("error", go); if (hv.complete && hv.naturalWidth) go(); }
    setTimeout(go, 3500);
  }

  // ---------- Wordmark: letters rise once, on load ----------
  const word = $(".hero__word");
  if (word && !still) {
    const text = word.textContent;
    const wordEl = word;
    word.setAttribute("aria-label", text);
    word.textContent = "";
    let i = 0;
    text.split(" ").forEach((w, n, all) => {
      const word = document.createElement("span"); word.className = "wd"; word.setAttribute("aria-hidden", "true");
      [...w].forEach(c => {
        const o = document.createElement("span"); o.className = "ch";
        const s = document.createElement("span"); s.textContent = c; s.style.setProperty("--i", i++);
        o.append(s); word.append(o);
      });
      wordEl.append(word, n < all.length - 1 ? " " : "");
    });
  }

  const params = new URLSearchParams(location.search);
  setLang(params.get("lang") || store.get() || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en"));
  $$(".lang button").forEach(b => b.addEventListener("click", () => { setLang(b.dataset.lang); store.set(lang); }));

  // ---------- Scroll choreography ----------
  let lenis = null;
  if (!still && fine && window.Lenis) {
    lenis = new Lenis({ anchors: true, autoRaf: true, lerp: 0.1 });
  }

  const hero = $(".hero");
  const themed = $$("[data-theme]");
  const strip = $(".strip"), track = $(".strip__track"), view = $(".strip__view");
  const swipe = { matches: false }; // Golden hour is pinned and scroll-driven on every device
  const nav = $(".nav"), act = $("div.act--dark");
  const outer = themed.filter(s => !s.closest(".act--dark"));
  let lastY = scrollY;
  const marquees = $$(".marquee__track");
  const floats = $$("[data-float]");
  const drifts = $$("[data-drift]");
  const shots = $$(".shot img[data-img]").filter(i => !i.closest(".strip"));
  const stripImgs = $$(".strip .shot img");
  let vh = innerHeight, vw = innerWidth, travel = 0;

  measure = () => {
    vh = innerHeight; vw = innerWidth;
    if (strip && track) {
      const pinned = !still && !swipe.matches;
      travel = pinned ? Math.max(0, track.scrollWidth - vw) : 0;
      strip.style.setProperty("--travel", travel + "px");
      if (!pinned) track.style.transform = "";
    }
    frame();
  };

  // Light acts fade in and out; the dark act rises over the page as a hard edge,
  // so the navigation only turns light once that edge reaches it.
  function setTheme() {
    const line = vh * 0.6;
    const a = act ? act.getBoundingClientRect().top : Infinity;
    let theme = a <= line ? "light" : "dark";
    if (a <= 56) theme = "dark";
    else for (const s of outer) {
      const r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) { theme = s.dataset.theme; break; }
    }
    document.body.classList.toggle("is-light", theme === "light");
    document.body.classList.toggle("is-dark", theme !== "light");
  }

  function litWords() {
    $$("[data-words]").forEach(p => {
      const r = p.getBoundingClientRect();
      const prog = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      const ws = p.children, n = Math.round(prog * ws.length);
      for (let i = 0; i < ws.length; i++) ws[i].classList.toggle("is-lit", i < n);
    });
  }

  function frame() {
    setTheme();
    const y = scrollY;
    if (nav) {
      if (y > 300 && y - lastY > 4) nav.classList.add("is-hidden");
      else if (y - lastY < -4 || y <= 300) nav.classList.remove("is-hidden");
      lastY = y;
    }
    if (still) return;

    if (hero) {
      const p = clamp(y / (hero.offsetHeight - vh));
      hero.style.setProperty("--p", (p * p * (3 - 2 * p)).toFixed(4));
    }
    litWords();

    const small = vw <= 820;
    for (const img of shots) {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const p = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1);
      img.style.transform = `translate3d(0, ${(-p * 7.5).toFixed(2)}%, 0)`;
    }
    for (const el of floats) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) continue;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${(p * parseFloat(el.dataset.float) * (small ? 28 : 70)).toFixed(1)}px, 0)`;
    }
    for (const el of drifts) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(${(p * parseFloat(el.dataset.drift) * 9).toFixed(2)}vw, 0, 0)`;
    }
    if (strip && track && !swipe.matches) {
      const r = strip.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      strip.style.setProperty("--sp", p.toFixed(4));
      track.style.transform = `translate3d(${(-p * travel).toFixed(1)}px, 0, 0)`;
      for (const img of stripImgs) img.style.transform = `translate3d(${((p - .5) * 8).toFixed(2)}%, 0, 0)`;
    }
    for (const m of marquees) {
      const unit = m.scrollWidth / 4;
      const x = (y * 0.35) % unit;
      m.style.transform = `translate3d(${(m.dataset.dir === "-1" ? x - unit : -x).toFixed(1)}px, 0, 0)`;
    }
  }

  if (view) view.addEventListener("scroll", () => {
    const max = view.scrollWidth - view.clientWidth;
    if (max > 0) strip.style.setProperty("--sp", (view.scrollLeft / max).toFixed(4));
  }, { passive: true });

  // Entrances: each photograph wipes in once, each chapter title rises once
  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-seen"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    $$(".shot, [data-rise]").forEach(el => io.observe(el));
  } else $$(".shot, [data-rise]").forEach(el => el.classList.add("is-seen"));

  // What we make: a photograph follows the cursor
  const peek = $(".peek");
  if (peek && fine && !still) {
    const pimg = $("img", peek);
    $$("[data-peek]").forEach(li => {
      const m = M.images[li.dataset.peek];
      if (!m) return;
      li.addEventListener("mouseenter", () => { pimg.src = imgUrl(m.src, 700); peek.classList.add("is-on"); });
      li.addEventListener("mouseleave", () => peek.classList.remove("is-on"));
      li.addEventListener("mousemove", e => {
        peek.style.setProperty("--x", Math.min(e.clientX + 32, vw - peek.offsetWidth - 16) + "px");
        peek.style.setProperty("--y", e.clientY + "px");
      }, { passive: true });
    });
  }

  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
  addEventListener("resize", measure);
  addEventListener("load", measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();

  // ---------- Hero film: a muted YouTube teaser fades in over the photograph (desktop only) ----------
  const film = $(".hero__film");
  const saver = navigator.connection && navigator.connection.saveData;
  if (film && film.dataset.yt && !still && fine && innerWidth > 820 && !saver) {
    const start = Number(film.dataset.start) || 0;
    if (film.dataset.aspect) film.style.setProperty("--ar", film.dataset.aspect);
    window.onYouTubeIframeAPIReady = () => {
      const holder = document.createElement("div");
      film.append(holder);
      const player = new YT.Player(holder, {
        host: "https://www.youtube-nocookie.com",
        videoId: film.dataset.yt,
        playerVars: { autoplay: 1, mute: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, iv_load_policy: 3, cc_load_policy: 0, start },
        events: {
          onReady: e => { e.target.mute(); e.target.playVideo(); const f = e.target.getIframe(); f.tabIndex = -1; f.title = ""; },
          onApiChange: e => { try { e.target.unloadModule("captions"); e.target.unloadModule("cc"); } catch {} },
          onStateChange: e => {
            if (e.data === 1) setTimeout(() => film.classList.add("is-on"), 1500);
            if (e.data === 0) { e.target.seekTo(start); e.target.playVideo(); }
          }
        }
      });
      // Loop a little before the end so YouTube's end screen never shows
      setInterval(() => {
        if (!player.getDuration) return;
        const d = player.getDuration(), t = player.getCurrentTime();
        if (d && d - t < 1.5) player.seekTo(start);
      }, 700);
    };
    addEventListener("load", () => {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.append(s);
    });
  }

  // ---------- Films ----------
  const viewer = $(".viewer"), stage = $(".viewer__stage"), cursor = $(".cursor");
  function openFilm(card) {
    const embed = card.dataset.embed;
    const m = M.videos[card.dataset.film];
    stage.textContent = "";
    if (embed) {
      const f = document.createElement("iframe");
      f.src = embed + (embed.includes("?") ? "&" : "?") + "autoplay=1";
      f.allow = "autoplay; fullscreen; picture-in-picture"; f.allowFullscreen = true;
      f.title = $(".film__cap span", card).textContent;
      stage.append(f);
    } else if (m) {
      const v = document.createElement("video");
      v.src = m.full || m.src; v.controls = true; v.autoplay = true; v.playsInline = true;
      stage.append(v);
    } else return;
    viewer.showModal();
    if (lenis) lenis.stop();
    if (cursor) cursor.style.setProperty("--s", 0);
  }
  if (viewer) {
    viewer.addEventListener("close", () => { stage.textContent = ""; if (lenis) lenis.start(); });
    $(".viewer__close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
  }
  $$(".film").forEach(card => {
    const v = $("video", card);
    card.addEventListener("click", () => openFilm(card));
    if (v && !still && "IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && v.querySelector("source")) v.play().then(() => card.classList.add("is-previewing")).catch(() => {});
        else v.pause();
      }, { threshold: 0.35 }).observe(card);
    }
    if (!fine) return;
    card.addEventListener("mouseenter", () => cursor.style.setProperty("--s", 1));
    card.addEventListener("mouseleave", () => cursor.style.setProperty("--s", 0));
  });
  if (cursor && fine) addEventListener("mousemove", e => {
    cursor.style.setProperty("--x", e.clientX + "px"); cursor.style.setProperty("--y", e.clientY + "px");
  }, { passive: true });

  // ---------- Inquiry form ----------
  const form = $(".form");
  if (form) {
    const out = $(".form__status", form);
    const say = (msg, err) => { out.textContent = msg; out.classList.toggle("is-error", !!err); };
    form.addEventListener("input", e => { if (e.target.checkValidity && e.target.checkValidity()) e.target.removeAttribute("aria-invalid"); });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const t = status[lang];
      let firstBad = null;
      $$("[required]", form).forEach(f => {
        if (f.checkValidity()) f.removeAttribute("aria-invalid");
        else { f.setAttribute("aria-invalid", "true"); firstBad = firstBad || f; }
      });
      if (firstBad) { say(t.missing, true); firstBad.focus(); return; }
      if (form._gotcha && form._gotcha.value) return;

      const data = new FormData(form);
      const endpoint = form.dataset.endpoint, email = form.dataset.email;
      if (!endpoint) {
        const lines = [];
        for (const [k, v] of data.entries()) if (k !== "_gotcha" && v) lines.push(`${k}: ${v}`);
        const subject = `Wedding inquiry: ${data.get("names")} (${data.get("date")})`;
        location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
        say(t.mail);
        return;
      }
      const btn = $('button[type="submit"]', form);
      btn.disabled = true; say(t.sending);
      try {
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); say(t.sent);
      } catch {
        say(t.failed + email + ".", true);
      } finally { btn.disabled = false; }
    });
  }

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
