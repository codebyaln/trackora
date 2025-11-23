
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute("data-theme");
  html.setAttribute("data-theme", currentTheme === "light" ? "dark" : "light");
}

window.addEventListener("DOMContentLoaded", () => {
  // 1. Create toggle button
  const toggle = document.createElement("div");
  toggle.id = "themeToggle";
  toggle.onclick = toggleTheme;
  toggle.textContent = "🌙"; // default icon
  document.body.appendChild(toggle);

});
