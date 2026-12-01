(() => {
  "use strict";

  const S = window.SITE;

  /* ---------- Libellés d'interface ---------- */
  const UI = {
    fr: {
      skip: "Aller au contenu", menu: "Menu",
      masters: "Double cursus", sectors: "Secteurs professionnels explorés", today: "Aujourd'hui",
      sectorsLead: "Quatre univers, quatre façons de voir l'entreprise.",
      ikigaiCenter: "Au croisement : négociation et politique", ikigaiOpen: "Déployer", ikigaiClose: "Replier",
      seeExp: "Voir l'expérience",
      about: "À propos", strengths: "Points forts", education: "Formation",
      experience: "Expériences", skills: "Compétences", ikigai: "Mon Ikigai",
      thesis: "Mémoire", involvement: "Engagements", pastInvolvement: "Engagements passés",
      more: "Centres d'intérêt", languages: "Langues", interests: "Centres d'intérêt",
      contact: "Contact", call: "Appeler",
      ikigaiLead: "Ce que j'aime, ce que je sais faire, ce dont le monde a besoin et ce pour quoi je peux être payé. C'est à leur croisement que je construis mon projet.",
      expandAll: "Tout déplier", collapseAll: "Tout replier",
      present: "aujourd'hui", email: "Me contacter",
      readThesis: "Lire le mémoire (PDF)", abstract: "Résumé et plan", outline: "Plan",
      supervisor: "Direction", grade: "Note", pages: "Pages", language: "Langue",
      graduation: "Diplôme prévu en",
      contactTitle: "Échangeons.",
      contactText: "Stage, alternance, projet ou simple échange, je réponds volontiers.",
      footer: "Penser autrement. Construire différemment.",
      months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
      monthsLong: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]
    },
    en: {
      skip: "Skip to content", menu: "Menu",
      masters: "Dual degree", sectors: "Professional sectors explored", today: "Today",
      sectorsLead: "Four worlds, four ways of looking at business.",
      ikigaiCenter: "Where they meet: negotiation and politics", ikigaiOpen: "Expand", ikigaiClose: "Collapse",
      seeExp: "See the experience",
      about: "About", strengths: "Key strengths", education: "Education",
      experience: "Experience", skills: "Skills", ikigai: "My Ikigai",
      thesis: "Thesis", involvement: "Involvement", pastInvolvement: "Past involvement",
      more: "Interests", languages: "Languages", interests: "Interests",
      contact: "Contact", call: "Call",
      ikigaiLead: "What I love, what I am good at, what the world needs and what I can be paid for. My plans take shape where these four meet.",
      expandAll: "Expand all", collapseAll: "Collapse all",
      present: "present", email: "Get in touch",
      readThesis: "Read the thesis (PDF)", abstract: "Abstract & outline", outline: "Outline",
      supervisor: "Supervisor", grade: "Grade", pages: "Pages", language: "Language",
      graduation: "Expected graduation",
      contactTitle: "Let's talk.",
      contactText: "Internship, work-study, project or just a conversation, I'm happy to hear from you.",
      footer: "Think differently. Build another way.",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      monthsLong: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    }
  };

  // Ordre de la navigation = ordre des sections sur la page
  const NAV = ["about", "education", "experience", "ikigai", "memoire", "involvement", "contact"];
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
  const fmtRange = (a, b) => (a && a === b ? fmtDate(a) : `${fmtDate(a)} – ${fmtDate(b)}`);
  const toDate = (ym) => { const [y, m = 1, d = 1] = String(ym).split("-").map(Number); return new Date(y, m - 1, d); };

  const icon = {
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-8m0 3.5a3 3 0 0 1 6 0v4.5"/><rect x="2.5" y="2.5" width="19" height="19" rx="2"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    // Pictogrammes des secteurs
    bank: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 18 24 7l18 11M9 18v18M17 18v18M31 18v18M39 18v18M5 40h38"/></svg>',
    ship: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 30h36l-5 9H11zM12 30V20h24v10M18 20v-6h12v6M4 43c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2"/></svg>',
    mic: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="18" y="5" width="12" height="22" rx="6"/><path d="M11 22a13 13 0 0 0 26 0M24 35v8M16 43h16"/></svg>',
    compass: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18"/><path d="m31 17-4.5 9.5L17 31l4.5-9.5z"/><path d="M24 4v4M24 40v4M4 24h4M40 24h4"/></svg>'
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

  /* ---------- Double cursus : frise ---------- */
  function renderMasters(list) {
    if (!list.length) return "";
    const rowsData = S.timeline || list.map((m) => [{ label: m.short || m.school, start: m.start, end: m.end }]);
    const all = rowsData.flat();
    const y0 = Math.min(...all.map((m) => toDate(m.start).getFullYear()));
    const y1 = Math.max(...all.map((m) => toDate(m.end).getFullYear())) + 1;
    const a = new Date(y0, 0, 1), b = new Date(y1, 0, 1);
    const pos = (d) => Math.max(0, Math.min(100, ((d - a) / (b - a)) * 100));
    const now = new Date();
    const years = Array.from({ length: y1 - y0 }, (_, i) => y0 + i);

    const degrees = list.map((m, i) => {
      const [y, mo] = m.end.split("-");
      return `
        <article class="degree degree-${i}">
          <p class="degree-school"><i aria-hidden="true"></i>${esc(m.school)}</p>
          <h3>${esc(t(m.degree))}</h3>
          <p class="degree-detail">${esc(t(m.detail))}</p>
          <p class="degree-dates">${esc(fmtRange(m.start, m.end))}. ${u("graduation")} ${u("monthsLong")[Number(mo) - 1]} ${y}.</p>
        </article>`;
    }).join("");

    const rows = rowsData.map((row) => {
      const hasNote = row.some((it) => it.note);
      const bars = row.map((it) => {
        const l = pos(toDate(it.start)), r = pos(toDate(it.end));
        const full = esc(t(it.label)), short = esc(t(it.short) || t(it.label));
        const cls = `course-bar c-${it.color || "navy"}${it.note ? " has-note" : ""}${l > 50 ? " late" : ""}`;
        return `<span class="${cls}" style="left:${l}%;width:${r - l}%" title="${full}"><span class="l-full">${full}</span><span class="l-short">${short}</span></span>`;
      }).join("");
      return `<div class="course-row${hasNote ? " with-note" : ""}">${bars}</div>`;
    }).join("");
    const ticks = years.map((y) => `<span style="left:${pos(new Date(y, 0, 1))}%">${y}</span>`).join("");
    const tNow = pos(now);
    const label = all.map((m) => `${t(m.label)} ${fmtRange(m.start.slice(0, 7), m.end.slice(0, 7))}`).join(", ");

    return `
      <div class="degrees">${degrees}</div>
      <div class="course" role="img" aria-label="${esc(label)}">
        <div class="course-axis">${ticks}</div>
        ${rows}
        <div class="course-today" style="left:${tNow}%"><span>${u("today")}</span></div>
      </div>`;
  }

  /* ---------- Secteurs ---------- */
  function renderSectors(list) {
    return list.map((s, i) => `
      <article class="sector">
        <div class="sector-top">
          <span class="sector-icon">${icon[s.icon] || ""}</span>
          <span class="sector-when">${esc(t(s.when))}</span>
        </div>
        <h3>${esc(t(s.name))}</h3>
        <p class="sector-org">${esc(t(s.org))}</p>
        <ul>${(t(s.points) || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <a class="sector-link" href="#experience" data-org="${esc(t(s.org))}">${u("seeExp")}</a>
      </article>`).join("");
  }

  /* ---------- Parcours ---------- */
  function renderEntries(list, kind) {
    return list.map((e, i) => {
      const details = t(e.details) || [];
      const tags = t(e.tags) || [];
      const live = e.end === null ? '<i class="live" aria-hidden="true"></i>' : "";
      const head = `
        <p class="dates">${esc(fmtRange(e.start, e.end))}${live}</p>
        <div class="entry-main">
          <h3>${esc(t(e.role))}</h3>
          <p class="org">${esc(t(e.org))}${e.place ? `<span>, ${esc(t(e.place))}</span>` : ""}</p>
          ${e.summary ? `<p class="summary">${esc(t(e.summary))}</p>` : ""}
        </div>`;
      const id = `${kind}-${i}`;
      if (!details.length && !tags.length) return `<article class="entry" id="${id}" data-org="${esc(t(e.org))}">${head}</article>`;
      return `
        <details class="entry" id="${id}" data-org="${esc(t(e.org))}">
          <summary>${head}<span class="plus" aria-hidden="true"></span></summary>
          <div class="entry-body">
            ${details.length ? `<ul>${details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
            ${tagList(e.tags)}
          </div>
        </details>`;
    }).join("");
  }

  /* ---------- Formation (encadrés déroulants) ---------- */
  function renderEducation(list) {
    return list.map((e) => {
      const details = t(e.details) || [];
      const head = `
        <span class="edu-head">
          <span class="acc-title">${esc(t(e.role))}</span>
          <span class="edu-meta">${esc(t(e.org))}${e.place ? `, ${esc(t(e.place))}` : ""}<span class="edu-dates">${esc(fmtRange(e.start, e.end))}</span></span>
        </span>`;
      if (!details.length) return `<div class="acc acc-static"><div class="acc-row">${head}</div></div>`;
      return `
        <details class="acc">
          <summary>${head}<span class="plus" aria-hidden="true"></span></summary>
          <div class="acc-body">
            ${e.summary ? `<p>${esc(t(e.summary))}</p>` : ""}
            <ul>${details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
          </div>
        </details>`;
    }).join("");
  }

  /* ---------- Mémoire ---------- */
  function renderThesis(th) {
    const grade = t(th.grade);
    const meta = [
      grade && [u("grade"), grade, true],
      th.supervisor && [u("supervisor"), th.supervisor],
      th.pages && [u("pages"), th.pages],
      th.language && [u("language"), t(th.language)]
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
          <p class="eyebrow">${esc(t(th.degree))}, ${esc(th.year)}</p>
          <h3>${esc(t(th.title))}</h3>
          ${th.subtitle ? `<p class="thesis-sub">${esc(t(th.subtitle))}</p>` : ""}
          <dl class="thesis-meta">${meta.map(([k, v, hl]) => `<div${hl ? ' class="hl"' : ""}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          <details class="abstract">
            <summary>${u("abstract")}<span class="plus" aria-hidden="true"></span></summary>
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
    const lines = [""];
    text.split(" ").forEach((w) => {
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
      return `<g class="ik-c ik-${c.key}"><circle cx="${p.cx}" cy="${p.cy}" r="150"/>${svgText(wrapLabel(t(c.label), 14), p.lx, p.ly, "ik-label")}</g>`;
    }).join("");
    const overlaps = ik.overlaps.map((o) => { const [x, y] = ov[o.key]; return svgText([t(o.label)], x, y + 4, "ik-ov"); }).join("");
    const center = t(ik.center);
    const svg = `
      <svg class="ik-svg" viewBox="40 40 520 520" role="img" aria-label="Ikigai : ${esc(center.join(" "))}">
        ${circles}${overlaps}
        <circle class="ik-core" cx="300" cy="300" r="56"/>
        ${svgText(center, 300, 300, "ik-center", 19)}
      </svg>`;
    const lists = ik.circles.map((c) => `
      <div class="ik-card ik-${c.key}" data-key="${c.key}" tabindex="0">
        <h3><i aria-hidden="true"></i>${esc(t(c.label))}</h3>
        <p>${(t(c.items) || []).map(esc).join(", ")}</p>
      </div>`).join("");
    const ovList = ik.overlaps.map((o) => `
      <div class="ik-ov-card"><h4>${esc(t(o.label))}</h4><p>${(t(o.items) || []).map(esc).join(", ")}</p></div>`).join("");
    return `<div class="ik-top"><div class="ik-figure">${svg}</div><div class="ik-cards">${lists}</div></div><div class="ik-overlaps">${ovList}</div>`;
  }

  /* ---------- Rendu principal ---------- */
  function render() {
    const p = S.profile;
    document.documentElement.lang = lang;
    document.title = `${p.name} | ${t(p.headline)}`;

    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = u(el.dataset.i18n); });
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    $("mono").textContent = p.monogram;
    $("brand").textContent = p.name;
    $("nav").innerHTML = NAV.map((id) => `<a href="#${id}">${u(NAV_LABEL[id] || id)}</a>`).join("");

    /* En-tête */
    const [first, ...rest] = p.name.split(" ");
    $("name").innerHTML = `${esc(first)} <span class="nowrap">${esc(rest.join(" "))}</span>`;
    $("tagline").innerHTML = (t(p.tagline) || []).map((line) => `<span class="tl-line">${esc(line)}</span>`).join("");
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


    /* Double cursus et secteurs */
    $("masters-body").innerHTML = renderMasters(S.masters || []);
    $("sectors-body").innerHTML = renderSectors(S.sectors || []);

    /* Sections */
    $("about-body").innerHTML = (t(S.about) || []).map((x) => `<p>${esc(x)}</p>`).join("");

    $("strengths-body").innerHTML = (S.strengths || []).map((s, i) => `
      <details class="acc"${i === 0 ? " open" : ""}>
        <summary>
          <span class="acc-title">${esc(t(s.title))}</span>
          <span class="plus" aria-hidden="true"></span>
        </summary>
        <p class="acc-body">${esc(t(s.text))}</p>
      </details>`).join("");

    $("education-body").innerHTML = renderEducation(S.education || []);
    $("experience-body").innerHTML = renderEntries(S.experience || [], "exp");

    $("skills-body").innerHTML = (S.skills || []).map((g) => `
      <div class="skill-group">
        <h3>${esc(t(g.category))}</h3>
        <ul>${(t(g.items) || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>`).join("");

    $("ikigai-body").innerHTML = S.ikigai ? `
      <details class="ik-deploy">
        <summary>
          <span class="ik-dots" aria-hidden="true"><i class="d-love"></i><i class="d-good"></i><i class="d-world"></i><i class="d-paid"></i></span>
          <span class="ik-teaser">${esc(u("ikigaiCenter"))}</span>
          <span class="ik-toggle"><span class="when-closed">${u("ikigaiOpen")}</span><span class="when-open">${u("ikigaiClose")}</span><span class="plus" aria-hidden="true"></span></span>
        </summary>
        <div class="ik-body">${renderIkigai(S.ikigai)}</div>
      </details>` : "";
    $("thesis-body").innerHTML = S.thesis ? renderThesis(S.thesis) : "";

    const invRow = (x) => `
      <article class="inv${x.past ? " past" : ""}">
        <p class="inv-org">${esc(t(x.org))}</p>
        <h3>${esc(t(x.role))}</h3>
        ${x.text ? `<p class="inv-text">${esc(t(x.text))}</p>` : ""}
      </article>`;
    const inv = S.involvement || [];
    const past = inv.filter((x) => x.past);
    $("involvement-body").innerHTML = inv.filter((x) => !x.past).map(invRow).join("");
    $("involvement-past").innerHTML = past.length ? `<h3 class="sub">${u("pastInvolvement")}</h3>${past.map(invRow).join("")}` : "";

    $("languages-box").innerHTML = (S.languages || []).length ? `
      <h3>${u("languages")}</h3>
      <ul>${S.languages.map((l) => `<li><strong>${esc(t(l.name))}</strong><span>${esc(t(l.level))}</span></li>`).join("")}</ul>` : "";
    $("interests-body").innerHTML = (S.interests || []).map((l) =>
      `<li><strong>${esc(t(l.title))}</strong><span>${esc(t(l.text))}</span></li>`).join("");

    /* Contact */
    const mail = $("contact-mail");
    if (p.email) { mail.href = `mailto:${p.email}`; mail.textContent = p.email; } else mail.hidden = true;
    $("contact-actions").innerHTML = [
      p.phone && btn(`tel:${p.phoneIntl || p.phone.replace(/\s/g, "")}`, p.phone, "phone", "btn-ghost"),
      p.linkedin && btn(p.linkedin, "LinkedIn", "linkedin", "btn-ghost"),
      cv && btn(cv, t(p.cvLabel), "download", "btn-ghost", { download: true })
    ].filter(Boolean).join("");

    $("footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(p.name)}</span><span>${esc(u("footer"))}</span>`;

    setVisible("strengths", !!S.strengths?.length);
    setVisible("ikigai", !!S.ikigai);
    setVisible("memoire", !!S.thesis);
    setVisible("involvement", !!S.involvement?.length);

    document.querySelectorAll(".toggle-all").forEach(syncToggle);
    observeNav();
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

    // Secteur → ouvre et affiche l'expérience correspondante
    const sl = e.target.closest(".sector-link");
    if (sl) {
      const entry = document.querySelector(`#experience-body .entry[data-org="${CSS.escape(sl.dataset.org)}"]`);
      if (entry) {
        e.preventDefault();
        if (entry.tagName === "DETAILS") entry.open = true;
        entry.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
        entry.classList.remove("flash"); void entry.offsetWidth; entry.classList.add("flash");
      }
      return;
    }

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
    const root = $("ikigai-body");
    if (root) root.dataset.focus = e.target.closest?.(".ik-card")?.dataset.key || "";
  }));

  // Lien actif dans la navigation
  let navIO;
  function observeNav() {
    if (!("IntersectionObserver" in window)) return;
    navIO?.disconnect();
    navIO = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    }), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((id) => { const el = $(id); if (el) navIO.observe(el); });
  }

  // Impression : tout afficher et tout déplier
  addEventListener("beforeprint", () => {
    document.querySelectorAll("details").forEach((d) => { d.open = true; });
  });

  render();
})();
