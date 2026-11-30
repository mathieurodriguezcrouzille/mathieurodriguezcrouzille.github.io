(() => {
  "use strict";

  const S = window.SITE;

  /* ---------- Libellés d'interface ---------- */
  const UI = {
    fr: {
      skip: "Aller au contenu", menu: "Menu",
      about: "À propos", strengths: "Points forts", ikigai: "Mon Ikigai", skills: "Compétences",
      experience: "Expériences", education: "Formation", thesis: "Mémoire",
      involvement: "Engagements", pastInvolvement: "Engagements passés", call: "Appeler", more: "Langues & centres d'intérêt",
      languages: "Langues", interests: "Centres d'intérêt", contact: "Contact",
      ikigaiLead: "Ce qui me motive, ce que je sais faire, ce dont le monde a besoin et ce pour quoi je peux être rémunéré : leur point de rencontre guide mes choix.",
      expandAll: "Tout déplier", collapseAll: "Tout replier", details: "Voir le détail",
      present: "aujourd'hui", email: "Me contacter",
      readThesis: "Lire le mémoire (PDF)", abstract: "Résumé et plan", outline: "Plan",
      supervisor: "Direction", grade: "Note", pages: "Pages", language: "Langue",
      contactTitle: "Échangeons.",
      contactText: "Stage, alternance, projet ou simple échange : je réponds volontiers.",
      footer: "Penser autrement, construire autrement.",
      months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
      figures: [
        ["2", "masters en cours,", "finance et gouvernance européenne"],
        ["4", "secteurs explorés :", "banque, import-export, communication, conseil"],
        ["4", "associations étudiantes :", "trésorerie et partenariats"],
        ["7", "ans de voile", "en compétition"]
      ]
    },
    en: {
      skip: "Skip to content", menu: "Menu",
      about: "About", strengths: "Key strengths", ikigai: "My Ikigai", skills: "Skills",
      experience: "Experience", education: "Education", thesis: "Thesis",
      involvement: "Involvement", pastInvolvement: "Past involvement", call: "Call", more: "Languages & interests",
      languages: "Languages", interests: "Interests", contact: "Contact",
      ikigaiLead: "What drives me, what I am good at, what the world needs and what I can be paid for: where they meet guides my choices.",
      expandAll: "Expand all", collapseAll: "Collapse all", details: "Show details",
      present: "present", email: "Get in touch",
      readThesis: "Read the thesis (PDF)", abstract: "Abstract & outline", outline: "Outline",
      supervisor: "Supervisor", grade: "Grade", pages: "Pages", language: "Language",
      contactTitle: "Let's talk.",
      contactText: "Internship, work-study, project or just a conversation: I'm happy to hear from you.",
      footer: "Think differently, build differently.",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      figures: [
        ["2", "master's degrees", "in finance and European governance"],
        ["4", "sectors explored:", "banking, import-export, communications, consulting"],
        ["4", "student associations:", "treasury and partnerships"],
        ["7", "years of", "competitive sailing"]
      ]
    }
  };

  const NAV = ["about", "ikigai", "experience", "education", "memoire", "involvement", "contact"];
  const NAV_LABEL = { memoire: "thesis" };

  let lang = initialLang();

  /* ---------- Outils ---------- */
  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "fr" || q === "en") return q;
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) { /* stockage indisponible */ }
    return (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.fr) : v);
  const u = (key) => UI[lang][key];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function fmtDate(ym) {
    if (!ym) return u("present");
    const [y, m] = String(ym).split("-");
    return m ? `${u("months")[Number(m) - 1]} ${y}` : y;
  }
  function fmtRange(a, b) {
    if (a && a === b) return fmtDate(a);
    return `${fmtDate(a)} – ${fmtDate(b)}`;
  }

  const icon = {
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-8m0 3.5a3 3 0 0 1 6 0v4.5"/><rect x="2.5" y="2.5" width="19" height="19" rx="4"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
  };

  function btn(href, label, ic, variant = "", opts = {}) {
    const external = /^https?:/.test(href);
    return `<a class="btn ${variant}" href="${esc(href)}"${opts.download ? " download" : ""}${external ? ' target="_blank" rel="noopener"' : ""}>${icon[ic]}<span>${esc(label)}</span></a>`;
  }

  const tagList = (tags) => {
    const list = t(tags) || [];
    return list.length ? `<p class="tags">${list.map((x) => `<span>${esc(x)}</span>`).join("")}</p>` : "";
  };

  function setVisible(id, visible) {
    const el = $(id);
    if (el) el.hidden = !visible;
    document.querySelector(`.nav a[href="#${id}"]`)?.toggleAttribute("hidden", !visible);
  }

  /* ---------- Parcours (encadrés déroulants) ---------- */
  function renderEntries(list) {
    return list.map((e) => {
      const details = t(e.details) || [];
      const tags = t(e.tags) || [];
      const head = `
        <div class="entry-head">
          <div class="entry-title">
            <h3>${esc(t(e.role))}</h3>
            <p class="org">${esc(t(e.org))}${e.place ? `<span> · ${esc(t(e.place))}</span>` : ""}</p>
          </div>
          <p class="dates">${esc(fmtRange(e.start, e.end))}${e.end === null ? '<i class="live" aria-hidden="true"></i>' : ""}</p>
        </div>
        ${e.summary ? `<p class="summary">${esc(t(e.summary))}</p>` : ""}`;
      if (!details.length && !tags.length) return `<article class="entry">${head}</article>`;
      return `
        <details class="entry">
          <summary>${head}<span class="more-hint">${u("details")}<span class="chev" aria-hidden="true"></span></span></summary>
          <div class="entry-body">
            ${details.length ? `<ul>${details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
            ${tagList(e.tags)}
          </div>
        </details>`;
    }).join("");
  }

  /* ---------- Mémoire ---------- */
  function renderThesis(th) {
    const grade = t(th.grade);
    const meta = [
      th.supervisor && [u("supervisor"), th.supervisor],
      th.pages && [u("pages"), th.pages],
      th.language && [u("language"), t(th.language)],
      grade && [u("grade"), grade]
    ].filter(Boolean);
    const outline = t(th.outline) || [];
    return `
      <article class="thesis">
        <div class="thesis-cover" aria-hidden="true">
          <span class="thesis-cover-kicker">${esc(th.institution)}</span>
          <span class="thesis-cover-title">${esc(t(th.title))}</span>
          <span class="thesis-cover-year">${esc(th.year)}</span>
        </div>
        <div class="thesis-main">
          <p class="eyebrow">${esc(t(th.degree))} · ${esc(th.institution)} · ${esc(th.year)}</p>
          <h3>${esc(t(th.title))}</h3>
          ${th.subtitle ? `<p class="thesis-sub">${esc(t(th.subtitle))}</p>` : ""}
          <dl class="thesis-meta">${meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          <details class="abstract">
            <summary>${u("abstract")}<span class="chev" aria-hidden="true"></span></summary>
            <p>${esc(t(th.abstract))}</p>
            ${outline.length ? `<p class="outline-title">${u("outline")}</p><ol class="outline">${outline.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>` : ""}
          </details>
          ${tagList(th.keywords)}
          <div class="actions">${btn(th.pdf, u("readThesis"), "doc", "btn-accent")}</div>
        </div>
      </article>`;
  }

  /* ---------- Ikigai ---------- */
  function wrapLabel(text, max = 15) {
    const words = text.split(" ");
    const lines = [""];
    words.forEach((w) => {
      const cur = lines[lines.length - 1];
      if (cur && (cur + " " + w).length > max) lines.push(w);
      else lines[lines.length - 1] = cur ? `${cur} ${w}` : w;
    });
    return lines;
  }

  function svgText(lines, x, y, cls, lh = 17) {
    const start = y - ((lines.length - 1) * lh) / 2;
    return `<text class="${cls}" x="${x}" text-anchor="middle">${lines.map((l, i) =>
      `<tspan x="${x}" y="${start + i * lh}">${esc(l)}</tspan>`).join("")}</text>`;
  }

  function renderIkigai(ik) {
    const pos = {
      love:  { cx: 300, cy: 200, lx: 300, ly: 92 },
      good:  { cx: 200, cy: 300, lx: 98,  ly: 300 },
      world: { cx: 400, cy: 300, lx: 502, ly: 300 },
      paid:  { cx: 300, cy: 400, lx: 300, ly: 508 }
    };
    const ov = { passion: [222, 222], mission: [378, 222], profession: [222, 378], vocation: [378, 378] };

    const circles = ik.circles.map((c) => {
      const p = pos[c.key];
      return `<g class="ik-c ik-${c.key}" data-key="${c.key}">
        <circle cx="${p.cx}" cy="${p.cy}" r="150"/>
        ${svgText(wrapLabel(t(c.label), 14), p.lx, p.ly, "ik-label")}
      </g>`;
    }).join("");
    const overlaps = ik.overlaps.map((o) => {
      const [x, y] = ov[o.key];
      return svgText([t(o.label)], x, y + 4, "ik-ov");
    }).join("");
    const center = t(ik.center);
    const svg = `
      <svg class="ik-svg" viewBox="40 40 520 520" role="img" aria-label="Ikigai : ${esc(center.join(" "))}">
        ${circles}
        ${overlaps}
        <circle class="ik-core" cx="300" cy="300" r="56"/>
        ${svgText(center, 300, 300, "ik-center", 19)}
      </svg>`;

    const lists = ik.circles.map((c) => `
      <div class="ik-card ik-${c.key}" data-key="${c.key}" tabindex="0">
        <h3><i aria-hidden="true"></i>${esc(t(c.label))}</h3>
        <p>${(t(c.items) || []).map(esc).join(" · ")}</p>
      </div>`).join("");

    const ovList = ik.overlaps.map((o) => `
      <div class="ik-ov-card">
        <h4>${esc(t(o.label))}</h4>
        <p>${(t(o.items) || []).map(esc).join(" · ")}</p>
      </div>`).join("");

    return `
      <div class="ik-top">
        <div class="ik-figure">${svg}</div>
        <div class="ik-cards">${lists}</div>
      </div>
      <div class="ik-overlaps">${ovList}</div>`;
  }

  /* ---------- Rendu principal ---------- */
  function render() {
    const p = S.profile;
    document.documentElement.lang = lang;
    document.title = `${p.name} — ${t(p.headline)}`;

    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = u(el.dataset.i18n); });
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    $("mono").textContent = p.monogram;
    $("brand").textContent = p.name;
    $("nav").innerHTML = NAV.map((id) =>
      `<a href="#${id}"${id === "memoire" ? ' class="nav-highlight"' : ""}>${u(NAV_LABEL[id] || id)}</a>`).join("");

    /* En-tête */
    // Le nom de famille ne doit jamais être coupé au niveau du « -- »
    const [first, ...rest] = p.name.split(" ");
    $("name").innerHTML = `${esc(first)} <span class="nowrap">${esc(rest.join(" "))}</span>`;
    const tg = t(p.tagline);
    $("tagline").innerHTML = `<span>${esc(tg[0])} <em>${esc(tg[1])}</em></span><span>${esc(tg[2])} <em>${esc(tg[3])}</em></span>`;
    $("headline").textContent = t(p.headline);
    $("intro").textContent = t(p.intro);
    const photo = $("photo");
    if (p.photo) { photo.src = p.photo; photo.alt = p.name; } else photo.closest("figure").hidden = true;
    $("location").innerHTML = p.location ? `${icon.pin}<span>${esc(t(p.location))}</span>` : "";

    const cv = t(p.cv);
    $("actions").innerHTML = [
      S.thesis && btn("#memoire", u("thesis"), "doc", "btn-accent"),
      cv && btn(cv, t(p.cvLabel), "download", "btn-light", { download: true }),
      p.linkedin && btn(p.linkedin, "LinkedIn", "linkedin", "btn-ghost")
    ].filter(Boolean).join("");

    /* Chiffres clés */
    $("figures").innerHTML = u("figures").map(([n, a, b]) =>
      `<div class="figure"><span class="figure-n">${n}</span><span class="figure-t"><strong>${esc(a)}</strong> ${esc(b)}</span></div>`).join("");

    /* Sections */
    $("about-body").innerHTML = (t(S.about) || []).map((x) => `<p>${esc(x)}</p>`).join("");

    $("strengths-body").innerHTML = (S.strengths || []).map((s, i) => `
      <article class="card strength">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(t(s.title))}</h3>
        <p>${esc(t(s.text))}</p>
      </article>`).join("");

    $("ikigai-body").innerHTML = S.ikigai ? renderIkigai(S.ikigai) : "";

    $("skills-body").innerHTML = (S.skills || []).map((g) => `
      <div class="skill-group">
        <h3>${esc(t(g.category))}</h3>
        <ul class="chips">${(t(g.items) || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>`).join("");

    $("experience-body").innerHTML = renderEntries(S.experience || []);
    $("education-body").innerHTML = renderEntries(S.education || []);
    $("thesis-body").innerHTML = S.thesis ? renderThesis(S.thesis) : "";

    const invCard = (x) => `
      <article class="card involvement${x.past ? " past" : ""}">
        <p class="inv-org">${esc(t(x.org))}</p>
        <h3>${esc(t(x.role))}</h3>
        ${x.text ? `<p>${esc(t(x.text))}</p>` : ""}
      </article>`;
    const inv = S.involvement || [];
    const current = inv.filter((x) => !x.past), past = inv.filter((x) => x.past);
    $("involvement-body").innerHTML = current.map(invCard).join("");
    $("involvement-past").innerHTML = past.length
      ? `<h3 class="sub">${u("pastInvolvement")}</h3><div class="cards cards-2">${past.map(invCard).join("")}</div>` : "";

    $("languages-body").innerHTML = (S.languages || []).map((l) =>
      `<li><strong>${esc(t(l.name))}</strong><span>${esc(t(l.level))}</span></li>`).join("");
    $("interests-body").innerHTML = (S.interests || []).map((l) =>
      `<li><strong>${esc(t(l.title))}</strong><span>${esc(t(l.text))}</span></li>`).join("");

    $("contact-actions").innerHTML = [
      p.email && btn(`mailto:${p.email}`, u("email"), "mail", "btn-accent"),
      p.phone && btn(`tel:${p.phoneIntl || p.phone.replace(/\s/g, "")}`, p.phone, "phone", "btn-ghost"),
      p.linkedin && btn(p.linkedin, "LinkedIn", "linkedin", "btn-ghost")
    ].filter(Boolean).join("");

    $("footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(p.name)}</span><span class="footer-motto">${esc(u("footer"))}</span>`;

    setVisible("strengths", !!S.strengths?.length);
    setVisible("ikigai", !!S.ikigai);
    setVisible("memoire", !!S.thesis);
    setVisible("involvement", !!S.involvement?.length);

    document.querySelectorAll(".toggle-all").forEach(syncToggle);
    observeReveal();
  }

  /* ---------- Interactions ---------- */
  function syncToggle(b) {
    const items = [...$(b.dataset.target).querySelectorAll("details")];
    b.hidden = items.length === 0;
    const allOpen = items.length > 0 && items.every((d) => d.open);
    b.textContent = u(allOpen ? "collapseAll" : "expandAll");
    b.setAttribute("aria-expanded", String(allOpen));
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem("lang", lang); } catch (_) { /* ignoré */ }
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    render();
  }

  const menuBtn = $("menu-btn");
  const closeMenu = () => { document.body.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false"); };

  document.addEventListener("click", (e) => {
    const lb = e.target.closest(".lang button");
    if (lb) return setLang(lb.dataset.lang);

    if (e.target.closest("#menu-btn")) {
      const open = document.body.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", String(open));
      return;
    }
    if (e.target.closest(".nav a")) closeMenu();

    const tb = e.target.closest(".toggle-all");
    if (tb) {
      const items = [...$(tb.dataset.target).querySelectorAll("details")];
      const open = !items.every((d) => d.open);
      items.forEach((d) => { d.open = open; });
      syncToggle(tb);
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  document.addEventListener("toggle", (e) => {
    const block = e.target.closest?.(".timeline");
    const b = block && document.querySelector(`.toggle-all[data-target="${block.id}"]`);
    if (b) syncToggle(b);
  }, true);

  // Ikigai : survol d'une carte = mise en avant du cercle correspondant
  ["mouseover", "focusin"].forEach((ev) => document.addEventListener(ev, (e) => {
    const card = e.target.closest?.(".ik-card");
    const root = $("ikigai-body");
    if (!root) return;
    root.dataset.focus = card ? card.dataset.key : "";
  }));

  // Apparition progressive au défilement (désactivée si mouvement réduit)
  let io;
  function observeReveal() {
    const els = document.querySelectorAll(".block, .figure");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    io?.disconnect();
    io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => { if (!el.classList.contains("in")) { el.classList.add("reveal"); io.observe(el); } });
  }

  // Impression : tout afficher et tout déplier
  window.addEventListener("beforeprint", () => {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    document.querySelectorAll("details").forEach((d) => { d.open = true; });
  });

  render();
})();
