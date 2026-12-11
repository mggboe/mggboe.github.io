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
     text    Beschreibung im Menü
     tags    Stichwörter (werden auch durchsucht)
     emoji   Ersatz-Icon, falls die Seite kein eigenes Icon hat
     farbe   Akzentfarbe
     bild    (optional) eigenes Vorschaubild, z. B. "/bilder/mausmeister.png".
             Ohne bild: og:image der Seite, sonst eine Live-Vorschau.
   ========================================================================== */

const EINTRAEGE = [
  { name: "MausMeister", url: "/mausmeister/", bereich: "programm", fach: "Medienkompetenz",
    thema: "Mausbedienung trainieren", emoji: "🖱️", farbe: "#d9822b",
    text: "Klicken, Ziehen, Scrollen und Tastenkürzel in kurzen Runden mit Zeitmessung und einstellbaren Aufgaben. Mit festem Startwert kann die ganze Klasse faire Wettbewerbe spielen.",
    tags: ["Maus", "Training", "Wettbewerb", "Klasse"] },

  { name: "TippTrainer", url: "/tipptrainer/", bereich: "programm", fach: "Medienkompetenz",
    thema: "Tastaturschreiben üben", emoji: "⌨️", farbe: "#3a8f5c",
    text: "Interaktives Tipptraining für alle, die das Schreiben auf der Tastatur lernen oder schneller und sicherer werden wollen.",
    tags: ["Tippen", "Tastatur", "10-Finger", "Schreiben"] },

  { name: "Emberwood", url: "/emberwood/", bereich: "programm", fach: "Simulation",
    thema: "3D-Waldbrand-Simulation", emoji: "🔥", farbe: "#c4432f",
    text: "Eine interaktive 3D-Simulation, die spielerisch zeigt, wie die Dichte des Waldes bestimmt, ob und wie sich ein Feuer ausbreitet.",
    tags: ["Waldbrand", "Feuer", "3D", "Natur", "Physik"] },

  { name: "Combien ?", url: "/lernen/mengenangaben.html", bereich: "lernen", fach: "Französisch",
    thema: "Mengenangaben mit „de“", emoji: "🧺", farbe: "#2f5d8a",
    text: "Mengen richtig ausdrücken: beaucoup de, un kilo de, une bouteille de … In drei Stationen übst du, wann nur noch „de“ steht.",
    tags: ["3 Stationen", "ca. 10 Min.", "Grammatik", "de"] },

  { name: "La liste des courses", url: "/lernen/teilungsartikel.html", bereich: "lernen", fach: "Französisch",
    thema: "Teilungsartikel: du, de la, de l’, des", emoji: "🛒", farbe: "#2f5d8a",
    text: "Lebensmittel und der Teilungsartikel rund um die Einkaufsliste. Passend zu Unité 2.",
    tags: ["Unité 2", "Wortschatz", "Grammatik", "Lebensmittel"] },

  { name: "Verben + Infinitiv", url: "/lernen/verben_infinitiv.html", bereich: "lernen", fach: "Französisch",
    thema: "à, de oder ohne Präposition?", emoji: "🔗", farbe: "#2f5d8a",
    text: "Drei interaktive Aufgaben mit Sofort-Kontrolle: Verben nach der Präposition vor dem Infinitiv einordnen, dazu laisser und faire. Mit Tipps, Lernblatt und Quizlet-Set.",
    tags: ["Klasse 10", "3 Aufgaben", "Grammatik", "Infinitiv"] },

  { name: "Système politique", url: "/lernen/systeme_politique.html", bereich: "lernen", fach: "Französisch",
    thema: "Institutionen in Frankreich und Deutschland", emoji: "🏛️", farbe: "#2f5d8a",
    text: "Die Fünfte Republik und die Bundesrepublik im Vergleich: Zuordnungsaufgaben, Vergleichstabelle und Vokabeltraining Französisch–Deutsch. Begleitet ein Arbeitsblatt.",
    tags: ["Landeskunde", "Politik", "Vokabeln", "Vergleich"] },

  { name: "Natur und Mensch", url: "/lernen/natur_mensch.html", bereich: "lernen", fach: "Ethik",
    thema: "Wiederholung für die Klassenarbeit", emoji: "🌿", farbe: "#3a8f5c",
    text: "Fünf Stationen zum Verhältnis von Mensch und Natur, mit Selbstkontrolle und Fortschrittsanzeige.",
    tags: ["Klasse 10", "5 Stationen", "Wiederholung"] },
];

/* ------------------------------------------------------------------------ */

