const body = document.body;
const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const stack = document.querySelector(".identity-stack");
const stackCards = [...document.querySelectorAll(".identity-card")];
const navLinks = [...document.querySelectorAll(".main-nav a")];

// Only track sections that correspond to navigation links for accurate scroll-spy
const navSectionIds = new Set(navLinks.map((link) => link.getAttribute("href").slice(1)));
const trackedSections = [...document.querySelectorAll("main section[id]")]
  .filter((section) => navSectionIds.has(section.id));

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;

  if (progress) progress.style.width = `${percent}%`;
  header?.classList.toggle("scrolled", scrollTop > 40);

  let current = "";
  if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 24) {
    current = "contact";
  } else {
    trackedSections.forEach((section) => {
      if (scrollTop + 160 >= section.offsetTop) current = section.id;
    });
  }

  navLinks.forEach((link) => {
    const isActive = current !== "" && link.getAttribute("href") === `#${current}`;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI, { passive: true });
updateScrollUI();

// Mobile navigation drawer
function closeMenu() {
  if (!nav || !menuToggle) return;
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  const label = menuToggle.querySelector("span");
  if (label) label.textContent = "Menu";
}

menuToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  const label = menuToggle.querySelector("span");
  if (label) label.textContent = isOpen ? "Close" : "Menu";
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (nav?.classList.contains("open") && !nav.contains(event.target) && !menuToggle?.contains(event.target)) {
    closeMenu();
  }
});

// Paper / Night theme switcher with persistence
function setTheme(theme) {
  body.dataset.theme = theme;
  try {
    localStorage.setItem("warren-theme", theme);
  } catch {
    // Ignore storage errors in restricted contexts
  }

  const night = theme === "night";
  themeToggle?.setAttribute("aria-label", night ? "Switch to paper theme" : "Switch to night theme");
  themeToggle?.setAttribute("aria-pressed", String(night));
  if (themeLabel) themeLabel.textContent = night ? "Night / Paper" : "Paper / Night";
}

let savedTheme = "paper";
try {
  if (localStorage.getItem("warren-theme") === "night") savedTheme = "night";
} catch {
  // Ignore storage errors
}
setTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
  setTheme(body.dataset.theme === "night" ? "paper" : "night");
});

// Interactive identity card stack
function resetCardStack() {
  if (!stack) return;
  stack.classList.remove("has-active");
  stackCards.forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-expanded", "false");
  });
}

function selectCard(card) {
  if (!stack || !card) return;
  const wasActive = card.classList.contains("active");

  resetCardStack();

  if (!wasActive) {
    card.classList.add("active");
    card.setAttribute("aria-expanded", "true");
    stack.classList.add("has-active");
  }
}

stackCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    event.stopPropagation();
    selectCard(card);
  });
});

document.addEventListener("click", (event) => {
  if (stack?.classList.contains("has-active") && !stack.contains(event.target)) {
    resetCardStack();
  }
});

// Scroll reveal animations
const revealItems = [
  ...document.querySelectorAll(".section-heading"),
  ...document.querySelectorAll(".grandview-case"),
  ...document.querySelectorAll(".studybuddy-case"),
  ...document.querySelectorAll(".project-note"),
  ...document.querySelectorAll(".journey-item"),
  ...document.querySelectorAll(".skill-group"),
  ...document.querySelectorAll(".explore-grid article"),
  ...document.querySelectorAll(".philosophy-grid article"),
  document.querySelector(".how-i-approach"),
  document.querySelector(".education-record"),
  ...document.querySelectorAll(".education-history-item"),
  document.querySelector(".reflection blockquote"),
  document.querySelector(".moving-forward"),
  document.querySelector(".resume-section"),
  document.querySelector(".contact-box")
].filter(Boolean);

