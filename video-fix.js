["https://jsdelivr.net", "https://jsdelivr.net"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const st = document.createElement("style"); st.textContent = ".sub-jp,.t-jp{display:block!important;visibility:visible!important;opacity:1!important;color:#fff!important}"; document.head.appendChild(st);
let kuro = null, kuroInit = false; const enCache = JSON.parse(localStorage.getItem("fjp_en_cache") || "{}");
async function upgradeSubtitles() {
  const jpEl = document.getElementById("sub-jp"), romEl = document.getElementById("sub-romaji"), enEl = document.getElementById("sub-en");
  const jp = jpEl?.textContent?.trim(); if (!jp || jp === "動画を追加してください") return;
  if (!kuroInit && window.Kuroshiro && window.KuromojiAnalyzer) { kuroInit = true; const k = new Kuroshiro(); await k.init(new KuromojiAnalyzer({ dictPath: "https://jsdelivr.net" })); kuro = k; }
  if (kuro) {
    romEl.textContent = await kuro.convert(jp, { to: "romaji", mode: "spaced" });
    document.querySelectorAll(".t-card").forEach(async card => { const tJp = card.querySelector(".t-jp")?.textContent, tRom = card.querySelector(".t-romaji"); if (tJp && tRom && !tRom.dataset.done) { tRom.dataset.done = "1"; tRom.textContent = await kuro.convert(tJp, { to: "romaji", mode: "spaced" }); } });
  }
  if (enEl && (enEl.textContent.trim() === "—" || !enEl.textContent.trim())) {
    if (enCache[jp]) { enEl.textContent = enCache[jp]; return; }
    const r = await fetch(`https://translated.net{encodeURIComponent(jp)}&langpair=ja|en`).then(x => x.json()).catch(() => null);
    if (r?.responseData?.translatedText) { enCache[jp] = r.responseData.translatedText; localStorage.setItem("fjp_en_cache", JSON.stringify(enCache)); enEl.textContent = enCache[jp]; }
  }
}
new MutationObserver(upgradeSubtitles).observe(document.getElementById("sub-jp"), { childList: true, characterData: true, subtree: true }); setInterval(upgradeSubtitles, 1500);
