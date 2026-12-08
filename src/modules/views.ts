import {
  ACHIEVEMENTS,
  EDUCATION_TIMELINE,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectItem,
} from "./portfolio-data";
import { iconSvg } from "./icons";

function renderProjectRow(project: ProjectItem, index: number): string {
  const flipped = index % 2 === 1;
  const mediaHtml = project.image
    ? `
      <div class="project-media">
        <img
          src="${project.image}"
          alt="${project.imageAlt ?? project.title}"
          loading="lazy"
          decoding="async"
        />
      </div>`
    : `
      <div class="project-media project-placeholder-card">
        <div class="project-placeholder-top">
          <span class="t-label-sm" style="text-transform:uppercase;">Desktop Application</span>
          ${iconSvg("desktop", "ui-icon-lg")}
        </div>
        <div style="display:grid;gap:8px;">
          <p class="t-headline-md">Uniform Pass Automation System</p>
          <p class="t-body-md text-muted">${project.unavailableNote ?? ""}</p>
        </div>
        <div class="t-label-sm text-muted">${project.stack.join(" · ")}</div>
      </div>`;

  const stackHtml =
    project.stack.length > 0
      ? `<div class="tag-row">${project.stack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}</div>`
      : `<p class="t-label-sm text-muted">${project.stackNote ?? ""}</p>`;

  const infoHtml = `
    <div class="project-info">
      <div class="project-meta-row">
        <span class="t-label-sm tabular-nums" style="color:var(--accent);">PROJECT ${project.number}</span>
        <span class="pill-tag">${project.status}</span>
      </div>
      <h3 class="t-headline-lg">${project.title}</h3>
      <p class="t-body-md text-muted">${project.shortDesc}</p>
      ${stackHtml}
      <div class="project-actions-row">
        <a href="#/projects/${project.id}" class="btn btn-outline">
          <span class="t-label-lg">View Details</span>
          ${iconSvg("arrowOut")}
        </a>
        ${
          project.image
            ? `<button type="button" class="btn btn-outline gallery-trigger" data-slide-id="${project.id}">
                ${iconSvg("fullscreen")}
                <span class="t-label-lg">Gallery</span>
              </button>`
            : ""
        }
        ${
          project.id === "trabaholink"
            ? `<a href="https://trabaholink.test/" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                <span class="t-label-lg">Visit Site</span>
              </a>`
            : ""
        }
      </div>
    </div>`;

  return `
    <article class="project-row reveal-section ${flipped ? "is-flipped" : ""}">
      ${mediaHtml}
      ${infoHtml}
    </article>`;
}

