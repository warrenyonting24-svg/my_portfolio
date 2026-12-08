import { projects, type ProjectDetail } from "./projects-data";

function section(heading: string, items: string[]): DocumentFragment {
  const fragment = document.createDocumentFragment();
  const h = document.createElement("h3");
  h.textContent = heading;
  const ul = document.createElement("ul");
  for (const text of items) {
    const li = document.createElement("li");
    li.textContent = text;
    ul.append(li);
  }
  fragment.append(h, ul);
  return fragment;
}

function render(project: ProjectDetail, body: HTMLElement): void {
  body.replaceChildren();

  const summary = document.createElement("p");
  summary.textContent = project.summary;
  body.append(summary);

  if (project.stack.length > 0) {
    const h = document.createElement("h3");
    h.textContent = "Technologies";
    const tags = document.createElement("ul");
    tags.className = "tags";
    for (const tech of project.stack) {
      const li = document.createElement("li");
      li.textContent = tech;
      tags.append(li);
    }
    body.append(h, tags);
  }

  body.append(section("What you can see here", project.showing));
  body.append(section("What I'm learning from it", project.learning));

  if (project.notYet) {
    const h = document.createElement("h3");
    h.textContent = "Worth knowing";
    const p = document.createElement("p");
    p.textContent = project.notYet;
    body.append(h, p);
  }
}

export function initProjectDialog(): void {
  const dialog = document.querySelector<HTMLDialogElement>("#project-dialog");
  const title = document.querySelector<HTMLElement>("#dialog-title");
  const status = document.querySelector<HTMLElement>("#dialog-status");
  const body = document.querySelector<HTMLElement>("#dialog-body");
  const close = document.querySelector<HTMLButtonElement>("#dialog-close");
  if (!dialog || !title || !status || !body || !close) return;

  let opener: HTMLElement | null = null;

  document.querySelectorAll<HTMLButtonElement>("button[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = projects[button.dataset.project ?? ""];
      if (!project) return;
      opener = button;
      title.textContent = project.title;
      status.textContent = project.status;
      render(project, body);
      body.scrollTop = 0;
      document.documentElement.classList.add("dialog-open");
      dialog.showModal();
    });
  });

  close.addEventListener("click", () => dialog.close());

  // Clicking the dimmed backdrop (outside the panel) closes the dialog.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("dialog-open");
    opener?.focus();
  });
}
