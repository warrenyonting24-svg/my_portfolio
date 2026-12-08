/** Reveal sections once as they enter the viewport. */
export function initReveal(): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>(".reveal-section"));
  if (targets.length === 0) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
  );

  targets.forEach((el) => observer.observe(el));
}
