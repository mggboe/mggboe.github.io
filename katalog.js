/* ==========================================================================
   mggboe – Katalog
   Gemeinsame Daten + Darstellung für / und /lernen/.
   Neue Seite hinzufügen: einfach einen Eintrag in EINTRAEGE ergänzen.

   Felder:
     name    Anzeigename (Pflicht)
     url     Pfad zur Seite (Pflicht)
     bereich "programm" oder "lernen"
     fach    z. B. "Französisch", "Ethik", "Medienkompetenz"
     thema   kurze Unterzeile
     text    Beschreibung in der Vollbild-Ansicht
     tags    Stichwörter (werden auch durchsucht)
     emoji   Ersatz-Icon, falls die Seite kein eigenes Favicon hat
     farbe   Akzentfarbe (Kachel, Strahlen, Icon-Hintergrund)

   Das Icon kommt automatisch aus der Website (Favicon).
   Der Hintergrund der Vollbild-Ansicht ist eine Live-Vorschau des Programms.
   ========================================================================== */

const EINTRAEGE = [
  { name: "MausMeister", url: "/mausmeister/", bereich: "programm", fach: "Medienkompetenz",
    thema: "Mausbedienung trainieren", emoji: "🖱️", farbe: "#e0872f",
    text: "Klicken, Ziehen, Scrollen und Tastenkürzel in kurzen Runden mit Zeitmessung und einstellbaren Aufgaben. Mit festem Startwert kann die ganze Klasse faire Wettbewerbe spielen.",
    tags: ["Maus", "Training", "Wettbewerb", "Klasse"] },

  { name: "TippTrainer", url: "/tipptrainer/", bereich: "programm", fach: "Medienkompetenz",
    thema: "Tastaturschreiben üben", emoji: "⌨️", farbe: "#2fa36b",
    text: "Interaktives Tipptraining für alle, die das Schreiben auf der Tastatur lernen oder schneller und sicherer werden wollen.",
    tags: ["Tippen", "Tastatur", "10-Finger", "Schreiben"] },

  { name: "Emberwood", url: "/emberwood/", bereich: "programm", fach: "Simulation",
    thema: "3D-Waldbrand-Simulation", emoji: "🔥", farbe: "#e04a2f",
    text: "Eine interaktive 3D-Simulation, die spielerisch zeigt, wie die Dichte des Waldes bestimmt, ob und wie sich ein Feuer ausbreitet.",
    tags: ["Waldbrand", "Feuer", "3D", "Natur", "Physik"] },

  { name: "Combien ?", url: "/lernen/mengenangaben.html", bereich: "lernen", fach: "Französisch",
    thema: "Mengenangaben mit „de“", emoji: "🧺", farbe: "#2a5cf6",
    text: "Mengen richtig ausdrücken: beaucoup de, un kilo de, une bouteille de … In drei Stationen übst du, wann nur noch „de“ steht.",
    tags: ["3 Stationen", "ca. 10 Min.", "Grammatik", "de"] },

  { name: "La liste des courses", url: "/lernen/teilungsartikel.html", bereich: "lernen", fach: "Französisch",
    thema: "Teilungsartikel: du, de la, de l’, des", emoji: "🛒", farbe: "#2a5cf6",
    text: "Lebensmittel und der Teilungsartikel rund um die Einkaufsliste. Passend zu Unité 2.",
    tags: ["Unité 2", "Wortschatz", "Grammatik", "Lebensmittel"] },

  { name: "Verben + Infinitiv", url: "/lernen/verben_infinitiv.html", bereich: "lernen", fach: "Französisch",
    thema: "à, de oder ohne Präposition?", emoji: "🔗", farbe: "#2a5cf6",
    text: "Drei interaktive Aufgaben mit Sofort-Kontrolle: Verben nach der Präposition vor dem Infinitiv einordnen, dazu laisser und faire. Mit Tipps, Lernblatt und Quizlet-Set.",
    tags: ["Klasse 10", "3 Aufgaben", "Grammatik", "Infinitiv"] },

  { name: "Système politique", url: "/lernen/systeme_politique.html", bereich: "lernen", fach: "Französisch",
    thema: "Institutionen in Frankreich und Deutschland", emoji: "🏛️", farbe: "#2a5cf6",
    text: "Die Fünfte Republik und die Bundesrepublik im Vergleich: Zuordnungsaufgaben, Vergleichstabelle und Vokabeltraining Französisch–Deutsch. Begleitet ein Arbeitsblatt.",
    tags: ["Landeskunde", "Politik", "Vokabeln", "Vergleich"] },

  { name: "Natur und Mensch", url: "/lernen/natur_mensch.html", bereich: "lernen", fach: "Ethik",
    thema: "Wiederholung für die Klassenarbeit", emoji: "🌿", farbe: "#2fa36b",
    text: "Fünf Stationen zum Verhältnis von Mensch und Natur, mit Selbstkontrolle und Fortschrittsanzeige.",
    tags: ["Klasse 10", "5 Stationen", "Wiederholung"] },
];