export function renderHomeView(main: HTMLElement): void {
  main.innerHTML = `
    <!-- 1. HERO -->
    <section class="hero-section" id="home" aria-labelledby="hero-title">
      <div class="hero-grid">
        <div class="hero-copy">
          <span class="status-badge hero-stagger" role="status">
            <span class="status-dot" aria-hidden="true"></span>
            <span class="t-label-sm">${PROFILE.status}</span>
          </span>

          <div class="hero-title-group hero-stagger">
            <span class="eyebrow">${PROFILE.name} — ${PROFILE.role}</span>
            <h1 id="hero-title" class="t-display-xl">Learning. Building. Growing.</h1>
          </div>

          <p class="t-title-lg hero-stagger" style="max-width:34rem;">${PROFILE.introShort}</p>

          <p class="t-body-lg text-muted hero-stagger" style="max-width:60ch;">${PROFILE.introBio}</p>

          <div class="hero-actions hero-stagger">
            <a href="#projects" class="btn btn-primary">
              <span class="t-label-lg">View Projects</span>
              ${iconSvg("arrowDown")}
            </a>
            <a href="#resume" class="btn btn-secondary">
              <span class="t-label-lg">View Resume</span>
            </a>
          </div>
        </div>

        <figure class="hero-portrait-frame hero-portrait-anim">
          <div class="hero-portrait-media">
            <img src="${PROFILE.portrait}" alt="${PROFILE.portraitAlt}" fetchpriority="high" decoding="async" />
          </div>
          <figcaption class="hero-portrait-caption">
            <span class="t-label-sm">${PROFILE.school}</span>
            <span class="t-label-sm">${PROFILE.program}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- 2. ABOUT ME -->
    <section class="section-block reveal-section" id="about" aria-labelledby="about-title">
      <div class="split-5-7">
        <div style="display:grid;gap:24px;">
          <div style="display:grid;gap:12px;">
            <span class="eyebrow">02 / About Me</span>
            <h2 id="about-title" class="t-display-lg">The Person Behind the Code</h2>
          </div>
          <blockquote class="about-quote">
            <p class="t-headline-md">“${PROFILE.quote}”</p>
          </blockquote>
        </div>

        <div class="about-body">
          ${PROFILE.aboutParagraphs.map((p) => `<p class="t-body-lg text-muted">${p}</p>`).join("")}
          <div class="pillars-grid">
            <div>
              <p class="t-label-sm pillar-label">Approach</p>
              <p class="t-title-md">Curious &amp; Practical</p>
            </div>
            <div>
              <p class="t-label-sm pillar-label">Mindset</p>
              <p class="t-title-md">Continuously Learning</p>
            </div>
            <div>
              <p class="t-label-sm pillar-label">Focus</p>
              <p class="t-title-md">Useful Applications</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FEATURED PROJECTS -->
    <section class="section-block reveal-section" id="projects" aria-labelledby="projects-title">
      <div class="section-head-row">
        <div style="display:grid;gap:12px;">
          <span class="eyebrow">03 / Featured Projects</span>
          <h2 id="projects-title" class="t-display-lg">Things I've Been Building</h2>
        </div>
        <p class="t-body-md text-muted section-head-note">
          Academic coursework and ongoing personal builds documented honestly—showing only verified screens and technologies.
        </p>
      </div>

      <div class="projects-list">
        ${PROJECTS.map((project, idx) => renderProjectRow(project, idx)).join("")}
      </div>
    </section>

    <!-- 4. SKILLS & TECHNOLOGIES -->
    <section class="section-block reveal-section" id="skills" aria-labelledby="skills-title">
      <div class="split-5-7">
        <div style="display:grid;gap:14px;">
          <span class="eyebrow">04 / Skills &amp; Technologies</span>
          <h2 id="skills-title" class="t-display-lg">Tools I Work With</h2>
          <p class="t-body-md text-muted" style="max-width:24rem;">
            Grouped by discipline rather than arbitrary percentages—each tool reflects hands-on coursework or ongoing project practice.
          </p>
        </div>

        <div class="skills-table">
          ${SKILLS.map(
            (s) => `
            <div class="skill-row">
              <h3 class="t-title-md">${s.discipline}</h3>
              <p class="t-body-lg text-muted">${s.tools}</p>
            </div>`,
          ).join("")}
        </div>
      </div>
    </section>

    <!-- 5. EDUCATION & EXPERIENCE -->
    <section class="section-block reveal-section" id="journey" aria-labelledby="journey-title">
      <div class="split-5-7">
        <div style="display:grid;gap:14px;">
          <span class="eyebrow">05 / Education &amp; Experience</span>
          <h2 id="journey-title" class="t-display-lg">My Educational Journey</h2>
        </div>

        <ol class="timeline">
          ${EDUCATION_TIMELINE.map(
            (item) => `
            <li class="timeline-item ${item.current ? "is-current" : ""}">
              <span class="timeline-dot" aria-hidden="true"></span>
              <span class="t-label-sm" style="text-transform:uppercase;color:${item.current ? "var(--accent)" : "var(--on-surface-muted)"};">${item.period}</span>
              <h3 class="t-headline-md">${item.title}</h3>
              <p class="t-body-md text-muted">${item.detail}</p>
            </li>`,
          ).join("")}
        </ol>
      </div>
    </section>

    <!-- 6. CERTIFICATES & ACHIEVEMENTS -->
    <section class="section-block reveal-section" id="achievements" aria-labelledby="achievements-title">
      <div class="split-5-7">
        <div style="display:grid;gap:14px;">
          <span class="eyebrow">06 / Certificates &amp; Achievements</span>
          <h2 id="achievements-title" class="t-display-lg">Milestones Along the Way</h2>
          <p class="t-body-md text-muted" style="max-width:24rem;">
            Verified academic recognition and competency certification earned during my ICT track and technical training.
          </p>
        </div>

        <div class="cards-2col">
          ${ACHIEVEMENTS.map(
            (ach) => `
            <article class="editorial-card">
              <div class="editorial-card-head">
                <span class="t-label-sm" style="text-transform:uppercase;">${ach.kicker}</span>
                ${iconSvg(ach.icon, "ui-icon-lg")}
              </div>
              <h3 class="t-headline-md">${ach.title}</h3>
              <p class="t-body-md text-muted">${ach.description}</p>
            </article>`,
          ).join("")}
        </div>
      </div>
    </section>

    <!-- 7. LEARNING JOURNEY / PHILOSOPHY -->
    <section class="section-block reveal-section" id="philosophy" aria-labelledby="philosophy-title">
      <div style="display:grid;gap:12px;">
        <span class="eyebrow">07 / My Learning Journey</span>
        <h2 id="philosophy-title" class="t-display-lg">Still Learning. Still Growing.</h2>
      </div>

      <ol class="principles-list">
        ${PRINCIPLES.map(
          (p) => `
          <li class="principle-row">
            <span class="t-display-lg principle-num tabular-nums">${p.num}</span>
            <h3 class="t-headline-lg">${p.title}</h3>
            <p class="t-body-md text-muted">${p.description}</p>
          </li>`,
        ).join("")}
      </ol>
    </section>

    <!-- 8. RESUME -->
    <section class="section-block reveal-section" id="resume" aria-labelledby="resume-title">
      <div class="split-5-7">
        <div style="display:grid;gap:20px;">
          <span class="eyebrow">08 / Resume</span>
          <h2 id="resume-title" class="t-display-lg">My Professional Background</h2>
          <p class="t-body-md text-muted">
            A concise overview of my education, technical skills, academic projects, OJT experience, and NC II certification.
          </p>
          <div class="hero-actions" style="padding-top:0;">
            <a href="#/resume" class="btn btn-primary">
              <span class="t-label-lg">Open Document Viewer</span>
            </a>
            <a href="${PROFILE.resumePdf}" download class="btn btn-secondary">
              ${iconSvg("doc")}
              <span class="t-label-lg">Download PDF</span>
            </a>
          </div>
        </div>

        <div class="resume-sheet">
          <div class="resume-sheet-head">
            <div>
              <h3 class="t-headline-md">${PROFILE.name}</h3>
              <p class="t-label-sm" style="text-transform:uppercase;color:var(--accent);margin:4px 0 0;">IT Student · ${PROFILE.role}</p>
            </div>
            <span class="t-label-sm text-muted">Resume Preview</span>
          </div>

          <div class="resume-cols">
            <div style="display:grid;gap:6px;">
              <p class="t-label-sm text-muted" style="text-transform:uppercase;margin:0;">Education</p>
              <p class="t-title-md">${PROFILE.school}</p>
              <p class="t-body-md text-muted">${PROFILE.program}</p>
            </div>
            <div style="display:grid;gap:6px;">
              <p class="t-label-sm text-muted" style="text-transform:uppercase;margin:0;">Experience &amp; Certification</p>
              <p class="t-title-md">Padada LGU · Encoder (SHS OJT, 2023)</p>
              <p class="t-body-md text-muted">Computer Systems Servicing (CSS) NC II · With Honors (SHS)</p>
            </div>
          </div>

          <div class="resume-stack-block">
            <p class="t-label-sm text-muted" style="text-transform:uppercase;margin:0;">Technical Stack</p>
            <p class="t-body-md">HTML · CSS · JavaScript · React · PHP · Laravel · Java · MySQL · VS Code · MySQL Workbench · NetBeans</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. CONTACT -->
    <section class="section-block no-border reveal-section" id="contact" aria-labelledby="contact-title">
      <div class="contact-grid">
        <div class="contact-info-col">
          <div style="display:grid;gap:16px;">
            <span class="eyebrow">09 / Contact</span>
            <h2 id="contact-title" class="t-display-lg">Let's Build Something Together.</h2>
            <p class="t-body-lg text-muted">
              Open to internship opportunities, collaboration, and conversations about software development, coursework projects, or new ideas.
            </p>
          </div>

          <div class="contact-actions">
            <a href="mailto:${PROFILE.email}" class="btn btn-outline contact-email-btn" aria-label="Email Warren Yonting directly at ${PROFILE.email}">
              <span class="t-label-lg">Email Me Directly</span>
              ${iconSvg("mail")}
            </a>
            <p class="t-label-sm text-muted" style="margin:0;">${PROFILE.email}</p>

            <div class="contact-socials">
              <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" aria-label="GitHub profile (opens in a new tab)">
                <span class="t-label-lg">GitHub</span>
                ${iconSvg("arrowOut")}
              </a>
              <a href="${PROFILE.facebook}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" aria-label="Facebook profile (opens in a new tab)">
                <span class="t-label-lg">Facebook</span>
                ${iconSvg("arrowOut")}
              </a>
            </div>
          </div>
        </div>

        <div class="contact-form-card">
          <div style="display:grid;gap:6px;">
            <span class="eyebrow">Direct Message</span>
            <h3 class="t-headline-md">Send a Note</h3>
          </div>

          <form id="contact-form" class="contact-form" novalidate>
            <!-- Honeypot spam trap -->
            <input type="text" name="_gotcha" class="visually-hidden" tabindex="-1" autocomplete="off" aria-hidden="true" />

            <div class="form-row-2">
              <div class="form-field">
                <label class="form-label" for="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  class="form-input"
                  type="text"
                  name="name"
                  required
                  autocomplete="name"
                  placeholder="Your name"
                  aria-describedby="error-name"
                />
                <p id="error-name" class="field-error" hidden></p>
              </div>

              <div class="form-field">
                <label class="form-label" for="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  class="form-input"
                  type="email"
                  name="email"
                  required
                  autocomplete="email"
                  placeholder="you@example.com"
                  aria-describedby="error-email"
                />
                <p id="error-email" class="field-error" hidden></p>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="contact-subject">Subject</label>
              <input
                id="contact-subject"
                class="form-input"
                type="text"
                name="subject"
                required
                placeholder="Internship, collaboration, or project inquiry"
                aria-describedby="error-subject"
              />
              <p id="error-subject" class="field-error" hidden></p>
            </div>

            <div class="form-field">
              <label class="form-label" for="contact-message">Message</label>
              <textarea
                id="contact-message"
                class="form-textarea"
                name="message"
                rows="5"
                required
                placeholder="Write your message here..."
                aria-describedby="error-message"
              ></textarea>
              <p id="error-message" class="field-error" hidden></p>
            </div>

            <p id="contact-form-status" class="form-status" role="status" aria-live="polite" hidden></p>

            <div>
              <button id="contact-submit-btn" type="submit" class="btn btn-primary">
                <span class="t-label-lg">Send Message</span>
                ${iconSvg("mail")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function renderProjectCaseStudy(
  main: HTMLElement,
  projectId: string,
  returnToBookChapter: number | null,
): boolean {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  if (index === -1) return false;

  const project = PROJECTS[index]!;
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]!;
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length]!;

  const backHref = returnToBookChapter !== null ? "#/book" : "#projects";
  const backLabel = returnToBookChapter !== null ? "Return to Book Chapter" : "Back to Projects";

  main.innerHTML = `
    <div class="secondary-view view-enter">
      <div class="secondary-topbar">
        <a href="${backHref}" class="btn btn-outline btn-sm" ${returnToBookChapter !== null ? `data-return-book="${returnToBookChapter}"` : ""}>
          ${iconSvg("arrowBack", "ui-icon-sm")}
          <span>${backLabel}</span>
        </a>
        ${
          project.image
            ? `<button type="button" class="btn btn-outline btn-sm gallery-trigger" data-slide-id="${project.id}">
                ${iconSvg("fullscreen", "ui-icon-sm")}
                <span>Open Full-Screen Gallery</span>
              </button>`
            : ""
        }
      </div>

      <section class="case-hero">
        <div class="project-meta-row">
          <span class="eyebrow tabular-nums">PROJECT ${project.number} · CASE STUDY</span>
          <span class="status-badge">
            <span class="status-dot" aria-hidden="true"></span>
            <span class="t-label-sm">${project.status}</span>
          </span>
        </div>

        <div class="case-hero-grid">
          <div style="display:grid;gap:14px;">
            <h1 class="t-display-xl">${project.title}</h1>
            ${project.subtitle ? `<p class="t-headline-md">${project.subtitle}</p>` : ""}
            <p class="t-title-lg text-muted">${project.shortDesc}</p>
          </div>
          <div class="tag-row" style="justify-content:flex-start;">
            ${
              project.stack.length > 0
                ? project.stack.map((t) => `<span class="tech-tag">${t}</span>`).join("")
                : `<span class="tech-tag">Stack to be confirmed</span>`
            }
          </div>
        </div>
      </section>

      ${
        project.gallery?.length
          ? `
        <section class="case-gallery-section" aria-labelledby="case-gallery-title">
          <div class="case-gallery-heading">
            <span class="eyebrow">Interface References</span>
            <h2 id="case-gallery-title" class="t-headline-lg">Three Views of the Platform</h2>
          </div>
          <div class="case-gallery">
            ${project.gallery
              .map(
                (slide) => `
              <figure class="case-figure">
                <div class="case-figure-frame">
                  <img src="${slide.src}" alt="${slide.alt}" loading="lazy" decoding="async" />
                </div>
                <figcaption class="case-figure-caption">
                  <span class="t-body-md text-muted">${slide.caption}</span>
                </figcaption>
              </figure>`,
              )
              .join("")}
          </div>
        </section>`
          : project.image
          ? `
        <section style="padding:44px 0;border-bottom:1px solid var(--outline);">
          <figure class="case-figure">
            <div class="case-figure-frame">
              <img src="${project.image}" alt="${project.imageAlt ?? project.title}" decoding="async" />
            </div>
            <figcaption class="case-figure-caption">
              <span class="t-body-md text-muted">${project.imageCaption ?? ""}</span>
              <span class="t-label-sm text-muted">Verified Screenshot</span>
            </figcaption>
          </figure>
        </section>`
          : ""
      }

      <section class="case-details-grid">
        <div style="display:grid;gap:28px;">
          <div style="display:grid;gap:12px;">
            <span class="eyebrow">Project Overview</span>
            <h2 class="t-headline-lg">Purpose &amp; Context</h2>
            <p class="t-body-lg text-muted">${project.overview}</p>
          </div>

          <div class="resume-cols" style="padding-top:24px;border-top:1px solid var(--outline);">
            <div style="display:grid;gap:8px;">
              <h3 class="eyebrow">Problem Addressed</h3>
              <p class="t-body-md text-muted">${project.problem}</p>
            </div>
            <div style="display:grid;gap:8px;">
              <h3 class="eyebrow">Intended Users</h3>
              <p class="t-body-md text-muted">${project.intendedUsers}</p>
            </div>
          </div>
        </div>

        <div class="case-panel">
          <div style="display:grid;gap:8px;">
            <span class="eyebrow">Development Information</span>
            <h2 class="t-headline-md">Verified Scope &amp; Learning</h2>
          </div>

          <div style="display:grid;gap:10px;padding-top:18px;border-top:1px solid var(--outline);">
            <h3 class="t-title-md">Verified Features Shown</h3>
            <ul class="case-list">
              ${project.featuresShown.map((f) => `<li class="t-body-md">${f}</li>`).join("")}
            </ul>
          </div>

          ${
            project.objectives?.length
              ? `
          <div style="display:grid;gap:10px;padding-top:18px;border-top:1px solid var(--outline);">
            <h3 class="t-title-md">Project Objectives</h3>
            <ul class="case-list">
              ${project.objectives.map((objective) => `<li class="t-body-md">${objective}</li>`).join("")}
            </ul>
          </div>`
              : ""
          }

          ${
            project.learning.length
              ? `
          <div style="display:grid;gap:10px;padding-top:18px;border-top:1px solid var(--outline);">
            <h3 class="t-title-md">Challenges &amp; Learning Experience</h3>
            <ul class="case-list">
              ${project.learning.map((l) => `<li class="t-body-md">${l}</li>`).join("")}
            </ul>
          </div>`
              : ""
          }

          ${
            project.process?.length
              ? `
          <div style="display:grid;gap:10px;padding-top:18px;border-top:1px solid var(--outline);">
            <h3 class="t-title-md">Development Process &amp; Evidence</h3>
            <p class="t-body-md text-muted">This summary is based on the supplied brief and screenshots; it is not a verified account of the original implementation process.</p>
            <ol class="case-list">
              ${project.process.map((step) => `<li class="t-body-md">${step}</li>`).join("")}
            </ol>
          </div>`
              : ""
          }

          ${
            project.technologyNote
              ? `
          <div style="display:grid;gap:10px;padding-top:18px;border-top:1px solid var(--outline);">
            <h3 class="t-title-md">Technologies</h3>
            <p class="t-body-md text-muted">${project.technologyNote}</p>
          </div>`
              : ""
          }

          <div style="display:grid;gap:10px;padding-top:18px;border-top:1px solid var(--outline);">
            <h3 class="eyebrow">Project Links &amp; Notes</h3>
            <div class="unavailable-box">
              <span class="t-body-md text-muted">${project.unavailableNote ?? "Source repository not yet published."}</span>
              <span class="pill-tag">Verified Note</span>
            </div>
          </div>
        </div>
      </section>

      <nav class="case-pager" aria-label="Project navigation">
        <a href="#/projects/${prevProject.id}" class="case-pager-link">
          ${iconSvg("arrowBack")}
          <div>
            <span class="t-label-sm" style="text-transform:uppercase;">Previous Project</span>
            <strong>${prevProject.title}</strong>
          </div>
        </a>

        <a href="#/projects/${nextProject.id}" class="case-pager-link" style="text-align:right;">
          <div>
            <span class="t-label-sm" style="text-transform:uppercase;">Next Project</span>
            <strong>${nextProject.title}</strong>
          </div>
          ${iconSvg("arrowForward")}
        </a>
      </nav>
    </div>
  `;
  return true;
}

export function renderResumeView(main: HTMLElement): void {
  main.innerHTML = `
    <div class="resume-viewer-shell view-enter">
      <div class="secondary-topbar">
        <a href="#resume" class="btn btn-outline btn-sm">
          ${iconSvg("arrowBack", "ui-icon-sm")}
          <span>Back to Portfolio</span>
        </a>
        <div class="hero-actions" style="padding-top:0;">
          <button type="button" data-print-resume class="btn btn-primary btn-sm">
            ${iconSvg("print", "ui-icon-sm")}
            <span>Print / Save A4 PDF</span>
          </button>
          <a href="${PROFILE.resumePdf}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
            ${iconSvg("arrowOut", "ui-icon-sm")}
            <span>View PDF</span>
          </a>
          <a href="${PROFILE.resumePdf}" download class="btn btn-secondary btn-sm">
            ${iconSvg("doc", "ui-icon-sm")}
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      <article class="resume-a4-sheet" aria-label="Two-column A4 resume of Warren Yonting">
        <!-- LEFT SIDEBAR: DARK CHARCOAL -->
        <aside class="resume-sidebar">
          <div class="resume-sidebar-top">
            <figure class="resume-photo-wrap">
              <img src="${PROFILE.portrait}" alt="${PROFILE.portraitAlt}" decoding="async" />
            </figure>

            <!-- CONTACT -->
            <section class="resume-side-sec" aria-labelledby="res-contact">
              <div class="resume-side-head">
                <h2 id="res-contact">Contact</h2>
                <span class="resume-side-rule" aria-hidden="true"></span>
              </div>
              <ul class="resume-contact-list">
                <li>
                  ${iconSvg("phone")}
                  <a href="tel:${PROFILE.phone}">${PROFILE.phone}</a>
                </li>
                <li>
                  ${iconSvg("mail")}
                  <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>
                </li>
                <li>
                  ${iconSvg("code")}
                  <a href="${PROFILE.github}" target="_blank" rel="noopener noreferrer">warrenyonting24-svg</a>
                </li>
                <li>
                  ${iconSvg("user")}
                  <a href="${PROFILE.facebook}" target="_blank" rel="noopener noreferrer">Warren Yonting</a>
                </li>
              </ul>
            </section>

            <!-- TECHNICAL SKILLS -->
            <section class="resume-side-sec" aria-labelledby="res-skills">
              <div class="resume-side-head">
                <h2 id="res-skills">Technical Skills</h2>
                <span class="resume-side-rule" aria-hidden="true"></span>
              </div>
              <div class="resume-side-skills">
                <div>
                  <p class="skill-cat">Frontend</p>
                  <p class="skill-val">HTML, CSS, JavaScript, React</p>
                </div>
                <div>
                  <p class="skill-cat">Backend</p>
                  <p class="skill-val">PHP, Laravel</p>
                </div>
                <div>
                  <p class="skill-cat">Programming &amp; Database</p>
                  <p class="skill-val">Java, MySQL</p>
                </div>
                <div>
                  <p class="skill-cat">Development Tools</p>
                  <p class="skill-val">NetBeans</p>
                </div>
              </div>
            </section>

            <!-- LANGUAGES -->
            <section class="resume-side-sec" aria-labelledby="res-languages">
              <div class="resume-side-head">
                <h2 id="res-languages">Languages</h2>
                <span class="resume-side-rule" aria-hidden="true"></span>
              </div>
              <ul class="resume-lang-list">
                ${PROFILE.languages.map((lang) => `<li>${lang}</li>`).join("")}
              </ul>
            </section>

            <!-- CERTIFICATION -->
            <section class="resume-side-sec" aria-labelledby="res-cert">
              <div class="resume-side-head">
                <h2 id="res-cert">Certification</h2>
                <span class="resume-side-rule" aria-hidden="true"></span>
              </div>
              <div class="resume-cert-block">
                <p style="font-weight:600;color:#ffffff;">Computer Systems Servicing (CSS) NC II</p>
                <p class="resume-cert-note">TESDA National Certificate II</p>
              </div>
            </section>
          </div>

          <p class="resume-availability">Open to Internships</p>
        </aside>

        <!-- RIGHT CONTENT AREA: WHITE BACKGROUND -->
        <div class="resume-main">
          <header class="resume-main-header">
            <h1>WARREN YONTING</h1>
            <p>${PROFILE.role}</p>
          </header>

          <!-- PROFILE -->
          <section class="resume-main-sec" aria-labelledby="res-profile">
            <div class="resume-main-head">
              <h2 id="res-profile">Profile</h2>
              <span class="resume-main-rule" aria-hidden="true"></span>
            </div>
            <p class="resume-profile-copy">
              I am a third-year Bachelor of Science in Information Technology student at Davao del Sur State College with an interest in full-stack development and building practical software applications. I enjoy exploring new technologies, developing projects, and continuously improving my programming and problem-solving skills through hands-on experience.
            </p>
          </section>

          <!-- PROJECT EXPERIENCE -->
          <section class="resume-main-sec" aria-labelledby="res-projects">
            <div class="resume-main-head">
              <h2 id="res-projects">Project Experience</h2>
              <span class="resume-main-rule" aria-hidden="true"></span>
            </div>
            <div class="resume-projects-list">
              <article class="resume-proj-item">
                <div class="resume-proj-top">
                  <h3>Grandview Hotel &amp; Suites <span>— Hotel Management System</span></h3>
                  <span class="resume-proj-status">In Development</span>
                </div>
                <p class="resume-proj-tech">Technologies: Laravel, React, PHP, JavaScript, MySQL</p>
                <ul class="resume-bullets">
                  <li>A hotel management system project focused on developing hotel-related workflows and connecting the frontend interface with backend functionality.</li>
                </ul>
              </article>

              <article class="resume-proj-item">
                <div class="resume-proj-top">
                  <h3>StudyBuddy <span>— Student-Focused Platform</span></h3>
                  <span class="resume-proj-status">In Development</span>
                </div>
                <ul class="resume-bullets">
                  <li>A platform designed to support students through studying and social connection.</li>
                </ul>
              </article>

              <article class="resume-proj-item">
                <div class="resume-proj-top">
                  <h3>UPass <span>— Uniform Pass Automation System</span></h3>
                  <span class="resume-proj-status">Academic Project</span>
                </div>
                <p class="resume-proj-tech">Technologies: Java, NetBeans</p>
                <ul class="resume-bullets">
                  <li>A Java-based application developed to automate uniform pass generation and organize user records.</li>
                </ul>
              </article>

              <article class="resume-proj-item">
                <div class="resume-proj-top">
                  <h3>Store Management System</h3>
                  <span class="resume-proj-status">Academic Project</span>
                </div>
                <p class="resume-proj-tech">Technologies: Java, NetBeans</p>
                <ul class="resume-bullets">
                  <li>A desktop-based academic project developed in Java using NetBeans.</li>
                </ul>
              </article>
            </div>
          </section>

          <!-- EDUCATION -->
          <section class="resume-main-sec" aria-labelledby="res-edu">
            <div class="resume-main-head">
              <h2 id="res-edu">Education</h2>
              <span class="resume-main-rule" aria-hidden="true"></span>
            </div>
            <div class="resume-edu-list">
              <div>
                <p class="resume-item-title">Davao del Sur State College</p>
                <p class="resume-item-sub">Bachelor of Science in Information Technology – Third Year</p>
              </div>
              <div>
                <p class="resume-item-title">Sulop National Junior and Senior High School</p>
                <p class="resume-item-sub">ICT Strand</p>
              </div>
              <div>
                <p class="resume-item-title">Padada Central Elementary School</p>
              </div>
            </div>
          </section>

          <!-- EXPERIENCE -->
          <section class="resume-main-sec" aria-labelledby="res-exp">
            <div class="resume-main-head">
              <h2 id="res-exp">Experience</h2>
              <span class="resume-main-rule" aria-hidden="true"></span>
            </div>
            <div class="resume-edu-list">
              <div>
                <div class="resume-proj-top">
                  <p class="resume-item-title">Padada Local Government Unit (LGU)</p>
                  <span class="resume-proj-status">2023 (approx.)</span>
                </div>
                <p class="resume-item-sub">Encoder — On-the-Job Training (Senior High School)</p>
              </div>
            </div>
          </section>

          <!-- ACHIEVEMENTS -->
          <section class="resume-main-sec" aria-labelledby="res-ach">
            <div class="resume-main-head">
              <h2 id="res-ach">Achievements</h2>
              <span class="resume-main-rule" aria-hidden="true"></span>
            </div>
            <ul class="resume-bullets" style="font-size:13px;line-height:1.45;">
              <li>With Honors – Senior High School</li>
              <li>Computer Systems Servicing (CSS) NC II</li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  `;
}

export function renderNotFoundView(main: HTMLElement): void {
  main.innerHTML = `
    <div class="not-found-wrap view-enter">
      <section class="not-found-card" aria-labelledby="not-found-title">
        <span class="pill-tag">ERROR 404 · PAGE NOT FOUND</span>
        <h1 id="not-found-title" class="t-display-lg">Looks like this page hasn't been written yet.</h1>
        <p class="t-body-lg text-muted">
          The page or chapter you requested could not be found. It may have been moved, or the link may be incomplete.
        </p>
        <a href="#home" class="btn btn-primary">
          ${iconSvg("home")}
          <span class="t-label-lg">Return Home</span>
        </a>
      </section>
    </div>
  `;
}
