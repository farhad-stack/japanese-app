["vocab-data.js", "vocab-data-2.js", "vocab-data-3.js", "vocab-patch.js"].forEach(s => { const el = document.createElement("script"); el.src = s; document.head.appendChild(el); });
const K_DICT = { "一番":"ichiban","男":"otoko","女":"onna","人":"hito","話":"hanashi","行":"i","会":"a","明日":"ashitа","今日":"kyou","今":"ima","何":"nani","私":"watashi","僕":"boku","彼":"kare","彼女":"kanojo","日本":"nihon","語":"go","本":"hon","駅":"eki","中":"naka","外":"soto","上":"ue","下":"shita","前":"mae","後":"ato","右":"migi","左":"hidari","家":"ie","部屋":"heya","学校":"gakkou","会社":"kaisha","店":"mise","本屋":"honya","食べ":"tabe","飲み":"nomi","見":"mi","聞き":"kiki","読み":"yomi","書き":"kaki","買い":"kai","来":"ki","し":"shi","分":"wa","知":"shi","思":"omo","言い":"ii","時間":"jikan","時":"ji","分":"fun","年":"nen","月":"getsu","日":"nichi","週":"shuu","毎日":"mainichi","朝":"asa","昼":"hiru","夜":"yoru","晩":"ban","友達":"tomodachi","先生":"sensei","学生":"gakusei","家族":"kazoku","父":"chichi","母":"haha","兄":"ani","姉":"ane","弟":"otouto","妹":"imouto","子供":"kodomo","水":"mizu","お茶":"ocha","ご飯":"gohan","パン":"pan","肉":"niku","魚":"sakana","野菜":"yasai","果物":"kudamono","車":"kuruma","電車":"densha","地下鉄":"chikatetsu","飛行機":"hikouki","自転車":"jitensha","歩":"aru","走":"hashi","好き":"suki","嫌い":"kirai","上手":"jouzu","下手":"heta","大きい":"ookii","小さい":"chiisai","新しい":"atarashii","古い":"furui","良い":"ii","悪い":"warui","暑い":"atsui","寒い":"samui","高い":"takai","安い":"yasui","難しい":"muzukashii","易しい":"yasashii","楽しい":"tanoshii","忙しい":"isogashii","暇":"hima","元気":"genki","綺麗":"kirei","静か":"shizuka","賑やか":"nigiyaka","有名":"yuumei","親切":"shinsetsu","便利":"benri","大変":"taihen","大丈夫":"daijoubu","一緒":"issho","次":"tsugi","最後":"saigo","最初":"saisho","全部":"zenbu","みんな":"minna","誰":"dare","どこ":"doko","いつ":"itsu","どう":"dou","なぜ":"naze","どうして":"doushite","いくつ":"ikutsu","いくら":"ikura" };
const st = document.createElement("style"); st.textContent = ".sub-jp,.t-jp{display:block!important;visibility:visible!important;opacity:1!important;color:#fff!important}"; document.head.appendChild(st);
function kanjiToRomajiInstant(jp) {
  if (!jp) return ""; let out = jp;
  if (typeof VOCAB_DATA !== "undefined" && Array.isArray(VOCAB_DATA)) VOCAB_DATA.forEach(v => { if (v.kanji && v.kana && /[\u4E00-\u9FAF]/.test(v.kanji)) K_DICT[v.kanji] = typeof toRomaji === "function" ? toRomaji(v.kana) : v.kana; });
  Object.keys(K_DICT).sort((a, b) => b.length - a.length).forEach(k => { if (out.includes(k)) out = out.split(k).join(" " + K_DICT[k] + " "); });
  return (typeof toRomaji === "function" ? toRomaji(out) : out).replace(/\s+/g, " ").trim();
}
const enCache = JSON.parse(localStorage.getItem("fjp_en_v2") || "{}");
async function runFix() {
  const jpEl = document.getElementById("sub-jp"), romEl = document.getElementById("sub-romaji"), enEl = document.getElementById("sub-en");
  const jp = jpEl?.textContent?.trim(); if (!jp || jp === "動画を追加してください") return;
  if (romEl) romEl.textContent = kanjiToRomajiInstant(jp);
  document.querySelectorAll(".t-card").forEach(c => { const tJp = c.querySelector(".t-jp")?.textContent, tRom = c.querySelector(".t-romaji"); if (tJp && tRom && !tRom.dataset.fixed) { tRom.dataset.fixed = "1"; tRom.textContent = kanjiToRomajiInstant(tJp); } });
  if (enEl && (enEl.textContent.trim() === "—" || !enEl.textContent.trim())) {
    if (enCache[jp]) { enEl.textContent = enCache[jp]; return; }
    const res = await fetch(`https://googleapis.com{encodeURIComponent(jp)}`).then(r => r.json()).catch(() => null);
    const tr = res?.[0]?.map(x => x[0]).join(""); if (tr) { enCache[jp] = tr; localStorage.setItem("fjp_en_v2", JSON.stringify(enCache)); enEl.textContent = tr; }
  }
}
new MutationObserver(runFix).observe(document.getElementById("sub-jp"), { childList: true, characterData: true, subtree: true }); setInterval(runFix, 1000);