/* ------------------------------------------------------------------------ */

const KATALOG_CSS = `
:root{--bg:#f2f5fc;--card:#fff;--ink:#3a3a40;--muted:#7a7a85;--line:#e1e5f0;--brand:#7fa2f2;--accent:#2a5cf6;
  --pill:#dcdde6;--font:"Quicksand",system-ui,-apple-system,"Segoe UI",sans-serif;
  --shadow:0 1px 2px rgba(30,40,90,.05),0 8px 22px rgba(30,40,90,.07)}
*{box-sizing:border-box}
body{margin:0;font-family:var(--font);background:var(--bg);color:var(--ink);line-height:1.5;font-weight:500}
[hidden]{display:none!important}

/* Leiste oben */
.nav{position:sticky;top:0;z-index:60;display:flex;align-items:center;gap:clamp(18px,4vw,64px);
  height:64px;padding:0 clamp(16px,2.4vw,32px);background:rgba(240,244,253,.88);backdrop-filter:blur(10px);
  border-bottom:1px solid rgba(0,0,0,.07)}
.nav .brand{font-size:2rem;font-weight:700;color:var(--brand);text-decoration:none;letter-spacing:-.02em;line-height:1}
.nav a.l{font-size:1.25rem;font-weight:600;color:#1d1d22;text-decoration:none;white-space:nowrap}
.nav a.l:hover,.nav a.l.on{color:var(--accent)}
@media (max-width:560px){.nav{gap:16px}.nav .brand{font-size:1.6rem}.nav a.l{font-size:1.02rem}.nav a.l.opt{display:none}}

.wrap{max-width:1040px;margin:0 auto;padding:40px 22px 36px}
header h1{font-size:clamp(2.2rem,5vw,3.2rem);margin:0 0 6px;letter-spacing:-.02em;color:#4a4a52;font-weight:700}
header p{margin:0;color:var(--muted);max-width:640px;font-size:1.05rem}
.controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:26px 0 4px}
.searchbox{position:relative;flex:1;min-width:230px}
.searchbox svg{position:absolute;left:16px;top:50%;transform:translateY(-50%);opacity:.5}
.search{width:100%;padding:13px 44px 13px 44px;border-radius:99px;border:2px solid #fff;background:var(--card);
  color:var(--ink);font:inherit;font-size:1.02rem;box-shadow:var(--shadow)}
.search:focus{outline:2px solid var(--accent);outline-offset:1px}
.kbd{position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:.75rem;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:1px 7px}
.search:focus~.kbd,.search:not(:placeholder-shown)~.kbd{display:none}
.chip{padding:9px 16px;border-radius:99px;border:2px solid #fff;background:var(--pill);color:#555;font:inherit;font-weight:600;font-size:.92rem;cursor:pointer}
.chip[aria-pressed="true"]{background:var(--accent);color:#fff;border-color:var(--accent)}
h2{display:flex;align-items:center;gap:10px;font-size:1.3rem;color:#4a4a52;margin:34px 0 14px;font-weight:700}
h2 a{margin-left:auto;font-size:.95rem;color:var(--accent);text-decoration:none;font-weight:600}
h2 a:hover{text-decoration:underline}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(136px,1fr));gap:14px}
.tile{display:flex;flex-direction:column;align-items:center;gap:9px;padding:18px 10px 14px;background:var(--card);
  border:2px solid #fff;border-radius:22px;cursor:pointer;color:inherit;font:inherit;text-align:center;
  box-shadow:var(--shadow);transition:transform .15s ease,box-shadow .15s ease}
.tile:hover,.tile:focus-visible{transform:translateY(-3px);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 45%,transparent),var(--shadow);outline:none}
.ic{display:grid;place-items:center;overflow:hidden;background:var(--c);color:#fff;
  box-shadow:0 0 0 4px #e9e9ee;border:3px solid #fff}
.ic img{width:100%;height:100%;object-fit:contain;background:#fff}
.tile .ic{width:58px;height:58px;border-radius:16px;font-size:1.7rem}
.tile .nm{font-weight:700;font-size:.98rem;line-height:1.2;color:#4a4a52}
.tile .sb{font-size:.76rem;color:var(--muted);line-height:1.2}
.empty{display:none;color:var(--muted);padding:28px 0}
footer{margin-top:52px;padding-top:18px;border-top:1px solid var(--line);color:var(--muted);font-size:.86rem}
footer a{color:inherit}

/* Vollbild-Ansicht */
.full{position:fixed;inset:64px 0 0 0;z-index:50;overflow:hidden;background:#fff;color:#5b5b60;
  animation:fadein .25s ease}
@keyframes fadein{from{opacity:0}to{opacity:1}}
.full .rays{position:absolute;inset:0;
  background:
    radial-gradient(circle at 50% 46%,#fff 0,rgba(255,255,255,.92) 14%,rgba(255,255,255,0) 58%),
    repeating-conic-gradient(from -6deg at 50% 46%,var(--c) 0 13deg,color-mix(in srgb,var(--c) 30%,#fff) 13deg 26deg);
  opacity:.95}
.full iframe{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;background:transparent;
  opacity:0;transition:opacity .6s ease}
.full iframe.da{opacity:1}
.full .tint{position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply;opacity:.28;
  background:repeating-conic-gradient(from -6deg at 50% 46%,var(--c) 0 13deg,transparent 13deg 26deg);
  -webkit-mask:radial-gradient(circle at 50% 46%,transparent 12%,#000 60%);mask:radial-gradient(circle at 50% 46%,transparent 12%,#000 60%)}
.full .veil{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(90deg,rgba(255,255,255,.9) 0,rgba(255,255,255,.72) 32%,rgba(255,255,255,0) 62%),
             linear-gradient(0deg,rgba(255,255,255,.75) 0,rgba(255,255,255,0) 35%)}
.full .ghost{position:absolute;left:12vw;bottom:-.24em;font-size:clamp(90px,17vw,260px);font-weight:700;line-height:1;
  color:#fff;white-space:nowrap;pointer-events:none;letter-spacing:-.02em;
  text-shadow:.03em .045em 0 rgba(0,0,0,.09);-webkit-text-stroke:2px rgba(255,255,255,.9)}
.full .panel{position:absolute;left:clamp(20px,5.5vw,96px);bottom:clamp(28px,9vh,110px);right:20px;max-width:760px}
.full .head{display:flex;align-items:center;gap:clamp(16px,2.6vw,36px);margin-bottom:clamp(14px,2.4vh,26px)}
.full .ic{width:clamp(92px,12vw,170px);height:clamp(92px,12vw,170px);flex:none;border-radius:24%;
  font-size:clamp(46px,6vw,86px);box-shadow:0 0 0 clamp(5px,.6vw,9px) #e4e4e9;border:clamp(3px,.35vw,6px) solid #fff}
.full h1{margin:0;font-size:clamp(30px,8vw,124px);overflow-wrap:anywhere;line-height:.95;font-weight:700;color:#5b5b60;letter-spacing:-.02em}
.full .by{font-size:clamp(22px,3vw,48px);font-weight:600;color:#7a7a80;line-height:1.1;margin-top:.12em}
.full .txt{max-width:520px;margin:0 0 clamp(16px,2.6vh,28px);font-size:clamp(.98rem,1.25vw,1.15rem);color:#5f5f66}
.full .txt b{color:var(--c);font-weight:700}
.full .tags{display:flex;flex-wrap:wrap;gap:6px;margin:-6px 0 clamp(18px,3vh,30px)}
.full .tag{font-size:.8rem;font-weight:600;padding:4px 11px;border-radius:99px;background:rgba(255,255,255,.85);color:#6a6a72;border:1px solid #e3e3ea}
.full .pills{display:flex;flex-direction:column;gap:clamp(10px,1.6vh,18px);width:clamp(240px,31vw,430px)}
.pill{display:block;text-align:center;padding:clamp(10px,1.5vh,16px) 20px;border-radius:99px;background:var(--pill);
  border:clamp(3px,.3vw,5px) solid #fff;color:#5b5b60;font:inherit;font-weight:600;font-size:clamp(1.25rem,2.6vw,2.4rem);
  line-height:1.2;text-decoration:none;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.06);transition:background .15s,transform .15s}
.pill:hover,.pill:focus-visible{background:#cfd1dd;transform:translateY(-1px);outline:none}
.pill.go:hover,.pill.go:focus-visible{background:var(--c);color:#fff}
.full .neu{display:inline-block;margin-top:10px;margin-left:8px;font-size:.92rem;color:#7a7a80;text-decoration:none;font-weight:600}
.full .neu:hover{color:var(--c)}
@media (max-width:640px){
  .full .veil{background:linear-gradient(0deg,rgba(255,255,255,.95) 0,rgba(255,255,255,.8) 55%,rgba(255,255,255,.1) 100%)}
  .full .ghost{left:4vw}
  .full .pills{width:100%}
}
body.offen{overflow:hidden}
`;

