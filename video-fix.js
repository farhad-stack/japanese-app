["vocab-data.js", "vocab-data-2.js", "vocab-data-3.js", "vocab-patch.js"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const LEX = { "弁当":["べんとう","bentou","bento / boxed lunch"],"久":["ひさ","hisa","long time"],"久しぶり":["ひさしぶり","hisashiburi","long time no see"],"作":["つく","tsuku","make / cook"],"僕":["ぼく","boku","I / me (male)"],"買":["か","ka","buy"],"飲み物":["のみもの","nomimono","drink / beverage"],"お菓子":["おかし","okashi","sweets / snacks"],"大丈夫":["だいじょうぶ","daijoubu","okay / all right"],"学生":["がくせい","gakusei","student"],"何":["なに","nani","what"],"場合":["ばあい","baai","case / situation"],"音楽":["おんがく","ongaku","music"],"一番":["いちばん","ichiban","number one / first"],"男":["おとこ","otoko","man"],"女":["おんな","onna","woman"],"人":["ひと","hito","person"],"話":["はなし","hanashi","talk / speak"],"の":["の","no","possessive ('s)"],"と":["と","to","and / with"],"が":["が","ga","subject marker"],"は":["は","wa","topic marker"],"を":["を","o","object marker"],"に":["に","ni","to / at / in"],"で":["で","de","at / by / with"],"し":["し","shi","do"],"てい":["てい","tei","ongoing action"],"ます":["ます","masu","polite ending"],"明日":["あした","ashita","tomorrow"],"今日":["きょう","kyou","today"],"今":["いま","ima","now"],"私":["わたし","watashi","I / me"],"駅":["えき","eki","station"],"本屋":["ほんや","honya","bookstore"],"中":["なか","naka","inside"],"一緒":["いっしょ","issho","together"],"コンビニ":["こんびに","konbini","convenience store"],"パン":["ぱん","pan","bread"] };
const nav = document.querySelector(".nav-actions");
if (nav && !document.getElementById("fjp-refresh-btn")) {
  const rb = document.createElement("button"); rb.id = "fjp-refresh-btn"; rb.className = "btn"; rb.textContent = "🔄 Refresh";
  rb.onclick = async () => { if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } location.reload(); };
  nav.prepend(rb);
}
const enCache = JSON.parse(localStorage.getItem("fjp_en_v5") || "{}");
const GT_BASE = "https://translate." + "googleapis.com";
async function getEN(txt) {
  if (!txt) return ""; if (LEX[txt]) return LEX[txt][2]; if (enCache[txt]) return enCache[txt];
  const res = await fetch(GT_BASE + encodeURIComponent(txt)).then(r => r.json()).catch(() => null);
  const tr = res?.[0]?.map(x => x[0]).join("") || "";
  if (tr) { enCache[txt] = tr; localStorage.setItem("fjp_en_v5", JSON.stringify(enCache)); }
  return tr;
}
function loadAllVocab() {
  [window.VOCAB_DATA, window.VOCAB_DATA_2, window.VOCAB_DATA_3, window.VOCAB_PATCH].forEach(arr => {
    if (!Array.isArray(arr)) return;
    arr.forEach(v => {
      const jp = v.kanji || v.word || v.jp; const kana = v.kana || v.reading || v.hiragana || ""; const en = v.en || v.meaning || v.english || "";
      if (jp && kana && !LEX[jp]) LEX[jp] = [kana, typeof toRomaji === "function" ? toRomaji(kana) : kana, en];
    });
  });
}
function getReading(w) {
  loadAllVocab();
  if (LEX[w]) return { kana: LEX[w][0], rom: LEX[w][1], en: LEX[w][2] };
  let k = w; Object.keys(LEX).sort((a, b) => b.length - a.length).forEach(key => { if (k.includes(key)) k = k.split(key).join(" " + LEX[key][0] + " "); });
  const cleanK = k.replace(/\s+/g, " ").trim();
  return { kana: cleanK, rom: typeof toRomaji === "function" ? toRomaji(cleanK) : cleanK, en: "" };
}
["vocab-data.js", "vocab-data-2.js", "vocab-data-3.js", "vocab-patch.js"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const LEX = { "弁当":["べんとう","bentou","bento / boxed lunch"],"久":["ひさ","hisa","long time"],"久しぶり":["ひさしぶり","hisashiburi","long time no see"],"作":["つく","tsuku","make / cook"],"僕":["ぼく","boku","I / me (male)"],"買":["か","ka","buy"],"飲み物":["のみもの","nomimono","drink / beverage"],"お菓子":["おかし","okashi","sweets / snacks"],"大丈夫":["だいじょうぶ","daijoubu","okay / all right"],"学生":["がくせい","gakusei","student"],"何":["なに","nani","what"],"場合":["ばあい","baai","case / situation"],"音楽":["おんがく","ongaku","music"],"一番":["いちばん","ichiban","number one / first"],"男":["おとこ","otoko","man"],"女":["おんな","onna","woman"],"人":["ひと","hito","person"],"話":["はなし","hanashi","talk / speak"],"の":["の","no","possessive ('s)"],"と":["と","to","and / with"],"が":["が","ga","subject marker"],"は":["は","wa","topic marker"],"を":["を","o","object marker"],"に":["に","ni","to / at / in"],"で":["で","de","at / by / with"],"し":["し","shi","do"],"てい":["てい","tei","ongoing action"],"ます":["ます","masu","polite ending"],"明日":["あした","ashita","tomorrow"],"今日":["きょう","kyou","today"],"今":["いま","ima","now"],"私":["わたし","watashi","I / me"],"駅":["えき","eki","station"],"本屋":["ほんや","honya","bookstore"],"中":["なか","naka","inside"],"一緒":["いっしょ","issho","together"],"コンビニ":["こんびに","konbini","convenience store"],"パン":["ぱん","pan","bread"] };
const nav = document.querySelector(".nav-actions");
if (nav && !document.getElementById("fjp-refresh-btn")) {
  const rb = document.createElement("button"); rb.id = "fjp-refresh-btn"; rb.className = "btn"; rb.textContent = "🔄 Refresh";
  rb.onclick = async () => { if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } location.reload(); };
  nav.prepend(rb);
}
const enCache = JSON.parse(localStorage.getItem("fjp_en_v5") || "{}");
const GT_BASE = "https://translate." + "googleapis.com";
async function getEN(txt) {
  if (!txt) return ""; if (LEX[txt]) return LEX[txt][2]; if (enCache[txt]) return enCache[txt];
  const res = await fetch(GT_BASE + encodeURIComponent(txt)).then(r => r.json()).catch(() => null);
  const tr = res?.[0]?.map(x => x[0]).join("") || "";
  if (tr) { enCache[txt] = tr; localStorage.setItem("fjp_en_v5", JSON.stringify(enCache)); }
  return tr;
}
function loadAllVocab() {
  [window.VOCAB_DATA, window.VOCAB_DATA_2, window.VOCAB_DATA_3, window.VOCAB_PATCH].forEach(arr => {
    if (!Array.isArray(arr)) return;
    arr.forEach(v => {
      const jp = v.kanji || v.word || v.jp; const kana = v.kana || v.reading || v.hiragana || ""; const en = v.en || v.meaning || v.english || "";
      if (jp && kana && !LEX[jp]) LEX[jp] = [kana, typeof toRomaji === "function" ? toRomaji(kana) : kana, en];
    });
  });
}
function getReading(w) {
  loadAllVocab();
  if (LEX[w]) return { kana: LEX[w][0], rom: LEX[w][1], en: LEX[w][2] };
  let k = w; Object.keys(LEX).sort((a, b) => b.length - a.length).forEach(key => { if (k.includes(key)) k = k.split(key).join(" " + LEX[key][0] + " "); });
  const cleanK = k.replace(/\s+/g, " ").trim();
  return { kana: cleanK, rom: typeof toRomaji === "function" ? toRomaji(cleanK) : cleanK, en: "" };
}
["vocab-data.js", "vocab-data-2.js", "vocab-data-3.js", "vocab-patch.js"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const LEX = { "弁当":["べんとう","bentou","bento / boxed lunch"],"久":["ひさ","hisa","long time"],"久しぶり":["ひさしぶり","hisashiburi","long time no see"],"作":["つく","tsuku","make / cook"],"僕":["ぼく","boku","I / me (male)"],"買":["か","ka","buy"],"飲み物":["のみもの","nomimono","drink / beverage"],"お菓子":["おかし","okashi","sweets / snacks"],"大丈夫":["だいじょうぶ","daijoubu","okay / all right"],"学生":["がくせい","gakusei","student"],"何":["なに","nani","what"],"場合":["ばあい","baai","case / situation"],"音楽":["おんがく","ongaku","music"],"一番":["いちばん","ichiban","number one / first"],"男":["おとこ","otoko","man"],"女":["おんな","onna","woman"],"人":["ひと","hito","person"],"話":["はなし","hanashi","talk / speak"],"の":["の","no","possessive ('s)"],"と":["と","to","and / with"],"が":["が","ga","subject marker"],"は":["は","wa","topic marker"],"を":["を","o","object marker"],"に":["に","ni","to / at / in"],"で":["で","de","at / by / with"],"し":["し","shi","do"],"てい":["てい","tei","ongoing action"],"ます":["ます","masu","polite ending"],"明日":["あした","ashita","tomorrow"],"今日":["きょう","kyou","today"],"今":["いま","ima","now"],"私":["わたし","watashi","I / me"],"駅":["えき","eki","station"],"本屋":["ほんや","honya","bookstore"],"中":["なか","naka","inside"],"一緒":["いっしょ","issho","together"],"コンビニ":["こんびに","konbini","convenience store"],"パン":["ぱん","pan","bread"] };
const nav = document.querySelector(".nav-actions");
if (nav && !document.getElementById("fjp-refresh-btn")) {
  const rb = document.createElement("button"); rb.id = "fjp-refresh-btn"; rb.className = "btn"; rb.textContent = "🔄 Refresh";
  rb.onclick = async () => { if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } location.reload(); };
  nav.prepend(rb);
}
const enCache = JSON.parse(localStorage.getItem("fjp_en_v5") || "{}");
const GT_BASE = "https://translate." + "googleapis.com";
async function getEN(txt) {
  if (!txt) return ""; if (LEX[txt]) return LEX[txt][2]; if (enCache[txt]) return enCache[txt];
  const res = await fetch(GT_BASE + encodeURIComponent(txt)).then(r => r.json()).catch(() => null);
  const tr = res?.[0]?.map(x => x[0]).join("") || "";
  if (tr) { enCache[txt] = tr; localStorage.setItem("fjp_en_v5", JSON.stringify(enCache)); }
  return tr;
}
function loadAllVocab() {
  [window.VOCAB_DATA, window.VOCAB_DATA_2, window.VOCAB_DATA_3, window.VOCAB_PATCH].forEach(arr => {
    if (!Array.isArray(arr)) return;
    arr.forEach(v => {
      const jp = v.kanji || v.word || v.jp; const kana = v.kana || v.reading || v.hiragana || ""; const en = v.en || v.meaning || v.english || "";
      if (jp && kana && !LEX[jp]) LEX[jp] = [kana, typeof toRomaji === "function" ? toRomaji(kana) : kana, en];
    });
  });
}
function getReading(w) {
  loadAllVocab();
  if (LEX[w]) return { kana: LEX[w][0], rom: LEX[w][1], en: LEX[w][2] };
  let k = w; Object.keys(LEX).sort((a, b) => b.length - a.length).forEach(key => { if (k.includes(key)) k = k.split(key).join(" " + LEX[key][0] + " "); });
  const cleanK = k.replace(/\s+/g, " ").trim();
  return { kana: cleanK, rom: typeof toRomaji === "function" ? toRomaji(cleanK) : cleanK, en: "" };
}
document.getElementById("breakdown-chips")?.addEventListener("click", async e => {
  const btn = e.target.closest(".word-chip"); if (!btn) return; e.stopImmediatePropagation();
  const w = btn.textContent.trim(), info = getReading(w), mBox = document.getElementById("meaning-box"), mText = document.getElementById("meaning-text");
  if (typeof speakJP === "function") speakJP(w); mBox.style.display = "flex"; mText.innerHTML = `<strong>${w}</strong> [${info.kana} • ${info.rom}] — Looking up...`;
  const en = info.en || await getEN(w) || "No definition"; mText.innerHTML = `<strong>${w}</strong> [${info.kana} • ${info.rom}] — ${en}`;
}, true);
const dock = document.querySelector(".control-dock .dock-group:last-child"), blankDrawer = document.getElementById("drawer-blank");
if (dock && blankDrawer && !document.getElementById("btn-struct")) {
  const sb = document.createElement("button"); sb.id = "btn-struct"; sb.className = "icon-btn"; sb.textContent = "📐 Structure"; dock.appendChild(sb);
  const sd = document.createElement("div"); sd.id = "drawer-struct"; sd.className = "study-drawer"; sd.innerHTML = `<div class="drawer-top"><span>📐 Word-by-Word Meaning & Sentence Structure</span></div><div id="struct-body" style="display:flex;flex-wrap:wrap;gap:8px"></div>`; blankDrawer.after(sd);
  sb.onclick = async () => {
    const open = !sd.classList.contains("open"); document.querySelectorAll(".study-drawer").forEach(d => d.classList.remove("open")); document.querySelectorAll(".control-dock .icon-btn").forEach(b => b.classList.remove("on"));
    if (!open) return; sd.classList.add("open"); sb.classList.add("on");
    const jp = document.getElementById("sub-jp")?.textContent?.trim() || "";
    const words = (typeof Intl !== "undefined" && Intl.Segmenter) ? Array.from(new Intl.Segmenter("ja", { granularity: "word" }).segment(jp)).filter(s => s.isWordLike).map(s => s.segment) : jp.split(/\s+/);
    const body = document.getElementById("struct-body"); body.innerHTML = "<span style='color:var(--text-dim)'>Analyzing sentence structure...</span>";
    const cards = await Promise.all(words.map(async w => { const info = getReading(w), en = info.en || await getEN(w) || "—"; return `<div style="background:var(--surface-2);border:1px solid var(--border);border-radius:8px;padding:7px 10px;min-width:95px"><div style="font-weight:700;font-size:1rem;color:#fff">${w}</div><div style="font-size:0.76rem;color:var(--accent)">${info.kana} (${info.rom})</div><div style="font-size:0.78rem;color:var(--text-dim);margin-top:2px">${en}</div></div>`; }));
    body.innerHTML = cards.join("");
  };
}
async function syncLoop() {
  const jpEl = document.getElementById("sub-jp"), romEl = document.getElementById("sub-romaji"), enEl = document.getElementById("sub-en");
  const jp = jpEl?.textContent?.trim(); if (!jp || jp === "動画を追加してください") return;
  if (romEl) romEl.textContent = getReading(jp).rom;
  document.querySelectorAll(".t-card").forEach(c => { const tJp = c.querySelector(".t-jp")?.textContent, tRom = c.querySelector(".t-romaji"); if (tJp && tRom && !tRom.dataset.fixed) { tRom.dataset.fixed = "1"; tRom.textContent = getReading(tJp).rom; } });
  if (enEl && (enEl.textContent.trim() === "—" || !enEl.textContent.trim())) { const tr = await getEN(jp); if (tr && jpEl.textContent.trim() === jp) enEl.textContent = tr; }
}
new MutationObserver(syncLoop).observe(document.getElementById("sub-jp"), { childList: true, characterData: true, subtree: true }); setInterval(syncLoop, 900);
