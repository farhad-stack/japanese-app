(function () {
  document.documentElement.setAttribute("translate", "no");
  document.documentElement.classList.add("notranslate");

  function applyBrand() {
    if (document.title.includes("KikuJP")) {
      document.title = document.title.replace(/KikuJP/g, "FarhadJP");
    }
    document.querySelectorAll(".brand, header, h1, title").forEach(el => {
      if (el.innerHTML && el.innerHTML.includes("KikuJP")) {
        el.innerHTML = el.innerHTML.replace(/KikuJP/g, "FarhadJP");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyBrand);
  } else {
    applyBrand();
  }
})();
