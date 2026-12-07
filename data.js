/**
 * PORTFOLIO DATA CONFIGURATION
 * ----------------------------
 * Edit this file to customize your name, headlines, stories, experience,
 * skills, projects, testimonials, contact links, and image paths.
 * See README.md for a step-by-step tutorial on adding your own images.
 */
const PLACEHOLDER_TEXT = "The fox and the sheep jump over the wall.";

window.PORTFOLIO_DATA = {
  profile: {
    fullName: PLACEHOLDER_TEXT,
    handle: PLACEHOLDER_TEXT,
    location: PLACEHOLDER_TEXT,
    companies: PLACEHOLDER_TEXT,
    portraitImage: "assets/images/me.svg",
    avatarImage: "assets/images/me-avatar.svg",
    heartsImage: "assets/images/hearts.svg",
    testimonialImage: "assets/images/testimonial.svg",
    projectsStat: "58+",
    projectsSubtitle: "Completed 58+ Projects",
    initialFollowers: 2127,
    experienceYears: 8,
    links: [
      { label: PLACEHOLDER_TEXT, href: "#" },
      { label: PLACEHOLDER_TEXT, href: "#" }
    ]
  },

  headlines: [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Web3 Full Stack Developer"
  ],

  stories: [
    { title: "Story 01", body: PLACEHOLDER_TEXT },
    { title: "Story 02", body: PLACEHOLDER_TEXT },
    { title: "Story 03", body: PLACEHOLDER_TEXT },
    { title: "Story 04", body: PLACEHOLDER_TEXT },
    { title: "Story 05", body: PLACEHOLDER_TEXT }
  ],

  experience: [
    {
      role: "Full Stack Engineer",
      period: "2018 — Present",
      company: PLACEHOLDER_TEXT,
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "TypeScript", "Node.js", "Solidity", "AWS"]
    },
    {
      role: "Full Stack Engineer",
      period: "2023 — Present",
      company: PLACEHOLDER_TEXT,
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Strapi"]
    },
    {
      role: "Full Stack Engineer",
      period: "2023 — Present",
      company: PLACEHOLDER_TEXT,
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "TypeScript", "GSAP", "Strapi"]
    },
    {
      role: "Collaborator",
      period: "2023 — Present",
      company: PLACEHOLDER_TEXT,
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      role: "Frontend Developer",
      period: "2022 — 2023",
      company: PLACEHOLDER_TEXT,
      description: PLACEHOLDER_TEXT,
      stack: ["Angular", "Tailwind CSS", "SVG"]
    }
  ],

  skills: [
    { name: "HTML", years: "7y", tier: "danger", icon: "assets/images/html.svg" },
    { name: "CSS", years: "7y", tier: "danger", icon: "assets/images/css.svg" },
    { name: "JavaScript", years: "7y", tier: "danger", icon: "assets/images/javascript.svg" },
    { name: "TypeScript", years: "6y", tier: "primary", icon: "assets/images/typescript.svg" },
    { name: "Tailwind", years: "5y", tier: "primary", icon: "assets/images/tailwindcss.svg" },
    { name: "ReactJS", years: "5y", tier: "primary", icon: "assets/images/react.svg" },
    { name: "NextJS", years: "5y", tier: "primary", icon: "assets/images/nextjs.svg" },
    { name: "Angular", years: "5y", tier: "primary", icon: "assets/images/angular.svg" },
    { name: "GSAP", years: "3y", tier: "secondary", icon: "assets/images/gsap.svg" },
    { name: "Figma", years: "6y", tier: "primary", icon: "assets/images/figma.svg" },
    { name: "NodeJS", years: "5y", tier: "primary", icon: "assets/images/nodejs.svg" },
    { name: "PHP", years: "6y", tier: "primary", icon: "assets/images/php.svg" },
    { name: "Python", years: "4y", tier: "secondary", icon: "assets/images/python.svg" },
    { name: "GraphQL", years: "4y", tier: "secondary", icon: "assets/images/graphql.svg" },
    { name: "Postgres", years: "4y", tier: "secondary", icon: "assets/images/postgresql.svg" },
    { name: "Strapi", years: "3y", tier: "secondary", icon: "assets/images/strapi.svg" },
    { name: "Docker", years: "4y", tier: "secondary", icon: "assets/images/docker.svg" },
    { name: "AWS", years: "4y", tier: "secondary", icon: "assets/images/aws.svg" },
    { name: "Solidity", years: "4y", tier: "secondary", icon: "assets/images/solidity.svg" },
    { name: "GitHub", years: "7y", tier: "danger", icon: "assets/images/github.svg" }
  ],

  projects: [
    {
      title: "Building Safe",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-building-safe.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-nicholas.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript"]
    },
    {
      title: "Wellwear",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-wellwear.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-default.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Shopify", "Liquid", "CSS"]
    },
    {
      title: "TropismLabs",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-tropism.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-nicholas.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript", "Hedera", "Expo"]
    },
    {
      title: "Landao",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-landao.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-landao.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript", "Smart Contract", "Wagmi"]
    },
    {
      title: "DKWH",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-dkwh.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-jeff.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript", "Prisma", "Wagmi"]
    },
    {
      title: "Farmineland",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-farmineland.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-wender.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript", "Smart Contract", "Postgres"]
    },
    {
      title: "SDR Solution",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-sdr.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-default.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript", "AWS", "ShadcnUI"]
    },
    {
      title: "Lerahealth",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-lerahealth.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-rob.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript", "Gsap", "Strapi CMS"]
    },
    {
      title: "Perazam",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-perazam.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-abbie.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Next.js", "Tailwind CSS", "TypeScript"]
    },
    {
      title: "SportsBlog",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-sportsblog.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-jon.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["React", "Django", "Postgres", "RESTful API"]
    },
    {
      title: "Ceras Health",
      subtitle: PLACEHOLDER_TEXT,
      image: "assets/images/project-cerashealth.svg",
      clientName: PLACEHOLDER_TEXT,
      clientRole: PLACEHOLDER_TEXT,
      clientAvatar: "assets/images/avatar-udaya.svg",
      description: PLACEHOLDER_TEXT,
      stack: ["Angular", "Tailwind CSS", "SVG"]
    }
  ],

  testimonials: [
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-nicholas.svg" },
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-default.svg" },
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-nicholas.svg" },
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-landao.svg" },
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-jeff.svg" },
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-abbie.svg" },
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-rob.svg" },
    { quote: PLACEHOLDER_TEXT, author: PLACEHOLDER_TEXT, role: PLACEHOLDER_TEXT, avatar: "assets/images/avatar-wender.svg" }
  ],

  contacts: [
    { label: PLACEHOLDER_TEXT, href: "#", icon: "assets/images/teams.svg", bg: "#7b53d6" },
    { label: PLACEHOLDER_TEXT, href: "#", icon: "assets/images/telegram.svg", bg: "#0088cc" },
    { label: PLACEHOLDER_TEXT, href: "#", icon: "assets/images/whatsapp.svg", bg: "#25d366" },
    { label: PLACEHOLDER_TEXT, href: "#", icon: "assets/images/google.svg", bg: "#ffffff" }
  ]
};