const KATALOG_CSS = `
:root{--bg:#f6f4ef;--card:#fff;--ink:#1d1d1f;--muted:#66666d;--line:#e4e1d8;--accent:#2f5d8a;
  --shadow:0 1px 2px rgba(0,0,0,.04),0 6px 18px rgba(0,0,0,.06)}
@media (prefers-color-scheme:dark){:root{--bg:#141416;--card:#1f1f23;--ink:#f1f1f3;--muted:#a0a0a8;
  --line:#2f2f35;--accent:#8db8e3;--shadow:0 1px 2px rgba(0,0,0,.3),0 6px 18px rgba(0,0,0,.35)}}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink);line-height:1.5}
.wrap{max-width:1000px;margin:0 auto;padding:44px 22px 36px}
.back{display:inline-block;color:var(--muted);text-decoration:none;font-size:.9rem;margin-bottom:22px}
.back:hover{color:var(--accent)}
header h1{font-size:clamp(1.9rem,4vw,2.6rem);margin:0 0 6px;letter-spacing:-.02em}
header p{margin:0;color:var(--muted);max-width:620px}
.controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:28px 0 4px}
.searchbox{position:relative;flex:1;min-width:230px}
.searchbox svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);opacity:.5}
.search{width:100%;padding:11px 40px 11px 38px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit}
.search:focus{outline:2px solid var(--accent);outline-offset:1px}
.kbd{position:absolute;right:10px;top:50%;transform:translateY(-50%);font-size:.75rem;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:1px 6px}
.chip{padding:8px 13px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:.88rem;cursor:pointer}
.chip[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
h2{display:flex;align-items:center;gap:10px;font-size:.78rem;text-transform:uppercase;letter-spacing:.12em;color:var(--muted);margin:32px 0 12px;font-weight:600}
h2 a{margin-left:auto;text-transform:none;letter-spacing:0;font-size:.85rem;color:var(--accent);text-decoration:none}
h2 a:hover{text-decoration:underline}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:12px}
.tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:9px;
  padding:16px 10px 13px;background:var(--card);border:1px solid var(--line);border-radius:14px;cursor:pointer;
  color:inherit;font:inherit;text-align:center;box-shadow:var(--shadow);transition:transform .14s ease,border-color .14s ease}
.tile:hover,.tile:focus-visible{transform:translateY(-2px);border-color:var(--c);outline:none}
.tile .ic{width:52px;height:52px;border-radius:13px;display:grid;place-items:center;font-size:1.6rem;
  background:color-mix(in srgb,var(--c) 15%,transparent);overflow:hidden}
.tile .ic img{width:100%;height:100%;object-fit:contain}
.tile .nm{font-weight:600;font-size:.92rem;line-height:1.25}
.tile .sb{font-size:.72rem;color:var(--muted);line-height:1.25}
.tile .dot{position:absolute;top:9px;right:9px;width:7px;height:7px;border-radius:50%;background:var(--c)}
[hidden]{display:none!important}
.search:focus~.kbd,.search:not(:placeholder-shown)~.kbd{display:none}
.empty{display:none;color:var(--muted);padding:28px 0}
mark{background:color-mix(in srgb,var(--accent) 25%,transparent);color:inherit;border-radius:3px}
footer{margin-top:52px;padding-top:18px;border-top:1px solid var(--line);color:var(--muted);font-size:.84rem}
footer a{color:inherit}

dialog{border:none;padding:0;border-radius:18px;max-width:min(620px,calc(100vw - 24px));width:100%;
  background:var(--card);color:var(--ink);box-shadow:0 24px 70px rgba(0,0,0,.35)}
dialog::backdrop{background:rgba(10,10,14,.55);backdrop-filter:blur(3px)}
dialog[open]{animation:pop .18s ease}
@keyframes pop{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}
.shot{position:relative;aspect-ratio:16/10;background:color-mix(in srgb,var(--c) 12%,var(--bg));overflow:hidden;border-radius:18px 18px 0 0}
.shot img{width:100%;height:100%;object-fit:cover;display:block}
.shot iframe{position:absolute;top:0;left:0;width:1280px;height:800px;border:0;transform-origin:0 0;pointer-events:none;background:#fff}
.shot .ph{position:absolute;inset:0;display:grid;place-items:center;font-size:4rem}
.shot .live{position:absolute;left:12px;bottom:12px;font-size:.72rem;padding:3px 9px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff}
.x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:none;background:rgba(0,0,0,.55);color:#fff;font-size:1.2rem;cursor:pointer;z-index:2}
.body{padding:20px 22px 22px}
.head{display:flex;gap:14px;align-items:center;margin-bottom:12px}
.head .ic{width:48px;height:48px;flex:none;border-radius:12px;display:grid;place-items:center;font-size:1.5rem;background:color-mix(in srgb,var(--c) 15%,transparent);overflow:hidden}
.head .ic img{width:100%;height:100%;object-fit:contain}
.head h3{margin:0;font-size:1.3rem}
.head .th{color:var(--c);font-size:.9rem;font-weight:500}
.body p{margin:0 0 14px;color:var(--muted)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px}
.tag{font-size:.75rem;padding:3px 9px;border-radius:99px;border:1px solid var(--line);color:var(--muted)}
.tag.f{color:var(--c);border-color:color-mix(in srgb,var(--c) 40%,transparent)}
.actions{display:flex;gap:8px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:11px;font-weight:600;font-size:.93rem;text-decoration:none;border:1px solid var(--line);color:var(--ink);background:transparent}
.btn.primary{background:var(--c);border-color:var(--c);color:#fff}
.btn:hover{filter:brightness(1.07)}
.url{margin-left:auto;align-self:center;font-size:.78rem;color:var(--muted)}
@media (max-width:520px){.url{display:none}}
`;

