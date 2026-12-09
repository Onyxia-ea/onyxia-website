(() => {
  const root = document.documentElement;
  const body = document.body;
  const languageButton = document.querySelector(".language-toggle");
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");
  let billingCycle = "m";

  /* pricing: monthly / yearly, digits follow the language */
  function renderPrices() {
    const locale = body.dataset.lang === "fa" ? "fa-IR" : "en-US";
    document.querySelectorAll("[data-price]").forEach((el) => {
      const value = Number(el.dataset[billingCycle]);
      if (!Number.isNaN(value)) el.textContent = value.toLocaleString(locale);
    });
    document.querySelectorAll(".cycle-label").forEach((el) => {
      if (el.dataset[billingCycle]) el.textContent = el.dataset[billingCycle];
    });
  }

  /* language: Persian by default, remembered between visits */
  function setLanguage(language) {
    const selected = language === "en" ? "en" : "fa";
    body.dataset.lang = selected;
    root.lang = selected;
    root.dir = selected === "fa" ? "rtl" : "ltr";
    if (languageButton) languageButton.textContent = selected === "fa" ? "EN" : "FA";
    try { localStorage.setItem("onyxia-language", selected); } catch (_) {}
    renderPrices();
  }
  let saved = "fa";
  try { saved = localStorage.getItem("onyxia-language") || "fa"; } catch (_) {}
  setLanguage(saved);
  if (languageButton) {
    languageButton.addEventListener("click", () => setLanguage(body.dataset.lang === "fa" ? "en" : "fa"));
  }

  /* billing toggle */
  const cycleButtons = document.querySelectorAll(".billing-toggle [data-cycle]");
  cycleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      billingCycle = button.dataset.cycle === "y" ? "y" : "m";
      cycleButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      renderPrices();
    });
  });

  /* mobile menu */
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

  /* toolkit tabs (without JavaScript every panel stays visible, one under the other) */
  const tabs = Array.from(document.querySelectorAll('.tab-list [role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  if (tabs.length) {
    tabs.forEach((tab, i) => {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      tab.addEventListener("click", () => selectTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        const rtl = root.dir === "rtl";
        let next = -1;
        if (e.key === "ArrowRight") next = rtl ? i - 1 : i + 1;
        else if (e.key === "ArrowLeft") next = rtl ? i + 1 : i - 1;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next >= 0) {
          e.preventDefault();
          selectTab(tabs[(next + tabs.length) % tabs.length], true);
        }
      });
    });
  }

  /* latest release number, read from the public GitHub release; the page works without it */
  const chips = document.querySelectorAll("[data-latest-tag]");
  if (chips.length && "fetch" in window) {
    fetch("https://api.github.com/repos/Onyxia-ea/onyxia-licenses/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.tag_name) return;
        chips.forEach((chip) => { chip.textContent = data.tag_name; chip.hidden = false; });
      })
      .catch(() => {});
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
