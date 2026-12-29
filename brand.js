(function () {
  function lockNoTranslate() {
    document.documentElement.setAttribute("translate", "no");
    document.documentElement.classList.add("notranslate");
    if (document.body) {
      document.body.setAttribute("translate", "no");
      document.body.classList.add("notranslate");
    }
    if (!document.querySelector('meta[name="google"][content="notranslate"]')) {
      const m = document.createElement("meta");
      m.name = "google";
      m.content = "notranslate";
      document.head.appendChild(m);
    }
  }

  lockNoTranslate();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  function applyBrand() {
    lockNoTranslate();
    if (document.title.includes("KikuJP")) {
      document.title = document.title.replace(/KikuJP/g, "FarhadJP");
    }
    document.querySelectorAll(".brand, header, h1, title").forEach(el => {
      if (el.innerHTML && el.innerHTML.includes("KikuJP")) {
        el.innerHTML = el.innerHTML.replace(/KikuJP/g, "FarhadJP");
      }
    });
  }

  function setupMobileDrawer() {
    if (window.innerWidth > 820) return;

    const header = document.querySelector("header, .navbar, .top-bar");
    if (!header) return;

    const navContainer =
      header.querySelector("nav, .nav-links, .nav-buttons") ||
      header.children[1];
    if (!navContainer || document.getElementById("fjp-burger-btn")) return;

    const style = document.createElement("style");
    style.textContent = `
      header, .navbar, .top-bar {
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        padding: 12px 16px !important;
        position: sticky !important;
        top: 0 !important;
        z-index: 900 !important;
      }
      header .brand, .navbar .brand {
        font-size: 1.15rem !important;
        white-space: nowrap !important;
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
      }
      #fjp-burger-btn {
        background: #1e293b;
        color: #f8fafc;
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 10px;
        width: 42px;
        height: 40px;
        font-size: 1.35rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
      }
      #fjp-drawer-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(2, 6, 23, 0.72);
        backdrop-filter: blur(4px);
        z-index: 9998;
        display: none;
      }
      #fjp-drawer-backdrop.open { display: block; }
      #fjp-side-drawer {
        position: fixed !important;
        top: 0 !important;
        right: -290px !important;
        width: 270px !important;
        height: 100vh !important;
        background: #0f172a !important;
        border-left: 1px solid rgba(255, 255, 255, 0.12) !important;
        box-shadow: -12px 0 35px rgba(0, 0, 0, 0.65) !important;
        z-index: 9999 !important;
        padding: 18px 14px !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 10px !important;
        transition: right 0.25s ease !important;
        overflow-y: auto !important;
      }
      #fjp-side-drawer.open {
        right: 0 !important;
      }
      .fjp-drawer-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 12px;
        margin-bottom: 4px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        font-weight: 800;
        font-size: 1.05rem;
        color: #38bdf8;
      }
      .fjp-drawer-close {
        background: #1e293b;
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 8px;
        width: 34px;
        height: 34px;
        font-size: 1rem;
        cursor: pointer;
      }
      #fjp-side-drawer button,
      #fjp-side-drawer a {
        width: 100% !important;
        text-align: left !important;
        justify-content: flex-start !important;
        padding: 12px 14px !important;
        font-size: 0.96rem !important;
        border-radius: 11px !important;
        margin: 0 !important;
        display: flex !important;
        align-items: center !important;
        gap: 10px !important;
      }
    `;
    document.head.appendChild(style);

    const burger = document.createElement("button");
    burger.id = "fjp-burger-btn";
    burger.setAttribute("aria-label", "Open Menu");
    burger.innerHTML = "☰";
    header.appendChild(burger);

    const backdrop = document.createElement("div");
    backdrop.id = "fjp-drawer-backdrop";
    document.body.appendChild(backdrop);

    navContainer.id = "fjp-side-drawer";
    const drawerHead = document.createElement("div");
    drawerHead.className = "fjp-drawer-head";
    drawerHead.innerHTML = `<span>🇯🇵 FarhadJP Menu</span><button class="fjp-drawer-close" id="fjp-close-btn">✕</button>`;
    navContainer.prepend(drawerHead);
    document.body.appendChild(navContainer);

    function openMenu() {
      navContainer.classList.add("open");
      backdrop.classList.add("open");
    }
    function closeMenu() {
      navContainer.classList.remove("open");
      backdrop.classList.remove("open");
    }

    burger.addEventListener("click", openMenu);
    backdrop.addEventListener("click", closeMenu);
    document.getElementById("fjp-close-btn").addEventListener("click", closeMenu);

    navContainer.querySelectorAll("button, a").forEach(item => {
      if (item.id !== "fjp-close-btn") {
        item.addEventListener("click", closeMenu);
      }
    });
  }

function buildGlobalNav() {
    const header = document.querySelector("header, .navbar, .top-bar, .top");
    if (!header || document.getElementById("fjp-global-nav")) return;
    const pages = [
      { href: "index.html", label: "📚 N5 Lessons" },
      { href: "reading.html", label: "📖 Reading" },
      { href: "listening.html", label: "🎧 Listening" },
      { href: "videos.html", label: "🎬 Videos" },
      { href: "grammar-practice.html", label: "✍ Grammar" },
      { href: "mock-exam.html", label: "🎓 Mock Exam" },
      { href: "roadmap.html", label: "🧭 Roadmap" }
    ];
    let nav = header.querySelector("nav, .nav-links, .nav-actions, .nav-buttons");
    if (!nav) { nav = document.createElement("nav"); header.appendChild(nav); }
    nav.id = "fjp-global-nav";
    nav.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center";
    const cur = location.pathname.split("/").pop() || "index.html";
    nav.innerHTML = pages.map(p => {
      const isAct = cur === p.href;
      return `<a href="${p.href}" style="background:${isAct ? "#0284c7" : "#1e293b"};color:${isAct ? "#fff" : "#cbd5e1"};border:1px solid ${isAct ? "#38bdf8" : "#334155"};padding:6px 11px;border-radius:8px;text-decoration:none;font-size:0.84rem;font-weight:${isAct ? "700" : "600"};white-space:nowrap">${p.label}</a>`;
    }).join("");
    const rb = document.createElement("button");
    rb.id = "fjp-refresh-btn";
    rb.textContent = "🔄 Refresh";
    rb.style.cssText = "background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;padding:6px 11px;border-radius:8px;font-size:0.84rem;font-weight:700;cursor:pointer;white-space:nowrap";
    rb.onclick = async () => {
      rb.textContent = "⏳ Updating...";
      if ("caches" in window) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); }
      if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map(r => r.unregister())); }
      location.reload(true);
    };
    nav.appendChild(rb);
  }

  function init() {
    applyBrand();
    buildGlobalNav();
    setupMobileDrawer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
