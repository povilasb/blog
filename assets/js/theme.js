// Follow the system theme until the reader chooses an appearance for this page.
const root = document.documentElement;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const toggle = document.querySelector("#theme-toggle");

function updateToggle() {
  const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && systemTheme.matches);
  toggle.setAttribute("aria-pressed", String(isDark));
}

toggle.addEventListener("click", () => {
  root.dataset.theme = toggle.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  updateToggle();
});
systemTheme.addEventListener("change", updateToggle);

updateToggle();
toggle.hidden = false;
