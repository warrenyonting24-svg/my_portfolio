import grandviewImg from "../assets/images/grandview.webp";
import studybuddyImg from "../assets/images/studybuddy.webp";
import storeImg from "../assets/images/store-management.webp";
import trabaholinkHomepageImg from "../assets/images/trabaholink-homepage.png";
import trabaholinkAdminImg from "../assets/images/trabaholink-admin-dashboard.png";
import trabaholinkLoginImg from "../assets/images/trabaholink-login.png";
import warrenImg from "../assets/images/warren.webp";

export interface ProjectItem {
  id: "grandview" | "studybuddy" | "upass" | "store" | "trabaholink";
  number: string;
  title: string;
  subtitle?: string;
  status: string;
  shortDesc: string;
  overview: string;
  problem: string;
  intendedUsers: string;
  stack: string[];
  stackNote?: string;
  technologyNote?: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  gallery?: GallerySlide[];
  featuresShown: string[];
  learning: string[];
  objectives?: string[];
  process?: string[];
  unavailableNote?: string;
}

export interface GallerySlide {
  id: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
}

export const PROFILE = {
  name: "Warren Yonting",
  role: "Aspiring Full-Stack Developer",
  status: "Open to internships and collaboration",
  school: "Davao del Sur State College",
  program: "BS Information Technology · 3rd Year",
  phone: "09272406962",
  email: "warrenyonting24@gmail.com",
  github: "https://github.com/warrenyonting24-svg",
  facebook: "https://web.facebook.com/warren.yonting.1",
  languages: ["English", "Filipino", "Bisaya"],
  resumePdf: "Warren-Yonting-Resume.pdf",
  portrait: warrenImg,
  portraitAlt: "Portrait of Warren Yonting",
  quote:
    "I'm still learning, still exploring, and still building. Every project brings me one step closer to becoming the developer I aspire to be.",
  introShort:
    "An aspiring full-stack developer exploring technology and building practical digital experiences.",
  introBio:
    "I'm Warren Yonting, a third-year BS Information Technology student at Davao del Sur State College. I enjoy exploring technology, developing practical applications, and continuously improving my skills through real projects.",
  aboutParagraphs: [
    "I am currently a third-year Bachelor of Science in Information Technology (BSIT) student at Davao del Sur State College. My interest in software development grew from a simple curiosity about how everyday digital tools work—and how thoughtful code can turn a complex problem into something clear and useful.",
    "Along my learning journey, I have explored different technologies across web and desktop development—from building Java applications in NetBeans during coursework to experimenting with Laravel, React, PHP, and MySQL on full-stack projects. Each project teaches me something new about structure, data flow, and designing interfaces people can actually use.",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "grandview",
    number: "01",
    title: "Grandview Hotel & Suites",
    status: "In Development",
    shortDesc:
      "A Hotel Management System developed using Laravel, React, PHP, JavaScript, and MySQL. Built step by step to connect a guest-facing interface with backend workflows.",
    overview:
      "Grandview Hotel & Suites is an ongoing full-stack web application built to practice how a guest-facing hospitality website integrates with structured backend booking and room management workflows.",
    problem:
      "Organizing room availability queries, check-in/check-out date selection, and guest booking entry points in one clear interface.",
    intendedUsers: "Hotel guests browsing available rooms and hotel staff managing operational workflows.",
    stack: ["Laravel", "React", "PHP", "JavaScript", "MySQL"],
    image: grandviewImg,
    imageAlt: "Grandview Hotel & Suites public homepage interface",
    imageCaption:
      "Figure 01 — Public homepage with navigation, log in, booking entry points, and room availability search (check-in, check-out, guests).",
    featuresShown: [
      "Public homepage with primary navigation, log in, and booking entry points",
      "Room search bar for check-in date, check-out date, and guest count",
    ],
    learning: [
      "Connecting a React frontend interface to a Laravel and PHP backend",
      "Structuring MySQL tables around hotel room and reservation workflows",
    ],
    unavailableNote:
      "Public repository & live deployment not yet published (In Development). Internal management modules are still being built.",
  },
  {
    id: "studybuddy",
    number: "02",
    title: "StudyBuddy",
    status: "In Development",
    shortDesc:
      "A student-focused platform designed to support studying and social connection. Currently documenting the sign-in and account creation interface while planning core modules.",
    overview:
      "A student-focused platform designed to support studying and social connection. I'm using it to practice planning, interface design, and turning an idea into a working system.",
    problem:
      "Students often need a focused space where study collaboration and peer connection are organized cleanly.",
    intendedUsers: "Students looking to study, connect, and collaborate with peers.",
    stack: [],
    stackNote: "Technology stack: To be confirmed as development progresses",
    image: studybuddyImg,
    imageAlt: "StudyBuddy sign-in and account creation screen",
    imageCaption: "Figure 02 — Sign-in and account creation screen for the student-focused platform.",
    featuresShown: ["The sign-in and create-account screen design"],
    learning: [
      "Planning a product around how students study together",
      "Interface and user experience design",
    ],
    unavailableNote:
      "I haven't listed a technology stack here because I haven't confirmed one for this project, and the project is still in progress.",
  },
  {
    id: "upass",
    number: "03",
    title: "UPass",
    status: "Academic Project",
    shortDesc:
      "A Java-based uniform pass automation system developed using NetBeans to automate pass generation and keep user records organized.",
    overview:
      "A Uniform Pass Automation System built in Java with NetBeans. It automates the generation of uniform passes and keeps user records organized.",
    problem:
      "Manual handling and tracking of uniform passes and student records can be repetitive and difficult to keep organized.",
    intendedUsers: "Students and campus staff issuing or tracking uniform passes.",
    stack: ["Java", "NetBeans"],
    featuresShown: ["Pass generation and user record keeping, as documented in coursework"],
    learning: [
      "Building a desktop application in Java",
      "Organizing and maintaining records in an application",
    ],
    unavailableNote: "No screenshot attached in the supplied archive — documented strictly from verified project records.",
  },
  {
    id: "store",
    number: "04",
    title: "Store Management System",
    status: "Academic Project",
    shortDesc:
      "A Java-based store management academic project developed using NetBeans, featuring a desktop login flow with email, password, sign-up, and recovery options.",
    overview:
      "A store management application built in Java with NetBeans as part of my coursework.",
    problem:
      "Structuring a desktop store management application around a clear authentication and login workflow.",
    intendedUsers: "Store operators and staff accessing the management system.",
    stack: ["Java", "NetBeans"],
    image: storeImg,
    imageAlt: "Store Management System desktop login screen",
    imageCaption:
      "Figure 03 — Desktop login screen with email, password, sign-up, and forgot password options.",
    featuresShown: ["The login page, with email and password fields, sign up, and forgot password options"],
    learning: [
      "Building a desktop interface in Java",
      "Structuring an application around a login flow",
    ],
    unavailableNote: "I'm only describing the screen I can show. I haven't listed other unverified features here.",
  },
  {
    id: "trabaholink",
    number: "05",
    title: "TrabahoLink",
    subtitle: "Public Employment Service Portal",
    status: "Interface Showcase",
    shortDesc:
      "A web-based public employment and recruitment platform described for connecting local jobseekers, employers, and PESO Padada administrators.",
    overview:
      "The supplied project brief describes TrabahoLink as a centralized local recruitment platform for PESO Padada, Davao del Sur. Its stated aim is to make local opportunities more accessible and support PESO administrators in coordinating recruitment activity.",
    problem:
      "Local jobseekers, employers, and PESO staff need a clearer shared path for finding opportunities and coordinating recruitment information.",
    intendedUsers: "Local jobseekers, employers, and PESO Padada administrators.",
    stack: [],
    stackNote:
      "Not confirmed: TrabahoLink source files were not included with the supplied screenshots, so no framework, language, database, or integration is claimed.",
    technologyNote:
      "Not confirmed. The supplied brief and screenshots do not identify a framework, language, database, or integration.",
    image: trabaholinkHomepageImg,
    imageAlt: "TrabahoLink public homepage screenshot with local job search",
    imageCaption:
      "Figure 05.1 — Public-facing homepage reference for PESO Padada, with keyword and municipality search controls.",
    gallery: [
      {
        id: "trabaholink",
        title: "TrabahoLink — Public Homepage",
        src: trabaholinkHomepageImg,
        alt: "Public TrabahoLink homepage with job search, municipality selection, and registration actions",
        caption:
          "Public-facing interface reference — local job search by position or keyword, municipality selection, and registration entry points.",
      },
      {
        id: "trabaholink-admin-dashboard",
        title: "TrabahoLink — Super Admin Dashboard",
        src: trabaholinkAdminImg,
        alt: "TrabahoLink super admin dashboard screenshot with overview cards, role distribution, recruitment chart, and navigation",
        caption:
          "Administrative interface reference — overview, role distribution, recruitment activity, registered users, and management navigation. The displayed dashboard figures are sample screenshot values, not verified employment statistics.",
      },
      {
        id: "trabaholink-login",
        title: "TrabahoLink — Login Interface",
        src: trabaholinkLoginImg,
        alt: "TrabahoLink login screen with email and password fields, remember me, password recovery, and sign-up links",
        caption:
          "Authentication interface reference — email and password fields, remember-me option, password recovery, and sign-up link.",
      },
    ],
    featuresShown: [
      "Public homepage reference with job keyword search, municipality selection, and job-search and registration actions.",
      "Authentication reference with email and password fields, remember me, forgot password, and registration links.",
      "Super admin dashboard reference showing user and role information, recruitment activity, and navigation for PESO branches and platform management.",
      "Dashboard metrics are values visible in the supplied screenshot only; they are not presented as verified real-world statistics. Screenshot content does not establish that each displayed module is implemented or functional.",
    ],
    learning: [],
    objectives: [
      "Make local employment opportunities easier to discover.",
      "Bring jobseekers, employers, and PESO administrators into one recruitment workflow.",
      "Support PESO oversight of job postings, employer accounts, applications, and recruitment activity, as described in the project brief.",
    ],
    process: [
      "Start from the supplied local-employment goal and document its intended users and context.",
      "Separate the supplied interface references into public discovery, account authentication, and administrative oversight.",
      "Keep implementation claims limited to visible evidence until the TrabahoLink source code and behavior can be reviewed.",
    ],
    unavailableNote:
      "Only the project description and three interface screenshots were supplied for this portfolio update. Source code, live deployment, project dates, and individual responsibilities were not available to verify.",
  },
];

