import {
  ACHIEVEMENTS,
  EDUCATION_TIMELINE,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "./portfolio-data";
import { openGallery } from "./gallery";
import { iconSvg } from "./icons";

interface BookSpread {
  tabLabel: string;
  bookmark: string;
  pLeft: string;
  pRight: string;
  leftHtml: string;
  rightHtml: string;
}

function buildSpreads(): BookSpread[] {
  const tocItems = [
    { idx: 2, num: "I", title: "About the Author" },
    { idx: 3, num: "II", title: "Things I've Built" },
    { idx: 4, num: "III", title: "Tools of My Trade" },
    { idx: 5, num: "IV", title: "My Educational Journey" },
    { idx: 6, num: "V", title: "Achievements & Certificates" },
    { idx: 7, num: "VI", title: "Notes to My Future Self" },
    { idx: 8, num: "VII", title: "My Resume" },
    { idx: 9, num: "VIII", title: "Let's Connect" },
  ];

  const previewProjects = PROJECTS.filter((p) => Boolean(p.image));

  return [
    // Spread 1: Table of Contents & Prologue
    {
      tabLabel: "Contents",
      bookmark: "TABLE OF CONTENTS",
      pLeft: "p. 01",
      pRight: "p. 02",
      leftHtml: `
        <span class="book-kicker">Prologue · Table of Contents</span>
        <h2 class="book-heading">The Book of Warren</h2>
        <p class="book-copy">Select any chapter below to jump directly, or turn the pages in order.</p>
        <div class="book-toc-grid">
          ${tocItems
            .map(
              (item) => `
            <button type="button" class="book-toc-item" data-book-go="${item.idx}">
              <span>CH. ${item.num}</span>
              <span>${item.title}</span>
            </button>`,
            )
            .join("")}
        </div>
      `,
      rightHtml: `
        <span class="book-kicker">Opening Note</span>
        <h2 class="book-subheading">Learning. Building. Growing.</h2>
        <figure class="book-portrait-card">
          <img src="${PROFILE.portrait}" alt="${PROFILE.portraitAlt}" decoding="async" />
          <figcaption class="book-portrait-caption">${PROFILE.school} · ${PROFILE.program}</figcaption>
        </figure>
        <p class="book-copy">${PROFILE.introBio}</p>
        <blockquote class="book-quote">“${PROFILE.quote}”</blockquote>
      `,
    },
    // Spread 2: Chapter I — About the Author
    {
      tabLabel: "I. About",
      bookmark: "CHAPTER I · ABOUT",
      pLeft: "p. 03",
      pRight: "p. 04",
      leftHtml: `
        <span class="book-kicker">Chapter I · About the Author</span>
        <h2 class="book-heading">The Person Behind the Pages</h2>
        ${PROFILE.aboutParagraphs.map((p) => `<p class="book-copy">${p}</p>`).join("")}
      `,
      rightHtml: `
        <span class="book-kicker">Background &amp; Direction</span>
        <h2 class="book-subheading">Current Focus &amp; Availability</h2>
        <blockquote class="book-quote">“${PROFILE.quote}”</blockquote>
        <ul class="book-list">
          <li><strong>Role:</strong> ${PROFILE.role}</li>
          <li><strong>Education:</strong> Third-year BSIT student at ${PROFILE.school}</li>
          <li><strong>Approach:</strong> Curious, practical, and steadily learning through real builds</li>
          <li><strong>Availability:</strong> ${PROFILE.status}</li>
        </ul>
      `,
    },
    // Spread 3: Chapter II — Things I've Built (Balanced Left List + Right Compact Previews)
    {
      tabLabel: "II. Projects",
      bookmark: "CHAPTER II · PROJECTS",
      pLeft: "p. 05",
      pRight: "p. 06",
      leftHtml: `
        <span class="book-kicker">Chapter II · Things I've Built</span>
        <h2 class="book-heading">Selected Projects</h2>
        <ul class="book-list">
          ${PROJECTS.map(
            (p) => `
            <li>
              <strong>${p.number} — ${p.title}</strong> · <span>${p.status}</span><br />
              <span>${p.shortDesc}</span><br />
              <a href="#/projects/${p.id}" data-book-project="${p.id}" style="color:var(--forest-green);font-weight:500;text-decoration:underline;text-underline-offset:3px;">
                Open Case Study →
              </a>
            </li>`,
          ).join("")}
        </ul>
      `,
      rightHtml: `
        <span class="book-kicker">Visual Archive · Verified Screens</span>
        <h2 class="book-subheading">Interface Previews</h2>
        <p class="book-copy">Organized previews of available project screens. UPass has no screenshot attached and is documented on the left.</p>
        <div class="book-preview-grid">
          ${previewProjects
            .map(
              (p) => `
            <button type="button" class="book-preview-card" data-book-gallery="${p.id}" aria-label="Enlarge ${p.title} screenshot in gallery">
              <div class="book-preview-thumb">
                <img src="${p.image}" alt="${p.imageAlt ?? p.title}" loading="lazy" decoding="async" />
              </div>
              <div class="book-preview-meta">
                <strong>${p.number} · ${p.title}</strong>
                <span>${p.status}${p.stack.length > 0 ? ` · ${p.stack.join(", ")}` : ""}</span>
                <span class="book-preview-hint">Click to enlarge in gallery →</span>
              </div>
            </button>`,
            )
            .join("")}
        </div>
      `,
    },
    // Spread 4: Chapter III — Tools of My Trade
    {
      tabLabel: "III. Skills",
      bookmark: "CHAPTER III · SKILLS",
      pLeft: "p. 07",
      pRight: "p. 08",
      leftHtml: `
        <span class="book-kicker">Chapter III · Tools of My Trade</span>
        <h2 class="book-heading">Technical Foundations</h2>
        <p class="book-copy">Grouped by discipline rather than arbitrary percentages—each entry reflects hands-on coursework or ongoing project practice.</p>
        <ul class="book-list">
          ${SKILLS.slice(0, 2)
            .map((s) => `<li><strong>${s.discipline}:</strong> ${s.tools}</li>`)
            .join("")}
        </ul>
      `,
      rightHtml: `
        <span class="book-kicker">Systems &amp; Environment</span>
        <h2 class="book-subheading">Languages, Data &amp; Editors</h2>
        <ul class="book-list">
          ${SKILLS.slice(2)
            .map((s) => `<li><strong>${s.discipline}:</strong> ${s.tools}</li>`)
            .join("")}
        </ul>
        <p class="book-copy">Currently building full-stack experience with Laravel, React, PHP, JavaScript, and MySQL while strengthening Java fundamentals.</p>
      `,
    },
    // Spread 5: Chapter IV — My Educational Journey
    {
      tabLabel: "IV. Journey",
      bookmark: "CHAPTER IV · JOURNEY",
      pLeft: "p. 09",
      pRight: "p. 10",
      leftHtml: `
        <span class="book-kicker">Chapter IV · Educational Journey</span>
        <h2 class="book-heading">College &amp; Training</h2>
        <ul class="book-list">
          ${EDUCATION_TIMELINE.slice(0, 2)
            .map((e) => `<li><strong>${e.title}</strong> (${e.period})<br />${e.detail}</li>`)
            .join("")}
        </ul>
      `,
      rightHtml: `
        <span class="book-kicker">Earlier Foundations</span>
        <h2 class="book-subheading">High School &amp; Elementary</h2>
        <ul class="book-list">
          ${EDUCATION_TIMELINE.slice(2)
            .map((e) => `<li><strong>${e.title}</strong> (${e.period})<br />${e.detail}</li>`)
            .join("")}
        </ul>
      `,
    },
    // Spread 6: Chapter V — Achievements & Certificates
    {
      tabLabel: "V. Awards",
      bookmark: "CHAPTER V · AWARDS",
      pLeft: "p. 11",
      pRight: "p. 12",
      leftHtml: `
        <span class="book-kicker">Chapter V · Achievements</span>
        <h2 class="book-heading">Milestones Along the Way</h2>
        <p class="book-copy">Verified academic recognition and competency certification earned during my Senior High School ICT track and technical training.</p>
        <ul class="book-list">
          <li><strong>Senior High School Strand:</strong> Information and Communications Technology (ICT)</li>
          <li><strong>Practical Training:</strong> On-the-Job Training at Padada Local Government Unit</li>
        </ul>
      `,
      rightHtml: `
        <span class="book-kicker">Verified Records</span>
        <h2 class="book-subheading">Awards &amp; Certification</h2>
        <ul class="book-list">
          ${ACHIEVEMENTS.map(
            (a) => `<li><strong>${a.title}</strong> (${a.kicker})<br />${a.description}</li>`,
          ).join("")}
        </ul>
      `,
    },
    // Spread 7: Chapter VI — Notes to My Future Self
    {
      tabLabel: "VI. Notes",
      bookmark: "CHAPTER VI · NOTES",
      pLeft: "p. 13",
      pRight: "p. 14",
      leftHtml: `
        <span class="book-kicker">Chapter VI · Learning Philosophy</span>
        <h2 class="book-heading">Still Learning. Still Growing.</h2>
        <ul class="book-list">
          ${PRINCIPLES.slice(0, 2)
            .map((p) => `<li><strong>${p.num} — ${p.title}:</strong> ${p.description}</li>`)
            .join("")}
        </ul>
      `,
      rightHtml: `
        <span class="book-kicker">Development Goals</span>
        <h2 class="book-subheading">How I Keep Improving</h2>
        <ul class="book-list">
          <li><strong>${PRINCIPLES[2]!.num} — ${PRINCIPLES[2]!.title}:</strong> ${PRINCIPLES[2]!.description}</li>
          <li><strong>Next Goal:</strong> Complete ongoing full-stack features in Grandview Hotel &amp; Suites and StudyBuddy.</li>
        </ul>
        <blockquote class="book-quote">“Every story has another chapter. Mine is still being written.”</blockquote>
      `,
    },
    // Spread 8: Chapter VII — My Resume
    {
      tabLabel: "VII. Resume",
      bookmark: "CHAPTER VII · RESUME",
      pLeft: "p. 15",
      pRight: "p. 16",
      leftHtml: `
        <span class="book-kicker">Chapter VII · My Resume</span>
        <h2 class="book-heading">Background Summary</h2>
        <p class="book-copy">${PROFILE.introBio}</p>
        <div style="display:grid;gap:10px;margin-top:4px;">
          <a href="${PROFILE.resumePdf}" target="_blank" rel="noopener" class="book-btn-dark">
            <span>View Resume PDF</span>
            ${iconSvg("arrowOut", "ui-icon-sm")}
          </a>
          <a href="${PROFILE.resumePdf}" download class="book-btn-paper">
            <span>Download Resume PDF</span>
            ${iconSvg("doc", "ui-icon-sm")}
          </a>
        </div>
      `,
      rightHtml: `
        <span class="book-kicker">Curriculum Vitae</span>
        <h2 class="book-subheading">Education, Training &amp; Stack</h2>
        <ul class="book-list">
          <li><strong>Name:</strong> ${PROFILE.name} (${PROFILE.role})</li>
          <li><strong>College:</strong> ${PROFILE.school} · ${PROFILE.program}</li>
          <li><strong>High School:</strong> Sulop National Junior and Senior High School (ICT Strand)</li>
          <li><strong>Experience &amp; Awards:</strong> Padada LGU OJT · TESDA NC II · SHS Academic Awards</li>
          <li><strong>Stack:</strong> ${SKILLS.map((s) => s.tools).join(" · ")}</li>
        </ul>
      `,
    },
    // Spread 9: Chapter VIII — Let's Connect & Closing Spread
    {
      tabLabel: "VIII. Connect",
      bookmark: "CHAPTER VIII · EPILOGUE",
      pLeft: "p. 17",
      pRight: "p. 18",
      leftHtml: `
        <span class="book-kicker">Chapter VIII · Let's Connect</span>
        <h2 class="book-heading">Let's Build Something Together.</h2>
        <p class="book-copy">I'm open to internship opportunities, collaboration, and conversations about software development, coursework projects, or new ideas.</p>
        <blockquote class="book-quote">“Thank you for reading this chapter of my journey.”</blockquote>
      `,
      rightHtml: `
        <span class="book-kicker">Direct Channels</span>
        <h2 class="book-subheading">Reach Out</h2>
        <div style="display:grid;gap:10px;">
          <a href="mailto:${PROFILE.email}" class="book-btn-dark">
            <span>Email Me (${PROFILE.email})</span>
            ${iconSvg("mail", "ui-icon-sm")}
          </a>
          <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer" class="book-btn-paper">
            <span>GitHub</span>
            ${iconSvg("arrowOut", "ui-icon-sm")}
          </a>
          <a href="${PROFILE.facebook}" target="_blank" rel="noopener noreferrer" class="book-btn-paper">
            <span>Facebook</span>
            ${iconSvg("arrowOut", "ui-icon-sm")}
          </a>
        </div>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="book-btn-paper" data-book-go="0">Back to Beginning</button>
          <button type="button" class="book-btn-dark" data-book-close>Return to Website</button>
        </div>
      `,
    },
  ];
}

const SPREADS = buildSpreads();
const MOBILE_QUERY = window.matchMedia("(max-width: 900px)");

let overlay: HTMLElement | null = null;
let coverStage: HTMLElement | null = null;
let hardcoverEl: HTMLElement | null = null;
let spreadStage: HTMLElement | null = null;
let spreadEl: HTMLElement | null = null;
let leftContent: HTMLElement | null = null;
let rightContent: HTMLElement | null = null;
let leftPageNum: HTMLElement | null = null;
let rightPageNum: HTMLElement | null = null;
let bookmarkEl: HTMLElement | null = null;
let indicatorEl: HTMLElement | null = null;
let mobileSelectEl: HTMLSelectElement | null = null;
let prevBtn: HTMLButtonElement | null = null;
let nextBtn: HTMLButtonElement | null = null;

// spreadIndex: 0 = hardcover, 1..9 = spreads
let currentSpread = 0;
let mobileSide: "left" | "right" = "left";
let onProjectNavigate: ((projectId: string, fromSpread: number) => void) | null = null;
let onBookClosed: (() => void) | null = null;

function triggerTurnAnimation(direction: "next" | "prev"): void {
  if (!spreadEl) return;
  spreadEl.classList.remove("turn-next", "turn-prev");
  void spreadEl.offsetWidth;
  spreadEl.classList.add(direction === "next" ? "turn-next" : "turn-prev");
}

function renderBook(spreadIdx: number, direction: "next" | "prev" = "next"): void {
  currentSpread = Math.max(0, Math.min(SPREADS.length, spreadIdx));

  overlay?.querySelectorAll<HTMLButtonElement>(".book-tab").forEach((tab) => {
    const idx = Number(tab.dataset.bookGo ?? "0");
    tab.classList.toggle("is-active", idx === currentSpread);
  });

  if (mobileSelectEl) {
    mobileSelectEl.value = String(currentSpread);
  }

  if (currentSpread === 0) {
    if (coverStage) coverStage.hidden = false;
    if (spreadStage) spreadStage.hidden = true;
    hardcoverEl?.classList.remove("is-opening");
    return;
  }

  const spread = SPREADS[currentSpread - 1]!;
  if (coverStage) coverStage.hidden = true;
  if (spreadStage) spreadStage.hidden = false;

  if (leftContent) leftContent.innerHTML = spread.leftHtml;
  if (rightContent) rightContent.innerHTML = spread.rightHtml;
  if (leftPageNum) leftPageNum.textContent = spread.pLeft;
  if (rightPageNum) rightPageNum.textContent = spread.pRight;
  if (bookmarkEl) bookmarkEl.textContent = spread.bookmark;
  if (spreadEl) spreadEl.dataset.mobileSide = mobileSide;

  if (indicatorEl) {
    indicatorEl.textContent = MOBILE_QUERY.matches
      ? `${spread.bookmark} · ${mobileSide === "left" ? spread.pLeft : spread.pRight}`
      : `Spread ${currentSpread} of ${SPREADS.length} · ${spread.bookmark}`;
  }

  if (prevBtn) prevBtn.disabled = false;
  if (nextBtn) {
    nextBtn.disabled = currentSpread === SPREADS.length && (!MOBILE_QUERY.matches || mobileSide === "right");
  }

  triggerTurnAnimation(direction);
}

function goNext(): void {
  if (currentSpread === 0) {
    openStory();
    return;
  }
  if (MOBILE_QUERY.matches && mobileSide === "left") {
    mobileSide = "right";
    renderBook(currentSpread, "next");
    return;
  }
  if (currentSpread < SPREADS.length) {
    mobileSide = "left";
    renderBook(currentSpread + 1, "next");
  }
}

function goPrev(): void {
  if (currentSpread === 0) return;
  if (MOBILE_QUERY.matches && mobileSide === "right") {
    mobileSide = "left";
    renderBook(currentSpread, "prev");
    return;
  }
  if (currentSpread === 1) {
    renderBook(0, "prev");
    return;
  }
  mobileSide = MOBILE_QUERY.matches ? "right" : "left";
  renderBook(currentSpread - 1, "prev");
}

function openStory(): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  mobileSide = "left";
  if (!hardcoverEl || reduced) {
    renderBook(1, "next");
    return;
  }
  hardcoverEl.classList.add("is-opening");
  window.setTimeout(() => {
    renderBook(1, "next");
  }, 320);
}

