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
    const activeTheme = root.dataset.theme ?? "system";
    for (const option of theme.querySelectorAll('input[name="appearance"]')) {
      option.checked = option.value === activeTheme;
    }
    theme.addEventListener("change", ({ target }) => {
      root.dataset.theme = target.value;
      try {
        localStorage.setItem(storageKey, target.value);
      } catch {
        // The choice still applies on the current page.
      }
    });
  });
})();