export const SKILLS = [
  { discipline: "Frontend Development", tools: "HTML, CSS, JavaScript, React" },
  { discipline: "Backend Development", tools: "PHP, Laravel" },
  { discipline: "Programming", tools: "Java" },
  { discipline: "Database", tools: "MySQL" },
  { discipline: "Development Tools", tools: "VS Code, MySQL Workbench, NetBeans" },
];

export const EDUCATION_TIMELINE = [
  {
    period: "Current · College",
    title: "Davao del Sur State College",
    detail:
      "Current third-year Bachelor of Science in Information Technology (BSIT) student, strengthening full-stack web and software development skills through coursework and personal projects.",
    current: true,
  },
  {
    period: "Senior High School Experience",
    title: "OJT at Padada LGU",
    detail: "Completed On-the-Job Training at the Padada Local Government Unit during Senior High School.",
    current: false,
  },
  {
    period: "Junior & Senior High School",
    title: "Sulop National Junior and Senior High School",
    detail:
      "Completed Junior High School and Senior High School under the Information and Communications Technology (ICT) Strand.",
    current: false,
  },
  {
    period: "Elementary Education",
    title: "Padada Central Elementary School",
    detail: "Completed foundational elementary education.",
    current: false,
  },
];

export const ACHIEVEMENTS = [
  {
    kicker: "Senior High School",
    title: "Academic Awards",
    description:
      "Received academic awards during Senior High School under the ICT Strand at Sulop National Junior and Senior High School.",
    icon: "award" as const,
  },
  {
    kicker: "Competency Certification",
    title: "NC II Certification",
    description:
      "Earned National Certificate II (NC II) competency certification demonstrating practical technical readiness.",
    icon: "verified" as const,
  },
];