const Katalog = (() => {
  const metaCache = new Map();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = e => e.url.replace(/\/$/, "").split("/").pop().replace(/\.html?$/, "");

  /* Favicon aus der Zielseite lesen (gleiche Domain → fetch erlaubt). */
  function meta(e) {
    if (metaCache.has(e.url)) return metaCache.get(e.url);
    const p = (async () => {
      const key = "katalog-icon:" + e.url;
      try { const c = sessionStorage.getItem(key); if (c) return JSON.parse(c); } catch (_) {}
      const out = { icon: null };
      try {
        const res = await fetch(e.url);
        if (!res.ok) throw 0;
        const base = res.url;
        const doc = new DOMParser().parseFromString(await res.text(), "text/html");
        const l = doc.querySelector('link[rel~="apple-touch-icon"]') || doc.querySelector('link[rel~="icon"]');
        if (l && l.getAttribute("href")) out.icon = new URL(l.getAttribute("href"), base).href;
        else {
          const ico = new URL("favicon.ico", base).href;
          if (ico !== new URL("/favicon.ico", base).href && await bildLaedt(ico)) out.icon = ico;
        }
      } catch (_) {}
      try { sessionStorage.setItem(key, JSON.stringify(out)); } catch (_) {}
      return out;
    })();
    metaCache.set(e.url, p);
    return p;
  }
  const bildLaedt = src => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; });

  function setzeIcon(box, e) {
    box.textContent = e.emoji || "📄";
    meta(e).then(m => {
      if (!m.icon) return;
      const img = new Image(); img.alt = "";
      img.onload = () => { box.textContent = ""; box.appendChild(img); };
      img.src = m.icon;
    });
  }

  /* ---------- Leiste oben ---------- */
  function baueNav(aktiv) {
    const n = document.createElement("nav");
    n.className = "nav";
    n.innerHTML = `
      <a class="brand" href="/">mggboe</a>
      <a class="l ${aktiv === "start" ? "on" : ""}" href="/">Start</a>
      <a class="l opt" href="/#programme">Programme</a>
      <a class="l ${aktiv === "lernen" ? "on" : ""}" href="/lernen/">Lernen</a>
      <a class="l" href="#" data-suche>Suche</a>`;
    n.querySelector("[data-suche]").onclick = ev => {
      ev.preventDefault(); schliesse(true);
      const q = document.getElementById("suche"); q.scrollIntoView({ block: "center" }); q.focus();
    };
    n.querySelector(".brand").onclick = n.querySelectorAll(".l")[0].onclick = ev => {
      if (location.pathname === "/" ) { ev.preventDefault(); schliesse(true); window.scrollTo({ top: 0, behavior: "smooth" }); }
    };
    document.body.prepend(n);
  }

  /* ---------- Vollbild ---------- */
  let full = null, aktivE = null, letzteKachel = null;

  function oeffne(e, { push = true } = {}) {
    schliesse(false);
    aktivE = e;
    letzteKachel = document.activeElement;
    full = document.createElement("section");
    full.className = "full";
    full.setAttribute("role", "dialog");
    full.setAttribute("aria-modal", "true");
    full.setAttribute("aria-label", e.name);
    full.style.setProperty("--c", e.farbe);
    full.innerHTML = `
      <div class="rays"></div>
      <div class="tint"></div>
      <div class="veil"></div>
      <div class="ghost" aria-hidden="true"></div>
      <div class="panel">
        <div class="head">
          <div class="ic"></div>
          <div><h1></h1><div class="by"></div></div>
        </div>
        <p class="txt"></p>
        <div class="tags"></div>
        <div class="pills">
          <a class="pill go">Öffnen</a>
          <button class="pill zurueck" type="button">Zurück</button>
        </div>
        <a class="neu" target="_blank" rel="noopener">In neuem Tab öffnen ↗</a>
      </div>`;
    full.querySelector(".ghost").textContent = e.name;
    full.querySelector("h1").textContent = e.name;
    full.querySelector(".by").textContent = "by mggboe";
    full.querySelector(".txt").innerHTML = `<b>${esc(e.thema || "")}</b>${e.thema ? " · " : ""}${esc(e.text || "")}`;
    full.querySelector(".tags").innerHTML =
      [e.fach, ...(e.tags || [])].filter(Boolean).map(t => `<span class="tag">${esc(t)}</span>`).join("");
    full.querySelector(".go").href = e.url;
    full.querySelector(".neu").href = e.url;
    full.querySelector(".zurueck").onclick = () => schliesse(true);
    setzeIcon(full.querySelector(".ic"), e);

    // Live-Vorschau des Programms als Hintergrund
    if (location.protocol.startsWith("http")) {
      const f = document.createElement("iframe");
      f.src = e.url; f.tabIndex = -1; f.title = "Vorschau"; f.setAttribute("aria-hidden", "true");
      f.onload = () => f.classList.add("da");
      full.querySelector(".rays").after(f);
    }

    document.body.appendChild(full);
    document.body.classList.add("offen");
    full.querySelector(".go").focus({ preventScroll: true });
    if (push) history.pushState({ katalog: slug(e) }, "", "#" + slug(e));
  }

  function schliesse(zurueckInHistory) {
    if (!full) return;
    full.remove(); full = null; aktivE = null;
    document.body.classList.remove("offen");
    if (zurueckInHistory && history.state && history.state.katalog) history.back();
    if (letzteKachel && letzteKachel.focus) letzteKachel.focus({ preventScroll: true });
  }

  function ausHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    const e = h && EINTRAEGE.find(x => slug(x) === h);
    if (e) { if (aktivE !== e) oeffne(e, { push: false }); }
    else if (full) schliesse(false);
  }

  /* ---------- Kacheln ---------- */
  function kachel(e) {
    const b = document.createElement("button");
    b.className = "tile"; b.type = "button";
    b.style.setProperty("--c", e.farbe);
    b.innerHTML = `<span class="ic"></span><span class="nm"></span><span class="sb"></span>`;
    b.querySelector(".nm").textContent = e.name;
    b.querySelector(".sb").textContent = e.fach || "";
    b.setAttribute("aria-label", `${e.name} – ${e.thema || e.fach || ""}`);
    b.onclick = () => oeffne(e);
    b._e = e;
    setzeIcon(b.querySelector(".ic"), e);
    return b;
  }

  const norm = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const suchtext = e => norm([e.name, e.thema, e.text, e.fach, ...(e.tags || [])].join(" "));

  /* opts: { aktiv:"start"|"lernen", sektionen:[{titel,id?,filter,link?}], chips:bool } */
  function init(opts) {
    if (!document.getElementById("katalog-font")) {
      const l = document.createElement("link"); l.id = "katalog-font"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700&display=swap";
      document.head.appendChild(l);
    }
    if (!document.getElementById("katalog-css")) {
      const st = document.createElement("style"); st.id = "katalog-css"; st.textContent = KATALOG_CSS;
      document.head.appendChild(st);
    }
    baueNav(opts.aktiv);

    const root = document.getElementById("katalog");
    const q = document.getElementById("suche");
    const chipBox = document.getElementById("chips");
    const leer = document.getElementById("leer");

    const sek = opts.sektionen.map(s => {
      const el = document.createElement("section");
      if (s.id) el.id = s.id;
      el.innerHTML = `<h2>${esc(s.titel)}${s.link ? `<a href="${esc(s.link.href)}">${esc(s.link.text)}</a>` : ""}</h2><div class="tiles"></div>`;
      const grid = el.querySelector(".tiles");
      const tiles = EINTRAEGE.filter(s.filter).map(kachel);
      tiles.forEach(t => grid.appendChild(t));
      root.appendChild(el);
      return { el, tiles };
    });
    const alle = sek.flatMap(s => s.tiles);

    let fach = "alle";
    if (opts.chips && chipBox) {
      const faecher = [...new Set(alle.map(t => t._e.fach))];
      ["alle", ...faecher].forEach(f => {
        const c = document.createElement("button");
        c.className = "chip"; c.type = "button"; c.textContent = f === "alle" ? "Alle" : f;
        c.setAttribute("aria-pressed", f === "alle");
        c.onclick = () => { fach = f; chipBox.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === c)); filtern(); };
        chipBox.appendChild(c);
      });
    }

    function filtern() {
      const w = norm(q.value.trim()).split(/\s+/).filter(Boolean);
      let n = 0;
      alle.forEach(t => {
        const ok = (fach === "alle" || t._e.fach === fach) && w.every(x => suchtext(t._e).includes(x));
        t.hidden = !ok; if (ok) n++;
      });
      sek.forEach(s => s.el.hidden = s.tiles.every(t => t.hidden));
      leer.style.display = n ? "none" : "block";
    }
    q.addEventListener("input", filtern);
    q.addEventListener("keydown", ev => {
      if (ev.key === "Enter") { const t = alle.find(t => !t.hidden); if (t) t.click(); }
      if (ev.key === "Escape") { q.value = ""; filtern(); }
    });
    document.addEventListener("keydown", ev => {
      if (ev.key === "Escape" && full) { schliesse(true); return; }
      if (ev.key === "/" && document.activeElement !== q && !full) { ev.preventDefault(); q.focus(); }
    });
    window.addEventListener("popstate", ausHash);
    window.addEventListener("hashchange", ausHash);

    const start = new URLSearchParams(location.search).get("q");
    if (start) q.value = start;
    filtern();
    ausHash();   // Direktlink, z. B. mggboe.github.io/#emberwood
  }

  return { init, oeffne, EINTRAEGE };
})();
