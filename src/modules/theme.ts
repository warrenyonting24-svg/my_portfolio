export type Theme = "light" | "dark";

const KEY = "wy-theme";

function current(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function apply(theme: Theme, button: HTMLButtonElement): void {
  document.documentElement.dataset.theme = theme;
  button.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to paper light theme" : "Switch to evergreen dark theme",
  );
  button.setAttribute("aria-pressed", String(theme === "dark"));
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#182b24" : "#263d32";
}

export function initTheme(): void {
  const button = document.querySelector<HTMLButtonElement>("#theme-toggle");
  if (!button) return;

  apply(current(), button);

  button.addEventListener("click", () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    apply(next, button);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Storage may be blocked in private mode
    }
  });
}