export const PRINCIPLES = [
  {
    num: "01",
    title: "Learn by Doing",
    description:
      "Tutorials introduce concepts, but real understanding comes from writing code, breaking things, debugging, and shipping working applications.",
  },
  {
    num: "02",
    title: "Solve Practical Problems",
    description:
      "I focus on building straightforward, useful tools—whether automating uniform passes or organizing room availability—that serve real people cleanly.",
  },
  {
    num: "03",
    title: "Keep Improving",
    description:
      "Every project is an iteration. I stay curious, welcome feedback, and refine both my technical foundations and visual craft with each build.",
  },
];

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: "grandview",
    title: "Grandview Hotel & Suites",
    src: grandviewImg,
    alt: "Grandview Hotel & Suites public homepage interface",
    caption:
      "Grandview Hotel & Suites — Public homepage with navigation, log in, booking entry points, and room search.",
  },
  {
    id: "studybuddy",
    title: "StudyBuddy",
    src: studybuddyImg,
    alt: "StudyBuddy sign-in interface",
    caption: "StudyBuddy — Sign-in and account creation screen for the student-focused platform.",
  },
  {
    id: "store",
    title: "Store Management System",
    src: storeImg,
    alt: "Store Management System login screen",
    caption:
      "Store Management System — Desktop login screen with email, password, sign-up, and recovery options.",
  },
  {
    id: "trabaholink",
    title: "TrabahoLink — Public Homepage",
    src: trabaholinkHomepageImg,
    alt: "TrabahoLink public homepage with job search and municipality selection",
    caption: "Public-facing job discovery interface reference for PESO Padada.",
  },
  {
    id: "trabaholink-admin-dashboard",
    title: "TrabahoLink — Super Admin Dashboard",
    src: trabaholinkAdminImg,
    alt: "TrabahoLink super admin dashboard overview",
    caption: "Administrative dashboard reference; displayed figures are sample screenshot values.",
  },
  {
    id: "trabaholink-login",
    title: "TrabahoLink — Login Interface",
    src: trabaholinkLoginImg,
    alt: "TrabahoLink login interface with account sign-in fields",
    caption: "Authentication interface reference with account recovery and registration links.",
  },
];
