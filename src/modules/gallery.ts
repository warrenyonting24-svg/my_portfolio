import { GALLERY_SLIDES } from "./portfolio-data";
import { iconSvg } from "./icons";

let overlay: HTMLElement | null = null;
let imgEl: HTMLImageElement | null = null;
let titleEl: HTMLElement | null = null;
let captionEl: HTMLElement | null = null;
let counterEl: HTMLElement | null = null;
let thumbButtons: HTMLButtonElement[] = [];
let activeIdx = 0;
let lastFocused: HTMLElement | null = null;

function renderSlide(index: number): void {
  activeIdx = (index + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
  const slide = GALLERY_SLIDES[activeIdx];
  if (!slide || !imgEl || !titleEl || !captionEl || !counterEl) return;

  imgEl.src = slide.src;
  imgEl.alt = slide.alt;
  titleEl.textContent = slide.title;
  captionEl.textContent = slide.caption;
  counterEl.textContent = `0${activeIdx + 1} / 0${GALLERY_SLIDES.length}`;

  thumbButtons.forEach((btn, idx) => {
    btn.classList.toggle("is-active", idx === activeIdx);
    btn.setAttribute("aria-pressed", String(idx === activeIdx));
  });
}

export function closeGallery(): void {
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  document.body.classList.remove("is-locked");
  lastFocused?.focus();
  lastFocused = null;
}

export function openGallery(slideId?: string, trigger?: HTMLElement | null): void {
  if (!overlay) return;
  lastFocused = trigger ?? (document.activeElement as HTMLElement | null);

  const startIndex = slideId
    ? Math.max(
        0,
        GALLERY_SLIDES.findIndex((s) => s.id === slideId),
      )
    : 0;

  renderSlide(startIndex);
  overlay.hidden = false;
  document.body.classList.add("is-locked");
  overlay.querySelector<HTMLButtonElement>("#gallery-close-btn")?.focus();
}

export function initGallery(): void {
  const container = document.createElement("div");
  container.id = "gallery-overlay";
  container.className = "gallery-overlay";
  container.setAttribute("role", "dialog");
  container.setAttribute("aria-modal", "true");
  container.setAttribute("aria-labelledby", "gallery-title");
  container.hidden = true;

  container.innerHTML = `
    <header class="gallery-header">
      <div style="display:flex;align-items:center;gap:14px;">
        <span class="t-label-sm" style="color:var(--antique-gold);letter-spacing:.1em;">PROJECT GALLERY</span>
        <span id="gallery-counter" class="t-label-sm tabular-nums" style="color:#d6ceb8;">01 / 03</span>
      </div>
      <h2 id="gallery-title" class="t-headline-md" style="color:var(--warm-paper);">Project Screenshots</h2>
      <button id="gallery-close-btn" type="button" class="book-gold-btn" aria-label="Close gallery">
        ${iconSvg("close", "ui-icon-sm")}
        <span>Close Gallery</span>
      </button>
    </header>

    <div class="gallery-stage">
      <div class="gallery-viewer-row">
        <button id="gallery-prev-btn" type="button" class="gallery-nav-btn" aria-label="Previous screenshot">
          ${iconSvg("arrowBack", "ui-icon-lg")}
        </button>

        <figure class="gallery-figure">
          <div class="gallery-img-box">
            <img id="gallery-img" src="" alt="" />
          </div>
          <figcaption id="gallery-caption" class="t-body-md" style="color:#d6ceb8;text-align:center;"></figcaption>
        </figure>

        <button id="gallery-next-btn" type="button" class="gallery-nav-btn" aria-label="Next screenshot">
          ${iconSvg("arrowForward", "ui-icon-lg")}
        </button>
      </div>

      <div class="gallery-thumbs" role="group" aria-label="Gallery slides">
        ${GALLERY_SLIDES.map(
          (slide, idx) =>
            `<button type="button" class="gallery-thumb" data-slide-idx="${idx}">0${idx + 1} · ${slide.title}</button>`,
        ).join("")}
      </div>
    </div>
  `;

  document.body.appendChild(container);
  overlay = container;
  imgEl = container.querySelector<HTMLImageElement>("#gallery-img");
  titleEl = container.querySelector<HTMLElement>("#gallery-title");
  captionEl = container.querySelector<HTMLElement>("#gallery-caption");
  counterEl = container.querySelector<HTMLElement>("#gallery-counter");
  thumbButtons = Array.from(container.querySelectorAll<HTMLButtonElement>(".gallery-thumb"));

  container.querySelector("#gallery-close-btn")?.addEventListener("click", closeGallery);
  container.querySelector("#gallery-prev-btn")?.addEventListener("click", () => renderSlide(activeIdx - 1));
  container.querySelector("#gallery-next-btn")?.addEventListener("click", () => renderSlide(activeIdx + 1));
  thumbButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.slideIdx ?? "0");
      renderSlide(idx);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (!overlay || overlay.hidden) return;
    if (event.key === "Escape") closeGallery();
    else if (event.key === "ArrowLeft") renderSlide(activeIdx - 1);
    else if (event.key === "ArrowRight") renderSlide(activeIdx + 1);
  });
}