revealItems.forEach((item) => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Subtle pointer tilt on featured case study (desktop fine-pointer only)
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const caseStudy = document.querySelector(".studybuddy-case");

if (caseStudy && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  caseStudy.addEventListener("pointermove", (event) => {
    const rect = caseStudy.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    caseStudy.style.transform =
      `perspective(1200px) rotateX(${(-y * 1.8).toFixed(2)}deg) rotateY(${(x * 1.8).toFixed(2)}deg)`;
  });

  caseStudy.addEventListener("pointerleave", () => {
    caseStudy.style.transform = "";
  });
}

// Project Case Study Modal (strictly grounded in verified project details)
const PROJECT_DATA = {
  grandview: {
    category: "Flagship Full-Stack Project / Hotel Management System",
    title: "Grandview Hotel & Suites",
    meta: [
      "Stack: Laravel • React • PHP • JS • MySQL",
      "Tools: VS Code • MySQL Workbench",
      "Status: In Development",
      "Verified Visual: Public Homepage"
    ],
    sections: [
      {
        heading: "1. Project Overview",
        text: "I’m developing Grandview Hotel & Suites as a centralized platform for organizing hotel workflows and operational information. Through this project, I’m learning how a guest-facing experience can connect with the needs of hotel staff."
      },
      {
        heading: "2. Problem Statement",
        text: "I chose this problem space because scattered records and disconnected tools can make it harder to keep track of room availability, reservations, and guest information."
      },
      {
        heading: "3. Project Objectives",
        text: "My goal is to bring hotel information into one web platform, create a clear public entry point for guests, and develop structured backend workflows as I build out the system."
      },
      {
        heading: "4. Target Users",
        text: "I’m designing the experience around two user groups: guests exploring rooms and availability, and hotel staff who need to manage operational workflows."
      },
      {
        heading: "5. Technologies Used",
        text: "I’m using Laravel (PHP), React (JavaScript), and MySQL. My development tools include Visual Studio Code and MySQL Workbench. I’ll document additional technologies after verifying them in the project source."
      },
      {
        heading: "6. System Architecture",
        text: "I’m structuring the application around a React frontend, a Laravel backend, and a MySQL database. I still need to document the detailed API routes and controller structure from my source code.",
        isPlaceholder: true
      },
      {
        heading: "7. Main Modules and Features",
        text: "In my current screenshot, I can show the public homepage, navigation, availability search, login entry point, and booking entry point. I’ll add internal modules to this case study only after I can verify them in the application.",
        isPlaceholder: true
      },
      {
        heading: "8. Database Design",
        text: "I’m using MySQL as the relational database and MySQL Workbench for database work. I still need to document the exact tables, relationships, and migrations from my project source.",
        isPlaceholder: true
      },
      {
        heading: "9. User Interface",
        text: "I designed the public homepage around a boutique hospitality look, using warm ivory, deep navy, and burgundy accents, with an availability search and an amenities section."
      },
      {
        heading: "10. Development Challenges",
        text: "Coordinating full-stack state between React components, Laravel backend endpoints, and MySQL data models—specific debugging notes to be added as modules are finalized.",
        isPlaceholder: true
      },
      {
        heading: "11. Current Development Status",
        text: "In active development as a major full-stack learning and portfolio project (not yet deployed to production)."
      },
      {
        heading: "12. Future Improvements",
        text: "I plan to add verified screenshots of the modules as I complete them, document my MySQL schema, and publish the source repository when it is ready.",
        isPlaceholder: true
      }
    ]
  },
  studybuddy: {
    category: "Featured Project / Student Platform",
    title: "StudyBuddy",
    meta: ["Status: In Development", "Type: Learning Project", "Repository: Not Yet Published"],
    sections: [
      {
        heading: "1. Overview",
        text: "I’m developing StudyBuddy as a student-focused platform where students can study, connect, and make new friends. It is the project I’ve invested the most effort in so far."
      },
      {
        heading: "2. Problem",
        text: "I’m exploring how a dedicated platform could bring academic study and peer connection together in one place."
      },
      {
        heading: "3. Proposed Solution",
        text: "My current direction is a student platform that combines study support with opportunities to connect. I’ve started with the sign-in experience and am exploring the next core workflows."
      },
      {
        heading: "4. Main Features",
        text: "I’ve created the sign-in interface shown in the preview. I’m still developing the additional study and social modules, so I’ll document them as I complete and verify them.",
        isPlaceholder: true
      },
      {
        heading: "5. Technologies Used",
        text: "Frontend and backend stack details are to be documented once the active development phase stabilizes.",
        isPlaceholder: true
      },
      {
        heading: "6. Development Process",
        text: "Following an iterative approach (Understand → Plan → Design → Develop → Test → Improve) as an ongoing personal learning project."
      },
      {
        heading: "7. Challenges and Lessons Learned",
        text: "Currently in active development — key technical challenges and lessons learned will be recorded as features are tested.",
        isPlaceholder: true
      },
      {
        heading: "8. Future Improvements",
        text: "I plan to continue developing the core study and connection workflows, then share the source code and a live preview when they are ready.",
        isPlaceholder: true
      }
    ]
  },
  upass: {
    category: "Student Project / Automation System",
    title: "UPass",
    meta: ["Stack: Java / NetBeans", "Category: Automation", "Status: Completed Coursework"],
    sections: [
      {
        heading: "1. Overview",
        text: "I built UPass, a Uniform Pass Automation System, to automate Uniform Pass issuance and store user records."
      },
      {
        heading: "2. Problem",
        text: "Manual handling and tracking of uniform passes and student records can be repetitive and prone to misplacement."
      },
      {
        heading: "3. Proposed Solution",
        text: "I built a Java desktop application to automate Uniform Pass generation and store associated user records."
      },
      {
        heading: "4. Main Features",
        text: "Automated Uniform Pass generation and user record storage.",
        isPlaceholder: false
      },
      {
        heading: "5. Technologies Used",
        text: "Java and NetBeans IDE (database/storage details to be documented).",
        isPlaceholder: false
      },
      {
        heading: "6. Development Process",
        text: "I built this as a hands-on student project to practice Java desktop development and automation logic."
      },
      {
        heading: "7. Challenges and Lessons Learned",
        text: "I can expand this section with the specific implementation challenges I encountered and what I learned from them.",
        isPlaceholder: true
      },
      {
        heading: "8. Future Improvements",
        text: "If I revisit this project, I would like to add more screenshots, publish the source repository, and explore reporting or export features.",
        isPlaceholder: true
      }
    ]
  },
  "store-management": {
    category: "Student Project / Management System",
    title: "Store Management System",
    meta: ["Stack: Java / NetBeans", "Category: Management", "Preview: Login Interface"],
    sections: [
      {
        heading: "1. Overview",
        text: "I created this desktop application as hands-on practice with Java and application development."
      },
      {
        heading: "2. Problem",
        text: "Practicing how to structure login flows, management screens, and record operations in a desktop business application."
      },
      {
        heading: "3. Proposed Solution",
        text: "I developed a Java-based Store Management System with a dedicated login screen and management interface."
      },
      {
        heading: "4. Main Features",
        text: "User login screen (shown in preview) and core store management workflows. Full module list to be documented.",
        isPlaceholder: true
      },
      {
        heading: "5. Technologies Used",
        text: "Java and NetBeans IDE (with MySQL/database integration details to be confirmed and documented).",
        isPlaceholder: false
      },
      {
        heading: "6. Development Process",
        text: "Developed through step-by-step practice in NetBeans to strengthen Java GUI and application structure skills."
      },
      {
        heading: "7. Challenges and Lessons Learned",
        text: "Detailed notes on form validation and application flow to be added.",
        isPlaceholder: true
      },
      {
        heading: "8. Future Improvements",
        text: "Document full inventory/sales modules and attach repository link once published.",
        isPlaceholder: true
      }
    ]
  }
};

const modal = document.getElementById("case-modal");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalBody = document.getElementById("modal-body");
const modalCloseBtn = modal?.querySelector(".modal-close");
let lastFocusedElement = null;

function openCaseModal(projectId, trigger) {
  const data = PROJECT_DATA[projectId];
  if (!modal || !data) return;

  lastFocusedElement = trigger || document.activeElement;
  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;

  modalMeta.innerHTML = data.meta.map((item) => `<span>${item}</span>`).join("");
  modalBody.innerHTML = data.sections
    .map(
      (sec) => `
        <section class="case-section-block">
          <h3>${sec.heading}</h3>
          <p class="${sec.isPlaceholder ? "case-placeholder" : ""}">${sec.text}</p>
        </section>
      `
    )
    .join("");

  modal.hidden = false;
  body.classList.add("modal-open");
  modalCloseBtn?.focus();
}

function closeCaseModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  body.classList.remove("modal-open");
  lastFocusedElement?.focus();
}

document.querySelectorAll(".case-study-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openCaseModal(trigger.dataset.projectId, trigger);
  });
});

modal?.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeCaseModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (modal && !modal.hidden) closeCaseModal();
    if (nav?.classList.contains("open")) closeMenu();
  }

  // Keep keyboard focus inside the open case-study dialog.
  if (event.key === "Tab" && modal && !modal.hidden) {
    const focusable = [...modal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((element) => element.getClientRects().length > 0);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

