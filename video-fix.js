const nav = document.querySelector(".nav-actions");
if (nav && !document.getElementById("fjp-refresh-btn")) {
  const rb = document.createElement("button"); rb.id = "fjp-refresh-btn"; rb.className = "btn"; rb.textContent = "🔄 Refresh";
  rb.onclick = async () => { if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } location.reload(true); };
  nav.prepend(rb);
}
const st = document.createElement("style");
st.textContent = `
  .sub-jp,.sub-romaji,#fjp-en-sub,.t-jp,.t-en{display:block!important;visibility:visible!important;opacity:1!important}
  .sub-jp,.t-jp{color:#fff!important}
  #fjp-en-sub,.t-en{color:#cbd5e1!important;font-size:0.98rem!important;margin-top:3px!important}
  .hide-en #fjp-en-sub{display:none!important}
  .video-wrapper,.player-box{aspect-ratio:16/9!important;height:auto!important;max-height:none!important;width:100%!important}
  .video-wrapper iframe,.player-box iframe{width:100%!important;height:100%!important}
  #drawer-struct{display:none;background:var(--surface, #161b26);border:1px solid var(--border, #263042);border-radius:10px;padding:8px 10px;margin-bottom:8px}
  #drawer-struct.open{display:block!important}
  #drawer-struct .drawer-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:0.8rem;font-weight:700;color:#38bdf8}
  #struct-body{display:flex!important;flex-wrap:wrap!important;gap:6px!important;max-height:34vh;overflow-y:auto}
  .s-card{background:var(--surface-2, #1e2636);border:1px solid var(--border, #263042);border-radius:7px;padding:5px 8px;min-width:78px;line-height:1.2}
  .s-jp{font-weight:700;font-size:0.92rem;color:#fff}
  .s-rom{font-size:0.72rem;color:var(--accent, #38bdf8)}
  .s-en{font-size:0.74rem;color:#e2e8f0}
  .s-role{font-size:0.65rem;color:#38bdf8}
`;
document.head.appendChild(st);
const ROLES = { "は":"topic","が":"subject","を":"object","に":"to/at/in","で":"at/by/with","の":"'s (of)","と":"and/with","へ":"toward","から":"from","まで":"until","も":"also","か":"question","ね":"right?","よ":"emphasis","ます":"polite","ました":"past polite","ません":"negative","です":"is/am/are","でした":"was/were","て":"te-form","た":"past","ない":"not" };
const cache = JSON.parse(localStorage.getItem("fjp_tr_v12") || "{}");
const G_URL = "https://" + "translate." + "googleapis.com" + "/translate_a/single?client=gtx&sl=ja&tl=en&dt=t&dt=rm&q=";
const M_URL = "https://" + "api.mymemory." + "translated.net/get?langpair=ja|en&q=";
const J_URL = "https://" + "jotoba." + "de/api/search/words";
const KM = {きゃ:"kya",きゅ:"kyu",きょ:"kyo",しゃ:"sha",しゅ:"shu",しょ:"sho",ちゃ:"cha",ちゅ:"chu",ちょ:"cho",にゃ:"nya",にゅ:"nyu",にょ:"nyo",ひゃ:"hya",ひゅ:"hyu",ひょ:"hyo",みゃ:"mya",みゅ:"myu",みょ:"myo",りゃ:"rya",りゅ:"ryu",りょ:"ryo",ぎゃ:"gya",ぎゅ:"gyu",ぎょ:"gyo",じゃ:"ja",じゅ:"ju",じょ:"jo",びゃ:"bya",びゅ:"byu",びょ:"byo",ぴゃ:"pya",ぴゅ:"pyu",ぴょ:"pyo",てぃ:"ti",でぃ:"di",ふぁ:"fa",ふぃ:"fi",ふぇ:"fe",ふぉ:"fo",あ:"a",い:"i",う:"u",え:"e",お:"o",か:"ka",き:"ki",く:"ku",け:"ke",こ:"ko",さ:"sa",し:"shi",す:"su",せ:"se",そ:"so",た:"ta",ち:"chi",つ:"tsu",て:"te",と:"to",な:"na",に:"ni",ぬ:"nu",ね:"ne",の:"no",は:"ha",ひ:"hi",ふ:"fu",へ:"he",ほ:"ho",ま:"ma",み:"mi",む:"mu",め:"me",も:"mo",や:"ya",ゆ:"yu",よ:"yo",ら:"ra",り:"ri",る:"ru",れ:"re",ろ:"ro",わ:"wa",を:"o",ん:"n",が:"ga",ぎ:"gi",ぐ:"gu",げ:"ge",ご:"go",ざ:"za",じ:"ji",ず:"zu",ぜ:"ze",ぞ:"zo",だ:"da",ぢ:"ji",づ:"zu",で:"de",ど:"do",ば:"ba",び:"bi",ぶ:"bu",べ:"be",ぼ:"bo",ぱ:"pa",ぴ:"pi",ぷ:"pu",ぺ:"pe",ぽ:"po","。":".","、":",","！":"!","？":"?"};
function kanaToRom(t) {
  let s = t.replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)), r = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s.slice(i, i + 2);
    if (c === "っ") { const nx = KM[s.slice(i + 1, i + 3)] || KM[s[i + 1]] || ""; r += nx ? nx[0] : ""; continue; }
    if (c === "ー") { r += r.slice(-1); continue; }
    if (KM[n]) { r += KM[n]; i++; continue; }
    r += KM[c] !== undefined ? KM[c] : c;
  }
  return r;
}
async function lookupWord(w) {
  if (cache["w_" + w]) return cache["w_" + w];
  const jRes = await fetch(J_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query: w, language: "English", no_english: false }) }).then(r => r.json()).catch(() => null);
  const top = jRes?.words?.[0], kana = top?.reading?.kana || "", en = top?.senses?.[0]?.glosses?.slice(0, 2).join(", ") || ROLES[w] || "", rom = kana ? kanaToRom(kana) : kanaToRom(w), out = { rom, en };
  if (kana || en) { cache["w_" + w] = out; localStorage.setItem("fjp_tr_v12", JSON.stringify(cache)); }
  return out;
}
async function analyzeJA(txt) {
  if (!txt) return { en: "", rom: "" };
  if (cache[txt] && cache[txt].en && !/[\u4E00-\u9FAF]/.test(cache[txt].rom)) return cache[txt];
  const segs = (typeof Intl !== "undefined" && Intl.Segmenter) ? Array.from(new Intl.Segmenter("ja", { granularity: "word" }).segment(txt)) : [{ segment: txt, isWordLike: true }];
  const wordData = await Promise.all(segs.map(async s => !s.isWordLike ? { rom: kanaToRom(s.segment), en: "" } : (!/[\u4E00-\u9FAF]/.test(s.segment) ? { rom: kanaToRom(s.segment), en: ROLES[s.segment] || "" } : await lookupWord(s.segment))));
  const rom = wordData.map(d => d.rom).join(" ").replace(/\s+([.,!?])/g, "$1").trim();
  let en = "";
  const gRes = await fetch(G_URL + encodeURIComponent(txt)).then(r => r.json()).catch(() => null);
  if (Array.isArray(gRes?.[0])) en = gRes[0].map(x => typeof x?.[0] === "string" ? x[0] : "").join("").trim();
  if (!en) { const mRes = await fetch(M_URL + encodeURIComponent(txt)).then(r => r.json()).catch(() => null); en = mRes?.responseData?.translatedText || ""; }
  if (!en) en = wordData.map(d => d.en).filter(Boolean).join(" • ");
  const out = { en, rom };
  if (en || rom) { cache[txt] = out; localStorage.setItem("fjp_tr_v12", JSON.stringify(cache)); }
  return out;
}
document.getElementById("breakdown-chips")?.addEventListener("click", async e => {
  const btn = e.target.closest(".word-chip"); if (!btn) return; e.stopImmediatePropagation();
  const w = btn.textContent.trim(), mBox = document.getElementById("meaning-box"), mText = document.getElementById("meaning-text");
  if (typeof speakJP === "function") speakJP(w); mBox.style.display = "flex"; mText.innerHTML = `<strong>${w}</strong> — Translating...`;
  const { en, rom } = await lookupWord(w), role = ROLES[w] ? ` (${ROLES[w]})` : "";
  mText.innerHTML = `<strong>${w}</strong> [${rom}] — ${en || "—"}${role}`;
}, true);
let lastStructJP = "";
async function renderStructure(force = false) {
  const sd = document.getElementById("drawer-struct"), body = document.getElementById("struct-body");
  if (!sd || !sd.classList.contains("open")) return;
  const jp = document.getElementById("sub-jp")?.textContent?.trim() || "";
  if (!jp || jp === "動画を追加してください" || (!force && jp === lastStructJP)) return;
  lastStructJP = jp;
  const words = (typeof Intl !== "undefined" && Intl.Segmenter) ? Array.from(new Intl.Segmenter("ja", { granularity: "word" }).segment(jp)).filter(s => s.isWordLike).map(s => s.segment) : jp.split(/\s+/);
  body.innerHTML = "<span style='color:var(--text-dim);font-size:0.8rem'>Translating...</span>";
  const cards = await Promise.all(words.map(async w => { const { en, rom } = await lookupWord(w), role = ROLES[w] ? `<div class="s-role">${ROLES[w]}</div>` : ""; return `<div class="s-card"><div class="s-jp">${w}</div><div class="s-rom">${rom}</div><div class="s-en">${en || "—"}</div>${role}</div>`; }));
  if (document.getElementById("sub-jp")?.textContent?.trim() === jp) body.innerHTML = cards.join("");
}
const dock = document.querySelector(".control-dock .dock-group:last-child"), sideCol = document.querySelector(".t-card")?.parentElement || document.getElementById("drawer-blank")?.parentElement;
if (dock && sideCol && !document.getElementById("btn-struct")) {
  const sb = document.createElement("button"); sb.id = "btn-struct"; sb.className = "icon-btn on"; sb.textContent = "📐 Structure"; dock.appendChild(sb);
  const sd = document.createElement("div"); sd.id = "drawer-struct"; sd.className = "open"; sd.innerHTML = `<div class="drawer-top"><span>📐 Live Word-by-Word Structure</span></div><div id="struct-body"></div>`; sideCol.prepend(sd);
  sb.onclick = () => { const open = !sd.classList.contains("open"); sd.classList.toggle("open", open); sb.classList.toggle("on", open); if (open) renderStructure(true); };
}
let lastLineJP = "";
async function syncLoop() {
  const jpEl = document.getElementById("sub-jp"), romEl = document.getElementById("sub-romaji");
  if (!jpEl || !romEl) return;
  let enEl = document.getElementById("fjp-en-sub");
  if (!enEl) { enEl = document.createElement("div"); enEl.id = "fjp-en-sub"; romEl.after(enEl); }
  const jp = jpEl.textContent.trim(); if (!jp || jp === "動画を追加してください") return;
  if (jp !== lastLineJP) { lastLineJP = jp; romEl.textContent = kanaToRom(jp); enEl.textContent = "Translating..."; renderStructure(true); }
  const { en, rom } = await analyzeJA(jp);
  if (jpEl.textContent.trim() === jp) { if (rom && romEl.textContent !== rom) romEl.textContent = rom; if (en && enEl.textContent !== en) enEl.textContent = en; }
  document.querySelectorAll(".t-card").forEach(async c => { const tJp = c.querySelector(".t-jp")?.textContent?.trim(), tRom = c.querySelector(".t-romaji"); if (tJp && tRom && !tRom.dataset.fixed) { tRom.dataset.fixed = "1"; const r = await analyzeJA(tJp); if (r.rom) tRom.textContent = r.rom; if (r.en && !c.querySelector(".t-en")) { const te = document.createElement("div"); te.className = "t-en"; te.textContent = r.en; tRom.after(te); } } });
}
const subTarget = document.getElementById("sub-jp");
if (subTarget) new MutationObserver(syncLoop).observe(subTarget, { childList: true, characterData: true, subtree: true });
setInterval(syncLoop, 400);
