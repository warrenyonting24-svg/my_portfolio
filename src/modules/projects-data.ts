/** Project details shown in the dialog. Only facts I can verify are included. */
export interface ProjectDetail {
  title: string;
  status: string;
  summary: string;
  stack: string[];
  showing: string[];
  learning: string[];
  notYet?: string;
}

export const projects: Record<string, ProjectDetail> = {
  grandview: {
    title: "Grandview Hotel & Suites",
    status: "In development",
    summary:
      "A hotel management system built with Laravel and React, using MySQL as the database. I'm building it step by step to understand how a public guest-facing site connects to backend workflows and structured data.",
    stack: ["Laravel", "React", "PHP", "JavaScript", "MySQL"],
    showing: [
      "The public homepage with navigation, log in and book entry points",
      "A room search for check-in, check-out and number of guests",
    ],
    learning: [
      "Connecting a React interface to a Laravel backend",
      "Designing a MySQL database around hotel workflows",
    ],
    notYet:
      "The hotel management modules are still being built, so I'm not presenting them as finished.",
  },
  studybuddy: {
    title: "StudyBuddy",
    status: "In development",
    summary:
      "A student-focused platform designed to support studying and social connection. I'm using it to practice planning, interface design and turning an idea into a working system.",
    stack: [],
    showing: ["The sign-in and create-account screen design"],
    learning: [
      "Planning a product around how students study together",
      "Interface and user experience design",
    ],
    notYet:
      "I haven't listed a technology stack here because I haven't confirmed one for this project, and the project is still in progress.",
  },
  upass: {
    title: "UPass",
    status: "Academic project",
    summary:
      "A Uniform Pass Automation System built in Java with NetBeans. It automates the generation of uniform passes and keeps user records organized.",
    stack: ["Java", "NetBeans"],
    showing: ["Pass generation and user record keeping, as described above"],
    learning: [
      "Building a desktop application in Java",
      "Organizing and maintaining records in an application",
    ],
  },
  store: {
    title: "Store Management System",
    status: "Academic project",
    summary:
      "A store management application built in Java with NetBeans, as part of my coursework.",
    stack: ["Java", "NetBeans"],
    showing: ["The login page, with email and password fields, sign up and forgot password options"],
    learning: [
      "Building a desktop interface in Java",
      "Structuring an application around a login flow",
    ],
    notYet:
      "I'm only describing the screen I can show. I haven't listed other features here.",
  },
};
