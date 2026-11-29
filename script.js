(() => {
  const body = document.body;
  const languageButton = document.querySelector(".language-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");

  function setLanguage(language) {
    const selected = language === "en" ? "en" : "fa";
    body.dataset.lang = selected;
    document.documentElement.lang = selected;
    document.documentElement.dir = selected === "fa" ? "rtl" : "ltr";
    if (languageButton) languageButton.textContent = selected === "fa" ? "EN" : "FA";
    try { localStorage.setItem("onyxia-language", selected); } catch (_) {}
  }

  let savedLanguage = "fa";
  try { savedLanguage = localStorage.getItem("onyxia-language") || "fa"; } catch (_) {}
  setLanguage(savedLanguage);

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      setLanguage(body.dataset.lang === "fa" ? "en" : "fa");
    });
  }

  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();