const Katalog = (() => {
  const metaCache = new Map();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Icon + Vorschaubild aus der Zielseite lesen (funktioniert, weil alles auf derselben Domain liegt). */
  function meta(e) {
    if (metaCache.has(e.url)) return metaCache.get(e.url);
    const p = (async () => {
      const key = "katalog-meta:" + e.url;
      try { const c = sessionStorage.getItem(key); if (c) return JSON.parse(c); } catch (_) {}
      const out = { icon: null, bild: null };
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
        const og = doc.querySelector('meta[property="og:image"],meta[name="twitter:image"]');
        if (og && og.content) out.bild = new URL(og.content, base).href;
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
      const img = new Image();
      img.alt = "";
      img.onload = () => { box.textContent = ""; box.appendChild(img); };
      img.src = m.icon;
    });
  }

  /* ---------- Menü (Dialog) ---------- */
  let dlg, aktiv;
  function baueDialog() {
    dlg = document.createElement("dialog");
    dlg.innerHTML = `
      <div class="shot"><button class="x" aria-label="Schließen">×</button><div class="ph"></div></div>
      <div class="body">
        <div class="head"><div class="ic"></div><div><h3></h3><div class="th"></div></div></div>
        <p></p><div class="tags"></div>
        <div class="actions">
          <a class="btn primary go">Öffnen →</a>
          <a class="btn tab" target="_blank" rel="noopener">In neuem Tab ↗</a>
          <span class="url"></span>
        </div>
      </div>`;
    document.body.appendChild(dlg);
    dlg.querySelector(".x").onclick = () => dlg.close();
    dlg.addEventListener("click", ev => { if (ev.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { const f = dlg.querySelector("iframe"); if (f) f.remove(); aktiv = null; });
    new ResizeObserver(skaliere).observe(dlg.querySelector(".shot"));
  }
  function skaliere() {
    const s = dlg && dlg.querySelector(".shot"), f = s && s.querySelector("iframe");
    if (f) f.style.transform = `scale(${s.clientWidth / 1280})`;
  }

  async function oeffne(e) {
    if (!dlg) baueDialog();
    aktiv = e;
    dlg.style.setProperty("--c", e.farbe);
    const shot = dlg.querySelector(".shot");
    shot.querySelectorAll("img,iframe,.live").forEach(n => n.remove());
    shot.querySelector(".ph").textContent = e.emoji || "📄";
    setzeIcon(dlg.querySelector(".head .ic"), e);
    dlg.querySelector("h3").textContent = e.name;
    dlg.querySelector(".th").textContent = e.thema || "";
    dlg.querySelector(".body p").textContent = e.text || "";
    dlg.querySelector(".tags").innerHTML =
      `<span class="tag f">${esc(e.fach || "")}</span>` + (e.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("");
    dlg.querySelector(".go").href = e.url;
    dlg.querySelector(".tab").href = e.url;
    dlg.querySelector(".url").textContent = location.host + e.url;
    dlg.showModal();
    dlg.querySelector(".go").focus();

    // Bild: eigenes bild → og:image der Seite → Live-Vorschau
    const m = await meta(e);
    if (aktiv !== e) return;
    const src = e.bild || m.bild;
    if (src && await bildLaedt(src)) {
      if (aktiv !== e) return;
      const img = new Image(); img.src = src; img.alt = "Vorschau von " + e.name;
      shot.appendChild(img);
    } else if (location.protocol.startsWith("http")) {
      const f = document.createElement("iframe");
      f.src = e.url; f.tabIndex = -1; f.title = "Vorschau"; f.setAttribute("aria-hidden", "true");
      f.setAttribute("loading", "eager");
      shot.appendChild(f);
      const tag = document.createElement("span"); tag.className = "live"; tag.textContent = "Live-Vorschau";
      shot.appendChild(tag);
      skaliere();
    }
  }

  /* ---------- Kacheln ---------- */
  function kachel(e) {
    const b = document.createElement("button");
    b.className = "tile"; b.type = "button";
    b.style.setProperty("--c", e.farbe);
    b.innerHTML = `<span class="dot"></span><span class="ic"></span><span class="nm"></span><span class="sb"></span>`;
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

  /* opts: { sektionen:[{titel, filter:fn, link?:{href,text}}], chips:bool } */
  function init(opts) {
    if (!document.getElementById("katalog-css")) {
      const st = document.createElement("style"); st.id = "katalog-css"; st.textContent = KATALOG_CSS;
      document.head.appendChild(st);
    }
    const root = document.getElementById("katalog");
    const q = document.getElementById("suche");
    const chipBox = document.getElementById("chips");
    const leer = document.getElementById("leer");

    const sek = opts.sektionen.map(s => {
      const el = document.createElement("section");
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
      if (ev.key === "/" && document.activeElement !== q && !(dlg && dlg.open)) { ev.preventDefault(); q.focus(); }
    });
    const start = new URLSearchParams(location.search).get("q");
    if (start) { q.value = start; }
    filtern();
  }

  return { init, oeffne, EINTRAEGE };
})();
