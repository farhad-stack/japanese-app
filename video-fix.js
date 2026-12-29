["vocab-data.js", "vocab-data-2.js", "vocab-data-3.js", "vocab-patch.js"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const LEX = { "一番":["いちばん","ichiban","number one / first"],"男":["おとこ","otoko","man / male"],"女":["おんな","onna","woman / female"],"人":["ひと","hito","person"],"話":["はなし","hanashi","talk / speak"],"の":["の","no","possessive ('s)"],"と":["と","to","and / with"],"が":["が","ga","subject marker"],"は":["は","wa","topic marker"],"を":["を","o","object marker"],"に":["に","ni","to / at / in"],"で":["で","de","at / by / with"],"し":["し","shi","do (stem)"],"てい":["てい","tei","ongoing action"],"ます":["ます","masu","polite verb ending"],"明日":["あした","ashita","tomorrow"],"今日":["きょう","kyou","today"],"今":["いま","ima","now"],"私":["わたし","watashi","I / me"],"駅":["えき","eki","station"],"本屋":["ほんや","honya","bookstore"],"中":["なか","naka","inside"],"一緒":["いっしょ","issho","together"],"音楽":["おんがく","ongaku","music"],"桜":["さくら","sakura","sakura / cherry"] };
const nav = document.querySelector(".nav-actions");
if (nav && !document.getElementById("fjp-refresh-btn")) {
  const rb = document.createElement("button"); rb.id = "fjp-refresh-btn"; rb.className = "btn"; rb.textContent = "🔄 Refresh";
  rb.onclick = async () => { if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); } location.reload(); };
  nav.prepend(rb);
}
const enCache = JSON.parse(localStorage.getItem("fjp_en_v4") || "{}");
async function getEN(txt) {
  if (!txt) return ""; if (LEX[txt]) return LEX[txt][2]; if (enCache[txt]) return enCache[txt];
  const u = "https://googleapis.com" + encodeURIComponent(txt);
  const res = await fetch(u).then(r => r.json()).catch(() => null);
  const tr = res?.[0]?.map(x => x[0]).join("") || "";
  if (tr) { enCache[txt] = tr; localStorage.setItem("fjp_en_v4", JSON.stringify(enCache)); }
  return tr;
}
function getReading(w) {
  if (typeof VOCAB_DATA !== "undefined" && Array.isArray(VOCAB_DATA)) VOCAB_DATA.forEach(v => { if (v.kanji && v.kana && !LEX[v.kanji]) LEX[v.kanji] = [v.kana, typeof toRomaji === "function" ? toRomaji(v.kana) : v.kana, v.en || v.meaning || ""]; });
  if (LEX[w]) return { kana: LEX[w][0], rom: LEX[w][1], en: LEX[w][2] };
  let k = w; Object.keys(LEX).sort((a, b) => b.length - a.length).forEach(key => { if (k.includes(key)) k = k.split(key).join(LEX[key][0]); });
  return { kana: k, rom: typeof toRomaji === "function" ? toRomaji(k) : k, en: "" };
}