export function openBookView(startSpread = 0): void {
  if (!overlay) return;
  overlay.hidden = false;
  document.body.classList.add("is-locked");
  mobileSide = "left";
  renderBook(startSpread, "next");
  overlay.querySelector<HTMLButtonElement>("#book-close-btn")?.focus();
}

export function closeBookView(notify = true): void {
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  document.body.classList.remove("is-locked");
  if (notify) onBookClosed?.();
}

export function isBookOpen(): boolean {
  return Boolean(overlay && !overlay.hidden);
}

export function initBookView(options: {
  onOpenProject: (projectId: string, fromSpread: number) => void;
  onClose: () => void;
}): void {
  onProjectNavigate = options.onOpenProject;
  onBookClosed = options.onClose;

  const container = document.createElement("div");
  container.id = "book-view-overlay";
  container.className = "book-overlay";
  container.setAttribute("role", "dialog");
  container.setAttribute("aria-modal", "true");
  container.setAttribute("aria-label", "The Book of Warren — Interactive Book View");
  container.hidden = true;

  container.innerHTML = `
    <header class="book-topbar">
      <div class="book-topbar-inner">
        <button type="button" class="book-brand-btn" data-book-go="0">THE BOOK OF WARREN</button>

        <nav class="book-chapters-nav" aria-label="Book chapters">
          <button type="button" class="book-tab is-active" data-book-go="0">Cover</button>
          ${SPREADS.map(
            (s, i) => `<button type="button" class="book-tab" data-book-go="${i + 1}">${s.tabLabel}</button>`,
          ).join("")}
        </nav>

        <div class="book-topbar-actions">
          <button type="button" class="book-gold-btn" data-book-go="1" aria-label="Open Table of Contents">
            ${iconSvg("toc", "ui-icon-sm")}
            <span>Contents</span>
          </button>
          <button id="book-close-btn" type="button" class="book-gold-btn" data-book-close aria-label="Close Book and return to website">
            ${iconSvg("close", "ui-icon-sm")}
            <span>Close Book</span>
          </button>
        </div>
      </div>
    </header>

    <div class="book-desk">
      <!-- Hardcover -->
      <div id="book-cover-stage" class="book-cover-stage">
        <div id="hardcover-book" class="hardcover-book">
          <div class="hardcover-spine" aria-hidden="true">
            <span class="hardcover-spine-line"></span>
            <span class="hardcover-edition">Edition I</span>
            <span class="hardcover-spine-line"></span>
          </div>

          <div class="hardcover-face">
            <div class="hardcover-frame">
              <div>
                <span class="t-label-sm" style="color:#d6ceb8;letter-spacing:.14em;text-transform:uppercase;">Personal Portfolio</span>
                <div class="hardcover-rule"></div>
              </div>

              <div>
                <h1 class="hardcover-title">WARREN YONTING</h1>
                <p class="hardcover-subtitle">“A Story Still Being Written.”</p>
              </div>

              <div class="hardcover-actions">
                <button id="open-story-btn" type="button" class="hardcover-open-btn">
                  <span>Open My Story</span>
                  ${iconSvg("book")}
                </button>
                <button type="button" class="hardcover-return-link" data-book-close>Return to Normal Website</button>
              </div>
            </div>
          </div>

          <div class="hardcover-edges" aria-hidden="true"></div>
        </div>
      </div>

      <!-- Open Two-Page Spread -->
      <div id="book-spread-stage" class="book-spread-stage" hidden>
        <label for="book-mobile-chapter-select" class="visually-hidden">Jump to chapter</label>
        <select id="book-mobile-chapter-select" class="book-mobile-chapter-select">
          <option value="0">Cover — The Book of Warren</option>
          ${SPREADS.map((s, i) => `<option value="${i + 1}">${s.tabLabel} — ${s.bookmark}</option>`).join("")}
        </select>

        <div class="book-parchment-shell">
          <div id="book-bookmark" class="book-bookmark">TABLE OF CONTENTS</div>
          <div id="book-spread" class="book-spread" data-mobile-side="left">
            <div class="book-spine-crease" aria-hidden="true"></div>

            <article class="book-page book-page-left">
              <div id="book-left-content" class="book-page-content"></div>
              <footer class="book-page-foot">
                <span id="book-left-num" class="tabular-nums">p. 01</span>
                <span>The Book of Warren</span>
              </footer>
            </article>

            <article class="book-page book-page-right">
              <div id="book-right-content" class="book-page-content"></div>
              <footer class="book-page-foot">
                <span>${PROFILE.name}</span>
                <span id="book-right-num" class="tabular-nums">p. 02</span>
              </footer>
            </article>
          </div>
        </div>

        <div class="book-controls">
          <button id="book-prev-btn" type="button" class="book-ctrl-btn">
            ${iconSvg("arrowBack")}
            <span>Previous Page</span>
          </button>

          <span id="book-indicator" class="book-indicator">Spread 1 of ${SPREADS.length}</span>

          <button id="book-next-btn" type="button" class="book-ctrl-btn">
            <span>Next Page</span>
            ${iconSvg("arrowForward")}
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(container);
  overlay = container;
  coverStage = container.querySelector("#book-cover-stage");
  hardcoverEl = container.querySelector("#hardcover-book");
  spreadStage = container.querySelector("#book-spread-stage");
  spreadEl = container.querySelector("#book-spread");
  leftContent = container.querySelector("#book-left-content");
  rightContent = container.querySelector("#book-right-content");
  leftPageNum = container.querySelector("#book-left-num");
  rightPageNum = container.querySelector("#book-right-num");
  bookmarkEl = container.querySelector("#book-bookmark");
  indicatorEl = container.querySelector("#book-indicator");
  mobileSelectEl = container.querySelector("#book-mobile-chapter-select");
  prevBtn = container.querySelector("#book-prev-btn");
  nextBtn = container.querySelector("#book-next-btn");

  container.querySelector("#open-story-btn")?.addEventListener("click", openStory);
  prevBtn?.addEventListener("click", goPrev);
  nextBtn?.addEventListener("click", goNext);

  mobileSelectEl?.addEventListener("change", () => {
    const idx = Number(mobileSelectEl?.value ?? "0");
    mobileSide = "left";
    renderBook(idx, idx >= currentSpread ? "next" : "prev");
  });

  container.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    if (!target) return;

    const closeTrigger = target.closest("[data-book-close]");
    if (closeTrigger) {
      closeBookView(true);
      return;
    }

    const goTrigger = target.closest<HTMLElement>("[data-book-go]");
    if (goTrigger) {
      const idx = Number(goTrigger.dataset.bookGo ?? "0");
      mobileSide = "left";
      renderBook(idx, idx >= currentSpread ? "next" : "prev");
      return;
    }

    const galleryTrigger = target.closest<HTMLElement>("[data-book-gallery]");
    if (galleryTrigger) {
      const slideId = galleryTrigger.dataset.bookGallery;
      openGallery(slideId, galleryTrigger);
      return;
    }

    const projTrigger = target.closest<HTMLAnchorElement>("[data-book-project]");
    if (projTrigger) {
      event.preventDefault();
      const projectId = projTrigger.dataset.bookProject;
      if (projectId) {
        const fromSpread = currentSpread;
        closeBookView(false);
        onProjectNavigate?.(projectId, fromSpread);
      }
    }
  });

  // Mobile swipe navigation
  let touchStartX = 0;
  let touchStartY = 0;
  spreadEl?.addEventListener(
    "touchstart",
    (e) => {
      const t = e.touches[0];
      if (!t) return;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
    },
    { passive: true },
  );
  spreadEl?.addEventListener(
    "touchend",
    (e) => {
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0) goNext();
        else goPrev();
      }
    },
    { passive: true },
  );

  document.addEventListener("keydown", (event) => {
    if (!overlay || overlay.hidden) return;
    // Let Gallery handle keys when Gallery is open on top of Book View
    const galleryEl = document.getElementById("gallery-overlay");
    if (galleryEl && !galleryEl.hidden) return;

    if (event.key === "Escape") closeBookView(true);
    else if (event.key === "ArrowRight") goNext();
    else if (event.key === "ArrowLeft") goPrev();
  });

  MOBILE_QUERY.addEventListener("change", () => {
    if (!overlay?.hidden && currentSpread > 0) renderBook(currentSpread, "next");
  });
}
