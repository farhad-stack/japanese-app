["https://jsdelivr.net", "https://jsdelivr.net"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const st = document.createElement("style"); st.textContent = ".sub-jp,.t-jp{display:block!important;visibility:visible!important;opacity:1!important}"; document.head.appendChild(st);
let kuro = null; const origSet = window.setActiveLine;
window.setActiveLine = async function(idx, autoScroll = true) {
  if (origSet) origSet(idx, autoScroll); const line = window.activeLesson?.lines?.[window.activeIndex]; if (!line) return;
  if (!kuro && window.Kuroshiro && window.KuromojiAnalyzer) { kuro = new Kuroshiro(); await kuro.init(new KuromojiAnalyzer({ dictPath: "https://jsdelivr.net" })); }
  if (kuro) document.getElementById("sub-romaji").textContent = await kuro.convert(line.jp, { to: "romaji", mode: "spaced" });
  if (!line.en) { const r = await fetch(`https://translated.net{encodeURIComponent(line.jp)}&langpair=ja|en`).then(x => x.json()).catch(() => null); if (r?.responseData?.translatedText) { line.en = r.responseData.translatedText; document.getElementById("sub-en").textContent = line.en; } }
};
