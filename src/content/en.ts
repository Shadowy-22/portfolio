import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Juan Bautista Aguilar, backend and full stack developer",
    description:
      "I build web applications end to end with Java, Spring Boot and React. Take a look at my projects and background.",
  },
  nav: { projects: "Projects", path: "Background", tech: "Technologies", about: "About me", contact: "Contact" },
  ui: {
    skip: "Skip to content",
    home: "Juan Bautista Aguilar, home",
    menu: "Menu",
    language: "Language",
    all: "All",
    fullstack: "Full stack",
    frontend: "Frontend",
    withDemo: "With demo",
    filterProjects: "Filter projects",
    featured: "Featured",
    position: "{n} of {total}",
    more: "See more",
    code: "Code",
    viewCode: "View code",
    prevShot: "Previous screenshot",
    nextShot: "Next screenshot",
    play: "Play the carousel",
    pause: "Pause the carousel",
    close: "Close",
    backHome: "Back to home",
    technologies: "Technologies",
  },
  hero: {
    role: "Backend and full stack developer",
    text: "I build web applications end to end, from a secure API in Java and Spring Boot to a clear interface in React. Over 3 years developing software.",
    cta: "View projects",
  },
  shots: {
    panel: "Dashboard",
    garita: "Gatehouse",
    historial: "History",
    usuarios: "Login",
    devwebcamp: "Home",
    "devwebcamp-pase": "Pass",
  },
  projects: {
    "control-de-accesos": {
      name: "Control de Accesos",
      summary:
        "A platform that decides who can enter a gated community, and why. I was the technical lead of a team of five and took charge of security.",
      intro:
        "A gated community needs to know who comes in, whether their paperwork is up to date and who authorized them. This system handles it end to end.",
      demoLabel: "Try the demo",
      blocks: [
        {
          title: "How it works",
          paragraphs: [
            "Companies register their workers along with their documents, and each community's operator decides who gets access.",
            "At the gate, the guard searches by ID number and instantly sees whether the person can go in. If they can't, the guard sees why.",
          ],
        },
        { image: "garita", caption: "The guard's screen, designed to be used on a phone." },
        {
          title: "My role in the team",
          items: [
            "I proposed working with one branch per user story and Pull Requests reviewed by the team.",
            "I assigned tasks and reviewed code throughout the twelve weeks.",
            "I built the project's shared foundation so everyone could work in parallel.",
            "I handled security, installation and much of the documentation.",
          ],
        },
        {
          title: "A problem I solved",
          paragraphs: [
            "With JWT, a session stays valid until it expires, even if you suspend the person. In a system that controls access, that couldn't happen.",
            "I added a version number to the token and check it on every request. If someone is suspended or changes their password, the open session ends instantly.",
          ],
        },
        {
          title: "How it's built",
          items: [
            "The backend is a Java API with Spring Boot and Spring Security, using PostgreSQL as its database.",
            "The frontend uses React and TypeScript, with types generated from the API documentation.",
            "Everything installs with a single command, thanks to Docker Compose and nginx.",
            "We tested it with over 400 automated tests and nearly 500 manual test cases.",
          ],
        },
        { image: "historial", caption: "The entry and exit history, with filters." },
        {
          title: "After delivery",
          paragraphs: [
            "I kept improving it on my own: I published a demo and tested it outside the team. Watching a real user go through it showed which parts weren't clear at first glance.",
            "Based on that, I added a walkthrough guide, search and sorting in the tables and clearer messages, and fixed a calendar that opened cut off.",
          ],
        },
        {
          title: "The result",
          paragraphs: [
            "We delivered version 1.0 two days ahead of schedule, with an installation manual and technical documentation. The system is now live and still being improved.",
          ],
        },
      ],
    },
    "gestor-de-usuarios": {
      name: "User Manager",
      summary:
        "Login and permissions connecting the systems of three university teams. I developed the entire frontend.",
      intro:
        "Three university teams each built their own system and connected them through APIs. Ours handled who can get in and what they can do.",
      demoLabel: "Visit the site",
      blocks: [
        {
          title: "What I did",
          items: [
            "I developed the entire frontend with React, TypeScript and Material UI.",
            "I contributed to the backend, with Spring Boot and Spring Security.",
          ],
        },
        {
          title: "The result",
          paragraphs: [
            "All three systems were integrated and deployed on an AWS Linux server. We coordinated every change across teams, because touching one API affected the others.",
          ],
        },
      ],
    },
    devwebcamp: {
      name: "DevWebCamp",
      summary:
        "A website for a tech event, with talks, registration and payments. I built it in PHP, from the database to the screen.",
      intro: "A website for running a tech event: it publishes the talks, registers attendees and gives them their pass.",
      blocks: [
        {
          title: "How it works",
          items: [
            "Attendees create an account, confirm it by email and choose a free, virtual or in-person pass.",
            "Paid passes are charged through PayPal, and each registration generates a pass with its own code.",
            "In-person attendees book their talks based on available seats.",
            "Administrators manage events and speakers, and see revenue, registrations and seats on a dashboard.",
          ],
        },
        { image: "devwebcamp-pase", caption: "The virtual pass each attendee receives." },
        {
          title: "How it's built",
          paragraphs: [
            "It's written in PHP with an MVC architecture and no framework: the router and the Active Record data layer are part of the project. The database is MySQL, and the screens use SASS and JavaScript.",
          ],
        },
      ],
    },
  },
  path: {
    strengthLabel: "What I bring:",
    items: [
      {
        when: "2023 – 2026",
        title: "Analista en Informática",
        note: "3-year degree in Information Technology at UNSAdA, Argentina",
        text: "A solid technical foundation in programming, data structures, databases and networking, and also in what surrounds the code: requirements, software design and project management. I completed all 23 courses with a 9/10 average.",
        strength: "I analyze the problem, define the requirements and plan before coding, to build what is really needed.",
      },
      {
        when: "Dec 2023 – Sep 2024",
        title: "Front end developer at Servi",
        text: "Servi is a platform that connects professionals with clients. I developed responsive interfaces and reusable components with React, Next.js and TypeScript.",
        strength:
          "an organized way of working, with Scrum, branches and code reviews, and good communication with design and business. I later brought it to my next teams.",
      },
      {
        when: "Mar 2024 – Aug 2024",
        title: "Monitoring center operator",
        text: "I monitored alarms and cameras in real time and responded to emergencies following protocol. I also detected faults, proposed improvements and solved issues before the technical team had to step in.",
        strength:
          "good judgment to prioritize under pressure and communicate an incident clearly, just what you need when a production system fails.",
      },
      {
        when: "2026",
        title: "Control de Accesos, final project",
        text: "I was the technical lead of a team of five for 12 weeks. I proposed the workflow, divided the tasks and reviewed the code all the way to version 1.0.",
        strength:
          "technical leadership and a full view of the product, from requirements to a live version I keep improving.",
      },
    ],
  },
  tech: {
    groups: {
      backend: { title: "Backend", text: "What I enjoy most: REST APIs, business rules, security and data." },
      frontend: { title: "Frontend", text: "Clear, responsive interfaces that connect to an API and are easy to maintain." },
      infrastructure: { title: "Infrastructure", text: "So that what I build can be installed, deployed and maintained." },
    },
    note: "For testing I use JUnit and Postman. For teamwork, Scrum, GitFlow, Trello and Figma.",
  },
  about: {
    paragraphs: [
      "Before computing, I studied Psychology. I changed careers, but I kept the habit of asking why: I like to understand a problem in depth before calling it solved.",
      "In teams I usually end up organizing the workflow and the architecture, and helping whoever is learning. I try to carry what I learn in one place over to the next.",
      "Now I want to bring all of that to a team, keep growing in backend and gain experience with the cloud.",
    ],
    location: ["Location", "Buenos Aires, Argentina"],
    languagesLabel: "Languages",
    languages: ["Native Spanish, ", "English C2", " and Portuguese B2"],
  },
  contact: {
    title: "Let's talk",
    text: "Do you have an idea, a project underway or a team I could join? Tell me about it and let's see what we can create together.",
    email: "Email",
  },
  notFound: { title: "This page doesn't exist", text: "The link may have changed." },
};
