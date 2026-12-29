["vocab-data.js", "vocab-data-2.js", "vocab-data-3.js", "vocab-patch.js"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const nav = document.querySelector(".nav-actions");
if (nav && !document.getElementById("fjp-refresh-btn")) {
  const rb = document.createElement("button"); rb.id = "fjp-refresh-btn"; rb.className = "btn"; rb.title = "Force Refresh App & Clear Cache"; rb.textContent = "🔄 Refresh";
  rb.onclick = async () => { rb.textContent = "⏳ Updating..."; if ("caches" in window) { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); } if ("serviceWorker" in navigator) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r => r.unregister())); } location.reload(true); };
  nav.prepend(rb);
}
const K_DICT = { "音楽":"ongaku","一番":"ichiban","男":"otoko","女":"onna","人":"hito","話":"hanashi","行":"i","会":"a","明日":"ashita","今日":"kyou","今":"ima","何":"nani","私":"watashi","日本":"nihon","語":"go","本":"hon","駅":"eki","中":"naka","外":"soto","上":"ue","下":"shita","前":"mae","後":"ato","右":"migi","左":"hidari","家":"ie","部屋":"heya","学校":"gakkou","会社":"kaisha","店":"mise","本屋":"honya","食べ":"tabe","飲み":"nomi","見":"mi","聞き":"kiki","読み":"yomi","書き":"kaki","買い":"kai","来":"ki","分":"wa","知":"shi","思":"omo","言い":"ii","時間":"jikan","時":"ji","年":"nen","月":"getsu","日":"nichi","週":"shuu","毎日":"mainichi","朝":"asa","昼":"hiru","夜":"yoru","友達":"tomodachi","先生":"sensei","学生":"gakusei","家族":"kazoku","父":"chichi","母":"haha","子供":"kodomo","水":"mizu","お茶":"ocha","ご飯":"gohan","車":"kuruma","電車":"densha","好き":"suki","大きい":"ookii","小さい":"chiisai","新しい":"atarashii","古い":"furui","良い":"ii","悪い":"warui","高い":"takai","安い":"yasui","難しい":"muzukashii","楽しい":"tanoshii","忙しい":"isogashii","元気":"genki","綺麗":"kirei","静か":"shizuka","有名":"yuumei","便利":"benri","大丈夫":"daijoubu","一緒":"issho","次":"tsugi","全部":"zenbu","誰":"dare","どこ":"doko","いつ":"itsu","どう":"dou","なぜ":"naze","桜":"sakura","緑山":"midoriyama","始":"haji" };
const st = document.createElement("style"); st.textContent = ".sub-jp,.t-jp{display:block!important;visibility:visible!important;opacity:1!important;color:#fff!important}"; document.head.appendChild(st);
function kanjiToRomajiInstant(jp) {
  if (!jp) return ""; let out = jp;
  if (typeof VOCAB_DATA !== "undefined" && Array.isArray(VOCAB_DATA)) VOCAB_DATA.forEach(v => { if (v.kanji && v.kana && /[\u4E00-\u9FAF]/.test(v.kanji)) K_DICT[v.kanji] = typeof toRomaji === "function" ? toRomaji(v.kana) : v.kana; });
  Object.keys(K_DICT).sort((a, b) => b.length - a.length).forEach(k => { if (out.includes(k)) out = out.split(k).join(" " + K_DICT[k] + " "); });
  return (typeof toRomaji === "function" ? toRomaji(out) : out).replace(/\s+/g, " ").trim();
}
const enCache = JSON.parse(localStorage.getItem("fjp_en_v3") || "{}");
async function translateJA(text) {
  if (!text) return ""; if (enCache[text]) return enCache[text];
  const url = "https://googleapis.com" + encodeURIComponent(text);
  const res = await fetch(url).then(r => r.json()).catch(() => null);
  const tr = res?.[0]?.map(x => x[0]).join("") || "";
  if (tr) { enCache[text] = tr; localStorage.setItem("fjp_en_v3", JSON.stringify(enCache)); }
  return tr;
}
window.lookupWord = async function(word) {
  if (typeof speakJP === "function") speakJP(word);
  const mBox = document.getElementById("meaning-box"), mText = document.getElementById("meaning-text");
  const rom = kanjiToRomajiInstant(word);
  mBox.style.display = "flex"; mText.innerHTML = `<strong>${word}</strong> (${rom}) — Looking up...`;
  const en = await translateJA(word);
  window.lastTappedWord = { jp: word, romaji: rom, en: en || "—" };
  mText.innerHTML = `<strong>${word}</strong> (${rom}) — ${en || "No meaning found"}`;
};
async function runFix() {
  const jpEl = document.getElementById("sub-jp"), romEl = document.getElementById("sub-romaji"), enEl = document.getElementById("sub-en");
  const jp = jpEl?.textContent?.trim(); if (!jp || jp === "動画を追加してください") return;
  if (romEl) romEl.textContent = kanjiToRomajiInstant(jp);
  document.querySelectorAll(".t-card").forEach(c => { const tJp = c.querySelector(".t-jp")?.textContent, tRom = c.querySelector(".t-romaji"); if (tJp && tRom && !tRom.dataset.fixed) { tRom.dataset.fixed = "1"; tRom.textContent = kanjiToRomajiInstant(tJp); } });
  if (enEl && (enEl.textContent.trim() === "—" || !enEl.textContent.trim())) { const tr = await translateJA(jp); if (tr && jpEl.textContent.trim() === jp) enEl.textContent = tr; }
}
new MutationObserver(runFix).observe(document.getElementById("sub-jp"), { childList: true, characterData: true, subtree: true }); setInterval(runFix, 900);
