const root = document.documentElement;
const theme = document.querySelector(".theme");

function reflectTheme() {
  theme.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
}

reflectTheme();
theme.hidden = false;
theme.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("yuhao-theme", root.dataset.theme); } catch {}
  reflectTheme();
});

const languageSwitch = document.querySelector("[data-language-switch]");

function keepSection() {
  languageSwitch.hash = location.hash;
}

keepSection();
window.addEventListener("hashchange", keepSection);
