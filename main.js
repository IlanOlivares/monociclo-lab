/* Monociclo Lab: language, wheel, films, inquiry form */
(() => {
  // ---------- Translations ----------
  // English lives in the HTML. Spanish lives here. Edit copy in both places.
  const es = {
    "skip": "Saltar al contenido",
    "nav.work": "Bodas",
    "nav.films": "Películas",
    "nav.experience": "Servicios",
    "nav.about": "Nosotros",
    "nav.inquire": "Contacto",
    "hero.tagline": "Fotografía y video de bodas en El Paso, Ciudad Juárez y dondequiera que se casen.",
    "hero.cta": "Consulten su fecha",
    "intro": "Un estudio de fotografía y video de bodas que trabaja de los dos lados de la frontera. Un solo equipo dirige sus fotografías y su película, para que cuenten la misma historia.",
    "work.h": "Bodas recientes",
    "films.h": "Películas",
    "films.p": "Cada película se edita a partir del día completo, conservando los votos, los brindis y el sonido del lugar.",
    "films.play": "Ver película",
    "exp.h": "Lo que hacemos",
    "exp.photo.h": "Fotografía",
    "exp.photo.p": "Cobertura de todo el día, desde el arreglo hasta el último baile, entregada en una galería privada en línea con cada archivo listo para imprimir.",
    "exp.film.h": "Video",
    "exp.film.p": "Una película corta para compartir y una versión larga con su ceremonia y brindis completos.",
    "exp.both.h": "Fotografía y video",
    "exp.both.p": "Ambos, de un solo equipo que planea el día en conjunto. Así nos contratan la mayoría de nuestras parejas.",
    "exp.note": "Les enviamos nuestras colecciones y precios cuando nos escriban.",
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
    "region.h": "De los dos lados de la frontera",
    "region.p": "Estamos en El Paso y trabajamos igual de seguido en Ciudad Juárez, así que una boda que cruza el puente no es ningún problema. Fuera de la región, viajamos. El costo de viaje se cotiza junto con su colección.",
    "about.h": "El estudio",
    "about.p1": "Monociclo Lab nació en El Paso con una idea: una boda debe fotografiarse y filmarse por personas que la planean juntas. Cada boda que tomamos se dirige como una sola producción, con fotógrafos y videógrafos trabajando con el mismo itinerario y la misma mirada.",
    "about.p2": "El equipo se ajusta a su día, desde una ceremonia íntima hasta un fin de semana de eventos para trescientos invitados. La edición se hace en casa, así que quien eligió el encuadre está cerca de quien lo termina.",
    "about.founders": "Fundado por Ilan Olivares y Aldo [Apellido], quienes dirigen cada boda.",
    "quote": "[Una o dos frases de una pareja con la que hayan trabajado.]",
    "quote.by": "[Nombres de la pareja, lugar]",
    "inq.h": "Consulten su fecha",
    "inq.p": "Cuéntennos un poco sobre su boda. Respondemos en un máximo de dos días hábiles con disponibilidad y colecciones.",
    "f.names": "Sus nombres",
    "f.email": "Correo electrónico",
    "f.phone": "Teléfono (opcional)",
    "f.date": "Fecha de la boda",
    "f.venue": "Lugar o ciudad",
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
    "f.send": "Enviar solicitud",
    "foot.based": "El Paso, Texas"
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
  document.querySelectorAll("[data-i18n]").forEach(el => { en[el.dataset.i18n] = el.textContent; });
  const meta = {
    en: { title: document.title, desc: document.querySelector('meta[name="description"]').content },
    es: {
      title: "Monociclo Lab | Fotografía y video de bodas en El Paso y Ciudad Juárez",
      desc: "Monociclo Lab es un estudio de fotografía y video de bodas en El Paso, Texas, y Ciudad Juárez, Chihuahua. Disponibles para viajar."
    }
  };

  const store = {
    get() { try { return localStorage.getItem("ml-lang"); } catch { return null; } },
    set(v) { try { localStorage.setItem("ml-lang", v); } catch {} }
  };

  let lang = "en";
  function setLang(next) {
    lang = next === "es" ? "es" : "en";
    const dict = lang === "es" ? es : en;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]').content = meta[lang].desc;
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const hidden = document.querySelector('input[name="language"]');
    if (hidden) hidden.value = lang;
  }

  const params = new URLSearchParams(location.search);
  const initial = params.get("lang") || store.get() || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en");
  setLang(initial);
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { setLang(b.dataset.lang); store.set(lang); }));

  // ---------- The wheel: the ring turns as you scroll ----------
  const ring = document.querySelector(".wheel__ring");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const heroVid = document.querySelector(".wheel video");
  if (heroVid && still.matches) { heroVid.removeAttribute("autoplay"); heroVid.pause(); }
  if (ring && !still.matches) {
    let ticking = false;
    const turn = () => { ring.style.setProperty("--turn", (window.scrollY * 0.12) + "deg"); ticking = false; };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(turn); } }, { passive: true });
  }

  // ---------- Films: load the player only when asked ----------
  document.querySelectorAll(".film").forEach(film => {
    const btn = film.querySelector(".film__play");
    btn.addEventListener("click", () => {
      const src = film.dataset.embed;
      if (!src) { btn.blur(); return; }
      const frame = document.createElement("iframe");
      frame.src = src + (src.includes("?") ? "&" : "?") + "autoplay=1";
      frame.title = film.querySelector(".film__cap")?.textContent || "Wedding film";
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      film.querySelector(".ph, img")?.replaceWith(frame);
      btn.remove();
    });
  });

  // ---------- Inquiry form ----------
  const form = document.querySelector(".form");
  if (form) {
    const out = form.querySelector(".form__status");
    const say = (msg, err) => { out.textContent = msg; out.classList.toggle("is-error", !!err); };

    form.addEventListener("input", e => { if (e.target.checkValidity && e.target.checkValidity()) e.target.removeAttribute("aria-invalid"); });

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const t = status[lang];
      let firstBad = null;
      form.querySelectorAll("[required]").forEach(f => {
        const ok = f.checkValidity();
        if (ok) f.removeAttribute("aria-invalid");
        else { f.setAttribute("aria-invalid", "true"); firstBad = firstBad || f; }
      });
      if (firstBad) { say(t.missing, true); firstBad.focus(); return; }
      if (form._gotcha && form._gotcha.value) return;

      const data = new FormData(form);
      const endpoint = form.dataset.endpoint;
      const email = form.dataset.email;

      if (!endpoint) {
        const lines = [];
        for (const [k, v] of data.entries()) if (k !== "_gotcha" && v) lines.push(`${k}: ${v}`);
        const subject = `Wedding inquiry: ${data.get("names")} (${data.get("date")})`;
        location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
        say(t.mail);
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; say(t.sending);
      try {
        const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); say(t.sent);
      } catch {
        say(t.failed + email + ".", true);
      } finally {
        btn.disabled = false;
      }
    });
  }

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
