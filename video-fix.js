const nav = document.querySelector(".nav-actions");
if (nav && !document.getElementById("fjp-refresh-btn")) {
  const rb = document.createElement("button"); rb.id = "fjp-refresh-btn"; rb.className = "btn"; rb.textContent = "🔄 Refresh";
  rb.onclick = async () => { if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } location.reload(); };
  nav.prepend(rb);
}
const st = document.createElement("style"); st.textContent = ".sub-jp,.t-jp{display:block!important;visibility:visible!important;opacity:1!important;color:#fff!important}"; document.head.appendChild(st);
const ROLES = { "は":"topic marker","が":"subject marker","を":"object marker","に":"to / at / in","で":"at / by / with","の":"possessive ('s)","と":"and / with","へ":"toward","から":"from / because","まで":"until","も":"also / too","か":"question marker","ね":"right? / isn't it","よ":"emphasis","ます":"polite verb","ました":"polite past","ません":"polite negative","です":"is / am / are","でした":"was / were","て":"te-form connector","た":"past tense","ない":"negative" };
const cache = JSON.parse(localStorage.getItem("fjp_tr_v7") || "{}");
const API_URL = "https://" + "googleapis.com" + "/translate_a/single?client=gtx&sl=ja&tl=en&dt=t&dt=rm&q=";
async function analyzeJA(txt) {
  if (!txt) return { en: "", rom: "" };
  if (cache[txt]) return cache[txt];
  const res = await fetch(API_URL + encodeURIComponent(txt)).then(r => r.json()).catch(() => null);
  if (!Array.isArray(res?.[0])) return { en: "", rom: "" };
  const en = res[0].map(x => typeof x?.[0] === "string" ? x[0] : "").join("").trim();
  const rom = res[0].map(x => typeof x?.[3] === "string" ? x[3] : (typeof x?.[2] === "string" ? x[2] : "")).join(" ").trim();
  const out = { en, rom };
  if (en || rom) { cache[txt] = out; localStorage.setItem("fjp_tr_v7", JSON.stringify(cache)); }
  return out;
}
document.getElementById("breakdown-chips")?.addEventListener("click", async e => {
  const btn = e.target.closest(".word-chip"); if (!btn) return; e.stopImmediatePropagation();
  const w = btn.textContent.trim(), mBox = document.getElementById("meaning-box"), mText = document.getElementById("meaning-text");
  if (typeof speakJP === "function") speakJP(w); mBox.style.display = "flex"; mText.innerHTML = `<strong>${w}</strong> — Translating...`;
  const { en, rom } = await analyzeJA(w); const role = ROLES[w] ? ` (${ROLES[w]})` : "";
  mText.innerHTML = `<strong>${w}</strong> [${rom || (typeof toRomaji === "function" ? toRomaji(w) : w)}] — ${en || "—"}${role}`;
}, true);
let lastStructJP = "";
async function renderStructure(force = false) {
  const sd = document.getElementById("drawer-struct"), body = document.getElementById("struct-body");
  if (!sd || !sd.classList.contains("open")) return;
  const jp = document.getElementById("sub-jp")?.textContent?.trim() || "";
  if (!jp || jp === "動画を追加してください" || (!force && jp === lastStructJP)) return;
  lastStructJP = jp;
  const words = (typeof Intl !== "undefined" && Intl.Segmenter) ? Array.from(new Intl.Segmenter("ja", { granularity: "word" }).segment(jp)).filter(s => s.isWordLike).map(s => s.segment) : jp.split(/\s+/);
  body.innerHTML = "<span style='color:var(--text-dim)'>Translating every word...</span>";
  const cards = await Promise.all(words.map(async w => { const { en, rom } = await analyzeJA(w); const rText = rom || (typeof toRomaji === "function" ? toRomaji(w) : w); const role = ROLES[w] ? `<div style="font-size:0.7rem;color:#38bdf8;margin-top:2px">${ROLES[w]}</div>` : ""; return `<div style="background:var(--surface-2);border:1px solid var(--border);border-radius:8px;padding:7px 10px;min-width:92px"><div style="font-weight:700;font-size:1rem;color:#fff">${w}</div><div style="font-size:0.76rem;color:var(--accent)">${rText}</div><div style="font-size:0.78rem;color:#e2e8f0;margin-top:2px">${en || "—"}</div>${role}</div>`; }));
  if (document.getElementById("sub-jp")?.textContent?.trim() === jp) body.innerHTML = cards.join("");
}
const dock = document.querySelector(".control-dock .dock-group:last-child"), blankDrawer = document.getElementById("drawer-blank");
if (dock && blankDrawer && !document.getElementById("btn-struct")) {
  const sb = document.createElement("button"); sb.id = "btn-struct"; sb.className = "icon-btn"; sb.textContent = "📐 Structure"; dock.appendChild(sb);
  const sd = document.createElement("div"); sd.id = "drawer-struct"; sd.className = "study-drawer"; sd.innerHTML = `<div class="drawer-top"><span>📐 Live Word-by-Word Meaning & Sentence Structure</span></div><div id="struct-body" style="display:flex;flex-wrap:wrap;gap:8px"></div>`; blankDrawer.after(sd);
  sb.onclick = () => { const open = !sd.classList.contains("open"); document.querySelectorAll(".study-drawer").forEach(d => d.classList.remove("open")); document.querySelectorAll(".control-dock .icon-btn").forEach(b => b.classList.remove("on")); if (open) { sd.classList.add("open"); sb.classList.add("on"); renderStructure(true); } };
}
async function syncLoop() {
  const jpEl = document.getElementById("sub-jp"), romEl = document.getElementById("sub-romaji"), enEl = document.getElementById("sub-en");
  const jp = jpEl?.textContent?.trim(); if (!jp || jp === "動画を追加してください") return;
  renderStructure(false);
  const { en, rom } = await analyzeJA(jp);
  if (jpEl.textContent.trim() === jp) { if (rom && romEl) romEl.textContent = rom; if (en && enEl) enEl.textContent = en; }
  document.querySelectorAll(".t-card").forEach(async c => { const tJp = c.querySelector(".t-jp")?.textContent?.trim(), tRom = c.querySelector(".t-romaji"); if (tJp && tRom && !tRom.dataset.fixed && /[\u4E00-\u9FAF]/.test(tJp)) { tRom.dataset.fixed = "1"; const r = await analyzeJA(tJp); if (r.rom) tRom.textContent = r.rom; } });
}
new MutationObserver(syncLoop).observe(document.getElementById("sub-jp"), { childList: true, characterData: true, subtree: true }); setInterval(syncLoop, 900);
