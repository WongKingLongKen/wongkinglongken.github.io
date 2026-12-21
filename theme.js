const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

root.dataset.theme = savedTheme === "light" ? "light" : "dark";

function updateThemeToggle() {
  const isLight = root.dataset.theme === "light";
  themeToggle.textContent = isLight ? "[ DARK / BLACK ]" : "[ LIGHT / GOLD ]";
  themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark black" : "light gold"} theme`);
  themeToggle.setAttribute("aria-pressed", String(isLight));
}

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  updateThemeToggle();
});
