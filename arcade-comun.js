/* Eternos Arcade · piezas comunes de los juegos de cada deporte
   - Clubes de Bailén con sus colores y escudos
   - Lienzo que se adapta a la pantalla (960x540 lógicos)
   - Jugadores cabezones, sonidos, medallas de la Liga Eternos (en este dispositivo) */
(function () {
  const CLUBES = {
    cab: { nombre: "Club Atlético Bailén 1808", corto: "Atlético", cam: "#F2B705", pan: "#1E1E1E", num: "#1E1E1E", escudo: "img/clubes/cab.png", deporte: "futbol" },
    rec: { nombre: "Recreativo de Bailén C.F.", corto: "Recre", cam: "#D0202E", pan: "#1F3A8A", num: "#FFFFFF", escudo: "img/clubes/recreativo.png", deporte: "futbol" },
    fs:  { nombre: "CD Bailén 2008 FS", corto: "Bailén 2008", cam: "#12A39A", pan: "#0B2E2C", num: "#FFFFFF", escudo: "img/clubes/fs2008.svg", deporte: "futsal" },
    bm:  { nombre: "Club Balonmano Bailén", corto: "Balonmano", cam: "#1E8A4C", pan: "#FFFFFF", num: "#FFFFFF", escudo: "img/clubes/balonmano.png", deporte: "balonmano" },
    ub:  { nombre: "Unión Baloncesto Bailén", corto: "UB Bailén", cam: "#7D1A3A", pan: "#7D1A3A", num: "#F2C14E", escudo: "img/clubes/ub.png", deporte: "baloncesto" },
    cv:  { nombre: "Club Voleibol Bailén", corto: "CV Bailén", cam: "#1E6FD9", pan: "#0B3A80", num: "#FFFFFF", escudo: "img/clubes/voleibol.svg", deporte: "voleibol" },
    at:  { nombre: "Club Atletismo Bailén", corto: "Atletismo", cam: "#F07A1A", pan: "#2A1A0E", num: "#FFFFFF", escudo: "img/clubes/atletismo.svg", deporte: "atletismo" },
    au:  { nombre: "Ali Up Bailén", corto: "Ali Up", cam: "#8A4FD8", pan: "#3F1C78", num: "#FFFFFF", escudo: "img/clubes/aliup.svg", deporte: "adaptado" },
  };
  const PIELES = ["#F1C9A5", "#E0AC80", "#C68B5E", "#9A6440", "#6B4429"];
  const PELOS = ["#2B1D14", "#4A3020", "#7A4E2A", "#C9A15A", "#1A1A1A", "#8C3B1F"];

  /* ---------- lienzo ---------- */
  function lienzo(canvas, W = 960, H = 540) {
    const ctx = canvas.getContext("2d");
    const L = { ctx, W, H, k: 1, canvas };
    function ajusta() {
      const caja = canvas.parentElement.getBoundingClientRect();
      const k = Math.min(caja.width / W, caja.height / H);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = Math.floor(W * k) + "px"; canvas.style.height = Math.floor(H * k) + "px";
      canvas.width = Math.floor(W * k * dpr); canvas.height = Math.floor(H * k * dpr);
      L.k = k * dpr; ctx.setTransform(L.k, 0, 0, L.k, 0, 0);
    }
    L.punto = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
    L.limpia = () => { ctx.setTransform(L.k, 0, 0, L.k, 0, 0); };
    window.addEventListener("resize", ajusta); if (window.ResizeObserver) new ResizeObserver(ajusta).observe(canvas.parentElement); ajusta();
    return L;
  }

  /* ---------- dibujo ---------- */
  function redondo(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
  // Cabezón: (x,y) = pies. s = escala (1 ≈ 110 px de alto). o = {cam, pan, num, piel, pelo, dorsal, dir, espalda, brazos, pierna, gorro}
  function cabezon(ctx, x, y, s, o = {}) {
    const dir = o.dir || 1, piel = o.piel || PIELES[1];
    ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
    // sombra
    ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(0, 0, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
    // piernas
    const pa = o.pierna || 0;
    ctx.strokeStyle = piel; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-6, -26); ctx.lineTo(-7 - pa * 9, -4); ctx.moveTo(6, -26); ctx.lineTo(7 + pa * 9, -4); ctx.stroke();
    ctx.fillStyle = "#151515";
    ctx.beginPath(); ctx.ellipse(-8 - pa * 9, -3, 7, 4, 0, 0, Math.PI * 2); ctx.ellipse(8 + pa * 9, -3, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
    // pantalón
    ctx.fillStyle = o.pan || "#222"; redondo(ctx, -15, -38, 30, 16, 4); ctx.fill();
    // brazos
    const br = o.brazos == null ? 0.3 : o.brazos; // 0 abajo · 1 arriba
    ctx.strokeStyle = piel; ctx.lineWidth = 6;
    const ay = -58 + 4, by = -38 - br * 46, bx = 24 - br * 6;
    ctx.beginPath(); ctx.moveTo(-14, ay); ctx.lineTo(-bx, by + (o.brazoIzq != null ? (1 - o.brazoIzq) * 40 : 0)); ctx.moveTo(14, ay); ctx.lineTo(bx, by); ctx.stroke();
    // camiseta
    ctx.fillStyle = o.cam || "#888"; redondo(ctx, -17, -64, 34, 30, 7); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(-17, -40, 34, 4);
    if (o.dorsal != null && o.espalda) { ctx.fillStyle = o.num || "#fff"; ctx.font = "900 17px 'Big Shoulders Display',Impact,sans-serif"; ctx.textAlign = "center"; ctx.save(); ctx.scale(dir, 1); ctx.fillText(o.dorsal, 0, -43); ctx.restore(); }
    // cabeza
    const hy = -92;
    ctx.fillStyle = piel; ctx.beginPath(); ctx.arc(0, hy, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = o.pelo || PELOS[0];
    if (o.espalda) { ctx.beginPath(); ctx.arc(0, hy, 30.5, Math.PI * 1.05, Math.PI * 2.0 + 0.0); ctx.lineTo(30, hy + 6); ctx.arc(0, hy, 30, 0.2, Math.PI - 0.2); ctx.closePath(); ctx.globalAlpha = .9; ctx.fill(); ctx.globalAlpha = 1; }
    else if (o.cara) { // cara de la foto del cromo
      ctx.save(); ctx.scale(dir, 1); ctx.drawImage(o.cara, -31, hy - 31, 62, 62); ctx.restore();
      ctx.lineWidth = 4; ctx.strokeStyle = o.cam || "#888"; ctx.beginPath(); ctx.arc(0, hy, 31, 0, Math.PI * 2); ctx.stroke();
    }
    else { ctx.beginPath(); ctx.arc(0, hy - 2, 31, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(12, hy - 18, -26, hy - 8); ctx.closePath(); ctx.fill();
      if (o.coleta) { ctx.beginPath(); ctx.ellipse(-30, hy - 4, 8, 14, 0.4, 0, Math.PI * 2); ctx.fill(); }
      // cara
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(8, hy + 2, 7, 8, 0, 0, Math.PI * 2); ctx.ellipse(-8, hy + 2, 7, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1a1a1a"; const mx = (o.mira || 0) * 3; ctx.beginPath(); ctx.arc(10 + mx, hy + 3, 3.6, 0, Math.PI * 2); ctx.arc(-6 + mx, hy + 3, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(60,20,10,.7)"; ctx.lineWidth = 2.4; ctx.beginPath();
      if (o.cara === "ok") ctx.arc(3, hy + 13, 7, 0.15 * Math.PI, 0.85 * Math.PI); else if (o.cara === "mal") ctx.arc(3, hy + 21, 6, 1.2 * Math.PI, 1.8 * Math.PI); else { ctx.moveTo(-2, hy + 16); ctx.lineTo(8, hy + 16); }
      ctx.stroke();
    }
    if (o.gorro) { ctx.fillStyle = "#D0202E"; ctx.beginPath(); ctx.moveTo(-28, hy - 14); ctx.quadraticCurveTo(4, hy - 60, 30, hy - 14); ctx.fill(); ctx.fillStyle = "#fff"; redondo(ctx, -30, hy - 18, 60, 9, 4); ctx.fill(); ctx.beginPath(); ctx.arc(10, hy - 46, 6, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function jugadorDe(club, k = 0) {
    const C = CLUBES[club] || CLUBES.cab;
    return { cam: C.cam, pan: C.pan, num: C.num, piel: PIELES[(k * 3 + club.length) % PIELES.length], pelo: PELOS[(k * 2 + club.charCodeAt(0)) % PELOS.length], coleta: k % 3 === 1 };
  }
  function rival(nombre, cam, pan, num = "#fff") { return { nombre, corto: nombre, cam, pan, num }; }

  /* ---------- caras de los cromos (igual que gOLEO) ----------
     Foto real solo si el equipo es de mayores o si la familia autorizó usarla en el juego (j.juego).
     En modo demo se usan los avatares dibujados de la demo. Si no hay foto, cara dibujada. */
  let DATOS = null;
  async function datos() {
    if (DATOS) return DATOS;
    for (const u of ["/api/cromos", "cromos.json"]) {
      try { const r = await fetch(u, { cache: "no-store" }); if (r.ok) { DATOS = (await r.json()).equipos || []; break; } } catch {}
    }
    DATOS = DATOS || [];
    if (window.Demo && Demo.activo) DATOS = Demo.rellena(DATOS);
    return DATOS;
  }
  function svgDemo(p) {
    let s = Demo.avatar(p);
    s = s.replace(/viewBox="[^"]*"/, 'viewBox="40 44 120 120"').replace(/preserveAspectRatio="[^"]*"/, "").replace("<svg ", '<svg width="240" height="240" ');
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  }
  function caraDe(j, adulto) {
    const real = j.foto && !String(j.foto).startsWith("data:") && (adulto || j.juego);
    const src = real ? j.foto : (j._p && window.Demo && Demo.avatar) ? svgDemo({ ...j._p, dorsal: null }) : null;
    if (!src) return Promise.resolve(null);
    return new Promise(res => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas"); c.width = c.height = 96; const g = c.getContext("2d");
        g.beginPath(); g.arc(48, 48, 47, 0, 7); g.clip(); g.fillStyle = "#24345e"; g.fillRect(0, 0, 96, 96);
        if (real) {
          const [ex, ey] = (j.encuadre || "50% 30%").split(" ").map(v => parseFloat(v) / 100 || 0.5);
          const s = Math.min(img.width, img.height) * (j.zoom || 0.55), cl = (v, a, b) => Math.max(a, Math.min(b, v));
          g.drawImage(img, cl(img.width * ex - s / 2, 0, img.width - s), cl(img.height * ey - s / 2, 0, img.height - s), s, s, 0, 0, 96, 96);
        } else g.drawImage(img, 0, 0, 96, 96);
        res(c);
      };
      img.onerror = () => res(null);
      img.src = src;
    });
  }
  // Plantilla de un club para un juego: prefiere sus equipos del deporte del juego.
  // Devuelve [{nombre, dorsal, cara (canvas o null), piel, pelo, coleta}] con al menos n jugadores.
  async function plantilla(club, deporte, n = 5) {
    const eqs = (await datos()).filter(e => e.club === club);
    eqs.sort((a, b) => ((b.deporte || "futbol") === deporte) - ((a.deporte || "futbol") === deporte) || (a.menores - b.menores));
    const js = [];
    for (const eq of eqs) for (const j of eq.jugadores || []) {
      if (/entrenador|m[ií]ster|delegad/i.test(j.posicion || "")) continue;
      js.push({ j, adulto: !eq.menores });
    }
    // primero los que tienen cara
    const caras = await Promise.all(js.slice(0, 40).map(({ j, adulto }) => caraDe(j, adulto)));
    const lista = js.slice(0, 40).map(({ j }, k) => ({ nombre: (j.nombre || "").split(" ")[0], dorsal: j.dorsal ?? k + 1, cara: caras[k], ...jugadorDe(club, k) }))
      .sort((a, b) => !!b.cara - !!a.cara);
    // en modo demo, los clubes sin cromos todavía reciben caras de ejemplo dibujadas
    const demo = window.Demo && Demo.activo && Demo.avatar;
    const PELOS_DEMO = ["corto", "coleta", "rizado", "largo"];
    for (let k = lista.length; k < n; k++) {
      const base = jugadorDe(club, k);
      const cara = demo ? await caraDe({ _p: { piel: (k * 3 + club.length) % 5, pelo: PELOS_DEMO[k % 4], colorPelo: base.pelo, ropa: base.cam } }, false) : null;
      lista.push({ nombre: "", dorsal: k + 4, cara, ...base });
    }
    return lista;
  }
  // retrato redondo grande (para el marcador)
  function retrato(ctx, x, y, r, jug, color) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = "#24345e"; ctx.fill();
    if (jug && jug.cara) { ctx.clip(); ctx.drawImage(jug.cara, x - r, y - r, r * 2, r * 2); }
    else if (jug) { ctx.fillStyle = jug.piel; ctx.beginPath(); ctx.arc(x, y + r * 0.15, r * 0.7, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = jug.pelo; ctx.beginPath(); ctx.arc(x, y, r * 0.72, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); }
    ctx.restore(); ctx.lineWidth = Math.max(3, r * 0.12); ctx.strokeStyle = color || "#fff"; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }

  /* ---------- sonido ---------- */
  let AC = null, sonidoOn = (() => { try { return localStorage.getItem("eternos-arcade-sonido") !== "0"; } catch { return true; } })();
  function tono(f, t = 0.12, tipo = "square", vol = 0.08, desliza = 0) {
    if (!sonidoOn) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime;
      o.type = tipo; o.frequency.setValueAtTime(f, n); if (desliza) o.frequency.exponentialRampToValueAtTime(Math.max(40, f + desliza), n + t);
      g.gain.setValueAtTime(vol, n); g.gain.exponentialRampToValueAtTime(0.0001, n + t);
      o.connect(g).connect(AC.destination); o.start(n); o.stop(n + t + 0.02);
    } catch {}
  }
  function ruido(t = 0.25, vol = 0.12) {
    if (!sonidoOn) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const b = AC.createBuffer(1, AC.sampleRate * t, AC.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const s = AC.createBufferSource(), g = AC.createGain(); g.gain.value = vol; s.buffer = b; s.connect(g).connect(AC.destination); s.start();
    } catch {}
  }
  const SON = {
    bip: () => tono(660, 0.07),
    golpe: () => { tono(140, 0.12, "triangle", 0.2, -80); ruido(0.06, 0.08); },
    bote: () => tono(220, 0.09, "sine", 0.18, -100),
    silbato: () => { tono(2100, 0.18, "square", 0.05); setTimeout(() => tono(2300, 0.28, "square", 0.05), 190); },
    bien: () => [523, 659, 784].forEach((f, i) => setTimeout(() => tono(f, 0.14, "square", 0.07), i * 90)),
    mal: () => tono(200, 0.35, "sawtooth", 0.06, -120),
    moneda: () => { tono(988, 0.06); setTimeout(() => tono(1319, 0.12), 60); },
    ole: () => ruido(0.9, 0.14),
    pistola: () => ruido(0.18, 0.3),
    salto: () => tono(420, 0.15, "square", 0.05, 380),
  };
  function sonido(n) { (SON[n] || SON.bip)(); }
  function botonSonido(btn) {
    const pinta = () => btn.textContent = sonidoOn ? "🔊" : "🔇";
    btn.onclick = () => { sonidoOn = !sonidoOn; try { localStorage.setItem("eternos-arcade-sonido", sonidoOn ? "1" : "0"); } catch {} pinta(); sonido("bip"); };
    pinta();
  }

  /* ---------- Liga Eternos (guardada en este dispositivo) ---------- */
  const CLAVE = "eternos-arcade-v1";
  const lee = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; } };
  const guarda = d => { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch {} };
  function guardaMarca(juego, v, mayorMejor = true) {
    const d = lee(); d.records = d.records || {}; const r = d.records[juego];
    const nuevo = r == null || (mayorMejor ? v > r : v < r); if (nuevo) d.records[juego] = v; guarda(d);
    return { nuevo, record: d.records[juego] };
  }
  // medalla: "oro" | "plata" | "bronce" | null  → puntos 5/3/2, jugar suma 1
  function apunta(juego, club, medalla, marca, mayorMejor = true) {
    const d = lee(); d.clubes = d.clubes || {}; d.records = d.records || {};
    const c = d.clubes[club] = d.clubes[club] || { oro: 0, plata: 0, bronce: 0, puntos: 0, partidas: 0 };
    c.partidas++; c.puntos += medalla === "oro" ? 5 : medalla === "plata" ? 3 : medalla === "bronce" ? 2 : 1;
    if (medalla) c[medalla]++;
    let nuevo = false;
    if (marca != null) { const r = d.records[juego]; if (r == null || (mayorMejor ? marca > r : marca < r)) { d.records[juego] = marca; nuevo = true; } }
    guarda(d);
    return { nuevo, record: d.records[juego] };
  }
  function liga() { const d = lee(); return Object.entries(CLUBES).map(([id, C]) => ({ id, ...C, ...(d.clubes && d.clubes[id] || { oro: 0, plata: 0, bronce: 0, puntos: 0, partidas: 0 }) })).sort((a, b) => b.puntos - a.puntos || b.oro - a.oro); }
  function record(juego) { const d = lee(); return d.records && d.records[juego]; }

  /* ---------- paneles ---------- */
  function panel(capa, html) { capa.innerHTML = html ? `<div class="panel-j">${html}</div>` : ""; return capa.firstElementChild; }
  // Selector de club: primero los de este deporte
  function eligeClub(capa, { titulo, texto, casa = [], alElegir }) {
    const orden = Object.keys(CLUBES).sort((a, b) => (casa.includes(b) ? 1 : 0) - (casa.includes(a) ? 1 : 0));
    const p = panel(capa, `<h2>${titulo}</h2><p>${texto}</p>
      <div class="sub">Elige tu club · las medallas suman para él</div>
      <div class="rejilla">${orden.map(id => { const C = CLUBES[id]; return `<button class="opcion ${casa.includes(id) ? "casa" : ""}" style="--oc:${C.cam}" data-club="${id}"><img src="${C.escudo}" alt="">${C.corto}<small>${casa.includes(id) ? "Club de casa" : "Invitado"}</small></button>`; }).join("")}</div>`);
    p.querySelectorAll("[data-club]").forEach(b => b.onclick = () => { sonido("bip"); alElegir(b.dataset.club); });
  }
  function eligeRival(capa, { titulo = "Elige rival", rivales, alElegir, volver }) {
    const p = panel(capa, `<h2>${titulo}</h2><p>Cuanto más abajo, más difícil.</p>
      <div class="rejilla">${rivales.map((r, i) => `<button class="opcion" style="--oc:${r.cam}" data-i="${i}"><span class="em">${["🙂", "😤", "🔥", "👑"][Math.min(3, Math.floor(i / Math.max(1, rivales.length / 4)))]}</span>${r.nombre}<small>Nivel ${i + 1}</small></button>`).join("")}</div>
      ${volver ? `<button class="btn-j linea" data-volver>← Cambiar club</button>` : ""}`);
    p.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { sonido("bip"); alElegir(+b.dataset.i); });
    const v = p.querySelector("[data-volver]"); if (v) v.onclick = volver;
  }
  function resultado(capa, { titulo, marcador, medalla, texto, otra, record }) {
    const m = { oro: "🥇", plata: "🥈", bronce: "🥉" }[medalla] || "🎽";
    const p = panel(capa, `<div class="medalla">${m}</div><h2>${titulo}</h2>${marcador ? `<div class="marcador-g">${marcador}</div>` : ""}<p>${texto || ""}</p>
      ${record ? `<p class="nota-j">${record}</p>` : ""}
      <div><button class="btn-j" data-otra>↻ Otra vez</button><a class="btn-j linea" href="arcade.html">🕹️ Arcade</a></div>
      <p class="nota-j">${medalla ? `+${medalla === "oro" ? 5 : medalla === "plata" ? 3 : 2} puntos` : "+1 punto"} para tu club en la Liga Eternos</p>`);
    p.querySelector("[data-otra]").onclick = otra;
    if (medalla === "oro") sonido("ole");
  }

  // bucle de juego con dt acotado
  function bucle(paso) { let t0 = performance.now(); function f(t) { const dt = Math.min(0.033, (t - t0) / 1000); t0 = t; requestAnimationFrame(f); try { paso(dt, t / 1000); } catch (e) { console.error(e); } } requestAnimationFrame(f); }
  function cargaImg(src) { return new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }); }
  const ESCUDOS = {};
  async function escudos() { await Promise.all(Object.entries(CLUBES).map(async ([id, C]) => ESCUDOS[id] = await cargaImg(C.escudo))); return ESCUDOS; }
  function vibra(ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch {} }
  // valla de Oleo Telecom (patrocinador de la web)
  function vallaOleo(ctx, x, y, w, h) {
    ctx.fillStyle = "#658049"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#fff"; ctx.font = `900 ${Math.floor(h * 0.62)}px 'Big Shoulders Display',Impact,sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("OLEO TELECOM", x + w / 2, y + h / 2 + 1); ctx.textBaseline = "alphabetic";
  }

  window.Arcade = { CLUBES, PIELES, PELOS, lienzo, cabezon, jugadorDe, rival, plantilla, retrato, datos, marca: guardaMarca, redondo, sonido, botonSonido, apunta, liga, record, panel, eligeClub, eligeRival, resultado, bucle, cargaImg, escudos, ESCUDOS, vibra, vallaOleo };
})();
