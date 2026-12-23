(() => {
  const root = document.documentElement;
  const storageKey = "crafted-icons-theme";

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      root.dataset.theme = savedTheme;
    }
  } catch {
    // The system theme still applies when storage is unavailable.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const theme = document.getElementById("theme");
    theme.value = root.dataset.theme ?? "system";
    theme.addEventListener("change", () => {
      root.dataset.theme = theme.value;
      try {
        localStorage.setItem(storageKey, theme.value);
      } catch {
        // The choice still applies on the current page.
      }
    });
  });
})();
