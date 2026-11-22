const portfolioData = {
  brand: {
    logo: "KK",
  },
  meta: {
    homeTitle: "Portfolio | Kalpesh Kumar",
    contactTitle: "Contact | Kalpesh Kumar",
  },
  hero: {
    intro: "Hello, I'm",
    name: "Kalpesh",
    description:
      "Frontend Developer specializing in React.js, React Native, and TypeScript, with production applications live on the Google Play Store.",
    primaryCta: {
      label: "View My Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "View Resume",
      href: "https://drive.google.com/file/d/1zCwKJk9-YgCgd-8LtFmBvpXl39HSaKfg/view?usp=sharing",
    },
  },
  about: {
    sectionLabel: "About Me",
    title: "Clean frontend interfaces with reliable product flows",
    paragraphs: [
      "I'm a Software Developer passionate about building modern, responsive, and user-friendly web and mobile applications.",
      "I work with React.js, React Native, JavaScript, and TypeScript to turn ideas into functional digital products. I enjoy developing intuitive interfaces, integrating REST APIs, solving real-world problems, and writing clean, maintainable code.",
      "With a background in Computer Science, I'm continuously expanding my expertise in full-stack development and AI integration. I believe in continuous learning, exploring new technologies, and building solutions that create meaningful impact.",
    ],
  },
  skills: {
    sectionLabel: "What I Know",
    title: "My Tech Stack",
    categories: [
      {
        title: "Languages",
        items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
      },
      {
        title: "Frameworks & Libraries",
        items: [
          "React.js",
          "React Native",
          "Context API",
          "Tailwind CSS",
          "Material UI",
          "Bootstrap",
          "Axios",
        ],
      },
      {
        title: "APIs & Backend",
        items: ["RESTful APIs", "Authentication", "RBAC", "CRUD Operations"],
      },
      {
        title: "Tools",
        items: ["Git", "GitHub", "Postman", "Figma", "WordPress"],
      },
    ],
  },
  projects: {
    sectionLabel: "What I've Built",
    title: "Featured Projects",
    items: [
      {
        title: "Secure Nest – Society Management",
        description:
          "Resident app and admin dashboard where society admins manage flats, residents, parking, vehicles, visitors, and staff.",
        highlights: [
          "Real-time visitor approval, staff entry/exit logs, SOS alerts, and society notices.",
        ],
        tags: ["React Native", "React.js", "TypeScript", "REST APIs"],
        liveUrl:
          "https://play.google.com/store/apps/details?id=com.securenestsn&hl=en_IN",
        githubUrl: "#",
        badge: "Play Store",
        icon: "shield",
      },
      {
        title: "Career Setu – Jobs & Hiring App",
        description:
          "Job portal connecting job seekers and employers across India.",
        highlights: [
          "Search filters (skills, location, qualification), profile & resume builder, application tracking.",
          "REST APIs for listings, login/sign-up, applications, and real-time job alerts.",
        ],
        tags: ["React.js", "React Native", "TypeScript", "REST APIs"],
        liveUrl:
          "https://play.google.com/store/apps/details?id=com.careersetu&hl=en_IN",
        githubUrl: "#",
        badge: "Play Store",
        icon: "grid",
      },
      {
        title: "Team Vault – Gallery Sync",
        description:
          "Web portal and mobile app where admins create folders, upload files, add users, and assign view-only or edit permissions.",
        highlights: [
          "Online/offline sync with in-app file preview; files shareable via email and WhatsApp.",
        ],
        tags: ["React.js", "React Native", "TypeScript", "Offline Sync"],
        liveUrl:
          "https://play.google.com/store/apps/details?id=com.sales_manager&hl=en_IN",
        githubUrl: "#",
        badge: "Play Store",
        icon: "cloud",
      },
    ],
  },
  experience: {
    sectionLabel: "Resume",
    title: "Experience & Education",
    items: [
      {
        date: "Jun 2025 - Present",
        title: "Jr. Software Developer",
        company: "Itech Solutions Pvt Ltd",
        meta: "Full-time",
        description:
          "Develop and maintain 3 production apps live on Google Play Store (Secure Nest, Career Setu, Team Vault), owning both the React Native mobile apps and their React.js + TypeScript admin dashboards end to end.",
        bullets: [
          "Convert Figma designs into pixel-accurate, responsive UI using reusable, maintainable components.",
          "Integrate RESTful APIs with Axios for login/sign-up, listings, file uploads, and real-time alerts.",
          "Build role-based access control (RBAC) so admins, residents, guards, and team members see only what they're permitted to.",
          "Work with designers, backend developers, and QA to scope features, fix user-reported issues, and ship regular releases.",
        ],
        tags: ["React Native", "React.js", "TypeScript", "REST APIs"],
      },
      {
        date: "Mar 2025 - May 2025",
        title: "Front-end Developer",
        company: "Marwad Tech Pvt Ltd",
        meta: "Professional Experience",
        description:
          "Developed responsive web applications in React, integrated RESTful APIs, and worked on authentication, CRUD features, debugging, and data visualization interfaces.",
        bullets: [
          "Built real-time data interactions through RESTful API integration.",
          "Worked with backend teams on API design and frontend feature implementation.",
          "Fixed UI bugs, broken layouts, and errors while improving team communication.",
        ],
        tags: ["React", "REST APIs", "Git", "Debugging"],
      },
      {
        date: "Jan 2024 - Jun 2024",
        title: "Front-end Developer",
        company: "Poodles Petcare Pvt Ltd",
        meta: "Professional Experience",
        description:
          "Built clean, responsive layouts and reusable UI components, adding interactivity on top of static designs.",
        bullets: [
          "Connected front end to back end using Axios and REST APIs to fetch and display dynamic data.",
          "Prototyped layouts with mock data before API integration.",
        ],
        tags: ["React", "Axios", "REST APIs"],
      },
    ],
  },
  // Used by contact.html (contact page is currently not linked from the site)
  contact: {
    sectionLabel: "Get In Touch",
    title: "Let's Connect",
    subtitle:
      "Whether it's a job opportunity, freelance work, or a product idea, I'd be happy to hear what you're building.",
    infoTitle: "Let's build something together",
    infoSubtitle:
      "I'm open to frontend roles, collaborations, and project conversations. You can reach me through any of the channels below.",
    methods: [
      {
        type: "email",
        label: "Email",
        value: "sutharkalpesh101@gmail.com",
        href: "mailto:sutharkalpesh101@gmail.com",
      },
      {
        type: "phone",
        label: "Phone",
        value: "+91-8239269179",
        href: "tel:+918239269179",
      },
      {
        type: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/Kalpesh-Kumar",
        href: "https://linkedin.com/in/Kalpesh-Kumar",
      },
      {
        type: "github",
        label: "GitHub",
        value: "github.com/KalpeshKumar-09",
        href: "https://github.com/KalpeshKumar-09",
      },
      {
        type: "location",
        label: "Based in",
        value: "Rajasthan, India (Open to Remote)",
      },
    ],
    inquiryOptions: [
      { value: "", label: "Select an option" },
      { value: "job", label: "Job Opportunity" },
      { value: "freelance", label: "Freelance Project" },
      { value: "collab", label: "Collaboration" },
      { value: "other", label: "General Inquiry" },
    ],
    successTitle: "Message Sent!",
    successMessage:
      "Thanks for reaching out. I'll get back to you within 24-48 hours.",
  },
  footer: {
    kicker: "Open to frontend roles",
    headline: "Let's work together.",
    links: [
      { label: "Home", href: "index.html#home" },
      { label: "About", href: "index.html#about" },
      { label: "Projects", href: "index.html#projects" },
    ],
    socials: [
      {
        type: "github",
        label: "GitHub",
        href: "https://github.com/KalpeshKumar-09",
      },
      {
        type: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com/in/Kalpesh-Kumar",
      },
      {
        type: "email",
        label: "Email",
        href: "mailto:sutharkalpesh101@gmail.com",
      },
    ],
    copyright: "© 2026 Kalpesh Kumar. Built with HTML, CSS & JavaScript.",
  },
};
