const themePreferenceKey = "techbridge-theme";
const rootElement = document.documentElement;

const readThemePreference = () => {
  try {
    return window.localStorage.getItem(themePreferenceKey);
  } catch (error) {
    console.error("Unable to read the saved TechBridge theme preference.", error);
    return null;
  }
};

const saveThemePreference = (theme) => {
  try {
    window.localStorage.setItem(themePreferenceKey, theme);
  } catch (error) {
    console.error("Unable to save the TechBridge theme preference.", error);
  }
};

const applyTheme = (theme) => {
  const activeTheme = theme === "light" || theme === "dark" ? theme : "dark";
  rootElement.dataset.theme = activeTheme;

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = activeTheme === "dark" ? "#151923" : "#f6f7f2";

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", String(activeTheme === "dark"));
    button.querySelector(".theme-toggle-icon").textContent = activeTheme === "dark" ? "☀" : "☾";
  });
};

applyTheme(readThemePreference());

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(readThemePreference());

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      saveThemePreference(nextTheme);
    });
  });
});

window.addEventListener("storage", (event) => {
  if (event.key === themePreferenceKey || event.key === null) {
    applyTheme(event.newValue);
  }
});
