import "./main.css";

import { initTheme } from "./modules/theme";
import { closeMobileDrawer, initNav, refreshScrollSpy } from "./modules/nav";
import { initReveal } from "./modules/reveal";
import { initGallery, openGallery } from "./modules/gallery";
import { closeBookView, initBookView, isBookOpen, openBookView } from "./modules/book";
import { initContactForm } from "./modules/contact";
import {
  renderHomeView,
  renderNotFoundView,
  renderProjectCaseStudy,
  renderResumeView,
} from "./modules/views";

const HOME_ANCHORS = new Set([
  "",
  "home",
  "about",
  "projects",
  "skills",
  "journey",
  "achievements",
  "philosophy",
  "resume",
  "contact",
]);

let currentView: "home" | "project" | "resume" | "404" | null = null;
let returnToBookChapter: number | null = null;
let lastBookChapter = 0;

function route(): void {
  const main = document.querySelector<HTMLElement>("#main");
  if (!main) return;

  const rawHash = window.location.hash.replace(/^#/, "");

  // Book View route
  if (rawHash === "/book" || rawHash.startsWith("/book/")) {
    if (currentView !== "home") {
      renderHomeView(main);
      currentView = "home";
      initReveal();
      initContactForm();
    }
    const chapterMatch = /^\/book\/(\d+)$/.exec(rawHash);
    const chapter = chapterMatch ? Number(chapterMatch[1]) : lastBookChapter;
    openBookView(chapter);
    return;
  }

  if (isBookOpen()) {
    closeBookView(false);
  }

  // Case Study route: #/projects/<id>
  if (rawHash.startsWith("/projects/")) {
    const projectId = rawHash.slice("/projects/".length);
    const ok = renderProjectCaseStudy(main, projectId, returnToBookChapter);
    if (ok) {
      currentView = "project";
      window.scrollTo({ top: 0, behavior: "auto" });
      refreshScrollSpy();
      return;
    }
  }

  // Resume Document Viewer route: #/resume
  if (rawHash === "/resume") {
    returnToBookChapter = null;
    currentView = "resume";
    renderResumeView(main);
    window.scrollTo({ top: 0, behavior: "auto" });
    refreshScrollSpy();
    return;
  }

  // Home sections (#home, #about, #projects, etc.)
  if (HOME_ANCHORS.has(rawHash)) {
    returnToBookChapter = null;
    if (currentView !== "home") {
      renderHomeView(main);
      currentView = "home";
      initReveal();
      initContactForm();
    }
    if (rawHash && rawHash !== "home") {
      const target = document.getElementById(rawHash);
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView());
      }
    } else if (rawHash === "home") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    refreshScrollSpy();
    return;
  }

  // Branded 404 fallback for unknown routes
  returnToBookChapter = null;
  currentView = "404";
  renderNotFoundView(main);
  window.scrollTo({ top: 0, behavior: "auto" });
  refreshScrollSpy();
}

function start(): void {
  initTheme();
  initNav();
  initGallery();

  initBookView({
    onOpenProject: (projectId, fromSpread) => {
      lastBookChapter = fromSpread;
      returnToBookChapter = fromSpread;
      window.location.hash = `#/projects/${projectId}`;
    },
    onClose: () => {
      if (window.location.hash.startsWith("#/book")) {
        window.location.hash = "#home";
      }
    },
  });

  document.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    if (!target) return;

    const bookTrigger = target.closest("[data-open-book]");
    if (bookTrigger) {
      closeMobileDrawer();
      lastBookChapter = 0;
      window.location.hash = "#/book";
      return;
    }

    const returnBookTrigger = target.closest<HTMLElement>("[data-return-book]");
    if (returnBookTrigger) {
      const ch = Number(returnBookTrigger.dataset.returnBook ?? "0");
      lastBookChapter = ch;
      return;
    }

    const galleryTrigger = target.closest<HTMLElement>(".gallery-trigger");
    if (galleryTrigger) {
      openGallery(galleryTrigger.dataset.slideId, galleryTrigger);
      return;
    }

    if (target.closest("[data-print-resume]")) {
      window.print();
    }
  });

  window.addEventListener("hashchange", route);
  route();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}
