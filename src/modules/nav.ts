/** Sticky header, mobile navigation drawer, active-section scroll-spy, and scroll progress. */
const mobileQuery = window.matchMedia("(max-width: 51.25rem)");

export function closeMobileDrawer(): void {
  const drawer = document.querySelector<HTMLElement>("#mobile-drawer");
  const toggle = document.querySelector<HTMLButtonElement>("#menu-toggle");
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("is-locked");
}

function initMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>("#menu-toggle");
  const drawer = document.querySelector<HTMLElement>("#mobile-drawer");
  const closeBtn = document.querySelector<HTMLButtonElement>("#mobile-drawer-close");
  const backdrop = document.querySelector<HTMLElement>("#mobile-drawer-backdrop");
  if (!toggle || !drawer) return;

  const openDrawer = (): void => {
    drawer.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("is-locked");
    closeBtn?.focus();
  };

  toggle.addEventListener("click", () => {
    if (drawer.hidden) openDrawer();
    else closeMobileDrawer();
  });

  closeBtn?.addEventListener("click", () => {
    closeMobileDrawer();
    toggle.focus();
  });

  backdrop?.addEventListener("click", closeMobileDrawer);

  drawer.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a, button[data-open-book]")) {
      closeMobileDrawer();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      closeMobileDrawer();
      toggle.focus();
    }
  });

  mobileQuery.addEventListener("change", (e) => {
    if (!e.matches) closeMobileDrawer();
  });
}

export function refreshScrollSpy(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-section]"));
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
  const bar = document.querySelector<HTMLElement>("#progress");
  const header = document.querySelector<HTMLElement>("#site-header");

  if (sections.length === 0) {
    links.forEach((l) => l.removeAttribute("aria-current"));
    if (bar) bar.style.transform = "scaleX(0)";
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
    return;
  }

  const alias: Record<string, string> = { philosophy: "journey", resume: "contact" };
  const line = window.innerHeight * 0.35;
  let activeId = sections[0]?.id ?? "home";

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= line) activeId = section.id;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    activeId = sections[sections.length - 1]?.id ?? activeId;
  }

  const target = alias[activeId] ?? activeId;
  for (const link of links) {
    if (link.dataset.section === target) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }

  header?.classList.toggle("is-scrolled", window.scrollY > 8);
  if (bar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
  }
}

export function initNav(): void {
  initMenu();
  let ticking = false;

  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      refreshScrollSpy();
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  refreshScrollSpy();
}
