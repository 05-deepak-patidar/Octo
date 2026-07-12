// Theme application + floating demo switcher.

const THEMES = ["luxe", "ivory", "ocean", "emerald"];

export function initTheme(config) {
  const root = document.documentElement;
  const theme = THEMES.includes(config.theme) ? config.theme : "luxe";
  root.dataset.theme = theme;

  const themer = document.getElementById("themer");
  if (!config.showThemeSwitcher || !themer) return;

  themer.hidden = false;
  const buttons = themer.querySelectorAll("[data-set-theme]");

  const markActive = () => {
    buttons.forEach((b) =>
      b.classList.toggle("is-active", b.dataset.setTheme === root.dataset.theme)
    );
  };
  markActive();

  let animTimer;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      root.classList.add("theme-anim");
      root.dataset.theme = btn.dataset.setTheme;
      markActive();
      clearTimeout(animTimer);
      animTimer = setTimeout(() => root.classList.remove("theme-anim"), 800);
    });
  });
}
