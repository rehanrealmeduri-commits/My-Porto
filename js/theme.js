(function () {
  const storageKey = "raihan-portfolio-theme";
  const root = document.documentElement;

  function getCurrentLanguage() {
    return localStorage.getItem("raihan-portfolio-language") || "id";
  }

  function getTheme() {
    return localStorage.getItem(storageKey) || "dark";
  }

  function updateThemeButton() {
    const button = document.getElementById("themeToggle");
    if (!button) return;

    const theme = root.dataset.theme || getTheme();
    const language = getCurrentLanguage();
    const translations = window.portfolioTranslations || {};
    const labels = translations[language] ? translations[language].controls : translations.id.controls;
    const icon = button.querySelector(".theme-icon");

    if (icon) {
      icon.textContent = theme === "dark" ? "☾" : "☀";
    }

    button.setAttribute("aria-label", theme === "dark" ? labels.themeToLight : labels.themeToDark);
  }

  function applyTheme(theme) {
    const nextTheme = theme === "light" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    localStorage.setItem(storageKey, nextTheme);
    updateThemeButton();
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: nextTheme } }));
  }

  root.dataset.theme = getTheme();

  document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("themeToggle");
    updateThemeButton();

    if (button) {
      button.addEventListener("click", function () {
        applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
      });
    }
  });

  window.addEventListener("languagechange", updateThemeButton);

  window.portfolioTheme = {
    get: getTheme,
    set: applyTheme,
    updateButton: updateThemeButton
  };
})();
