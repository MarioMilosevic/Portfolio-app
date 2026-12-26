import {
  FaGamepad,
  FaVuejs,
  FaChair,
  FaReact,
  FaSass,
  FaHtml5,
  FaCss3,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiExpress,
  SiPostgresql,
  SiTailwindcss,
  SiRedux,
  SiSupabase,
  SiTypescript,
  SiJavascript,
  SiNuxtdotjs,
  SiJira,
  SiVitest,
  SiNestjs,
} from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { IoLogoFirebase } from "react-icons/io5";
import { BiSolidMoviePlay } from "react-icons/bi";
import { MdDashboard } from "react-icons/md";
import {
  ExperienceType,
  ProjectType,
  RecommendationType,
} from "@/lib/globalTypes";
import DEJAN from "/images/recommendations/dejan.jpeg";
import DRAZEN from "/images/recommendations/drazen.jpg";
import ILHAN from "/images/recommendations/ilhan.jpg";

export const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
export const privateKey = import.meta.env.VITE_EMAILJS_PRIVATE_KEY;
export const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
export const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

export const NAVIGATION_LINKS = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Recommendations",
  "Explore",
];

export const PERSONAL_PROJECTS: ProjectType[] = [
  {
    mainIcon: FaChair,
    createdAt: "May 2024",
    title: "X shoppers dream - e-commerce furniture store",
    description:
      "Modern responsive e-commerce furniture store featuring a dymanic landing page, with smooth scroll effects. Integrated a product slider and implemented client-side filtering and sorting to improve UX. State managed using Redux Toolkit. Made responsive with TailwindCSS.",
    imagePath: "/images/projects/x-shoppers-dream.webp",
    projectIcons: [
      { icon: FaReact, text: "React" },
      { icon: SiRedux, text: "Redux Toolkit" },
      { icon: SiTypescript, text: "TypeScript" },
      { icon: SiTailwindcss, text: "Tailwind CSS" },
    ],
    code: "https://github.com/MarioMilosevic/x-shoppers-dream-e-commerce",
    liveDemo: "https://x-shoppers-dream-e-commerce.vercel.app/",
  },
  {
    mainIcon: FaGamepad,
    createdAt: "April 2025",
    title: "GameVerse - game store for some of my favorite video games",
    description:
      "GameVerse is a full-stack app built with Vue 3, Express, and PostgreSQL. It features 9 games, user accounts with JWT-based auth, the ability to leave ratings (1–10) and comments. The UI, styled with Tailwind CSS, supports dark mode and is fully responsive. Users can update their profiles, and an admin dashboard provides user management tools. The frontend uses Zod for validation, and the backend returns clear response messages. User preferences and JWTs are stored in localStorage. Hosted on Render.",
    imagePath: "/images/projects/gameVerseImg.webp",
    projectIcons: [
      { icon: FaVuejs, text: "Vue" },
      { icon: SiExpress, text: "Express" },
      { icon: SiTypescript, text: "TypeScript" },
      { icon: SiPostgresql, text: "PostgreSQL" },
      { icon: SiTailwindcss, text: "TailwindCSS" },
    ],
    code: "https://github.com/MarioMilosevic/GameVerse",
    liveDemo: "https://game-verse-sigma.vercel.app/",
  },
  {
    mainIcon: BiSolidMoviePlay,
    createdAt: "July 2024",
    title: "Cinema 100 - IMDB and Netflix inspired movie application.",
    description:
      "Cinema 100 is a React application where you can browse through 100 movies, view detailed information, and watch trailers. You can also bookmark your favorite movies and access them later. The app utilizes Firebase for authentication, database storage, and other backend services.",
    imagePath: "/images/projects/cinema-100.webp",
    projectIcons: [
      { icon: FaReact, text: "React" },
      { icon: SiRedux, text: "Redux Toolkit" },
      { icon: SiTypescript, text: "TypeScript" },
      { icon: IoLogoFirebase, text: "Firebase" },
      { icon: SiTailwindcss, text: "TailwindCSS" },
    ],
    code: "https://github.com/MarioMilosevic/Cinema-100",
    liveDemo: "https://cinema-100.vercel.app/",
  },
  {
    mainIcon: MdDashboard,
    createdAt: "February 2025",
    title: "Employee Manager - Admin Dashboard",
    description:
      "Developed a full-stack employee management system using Vue 3, Express, and PostgreSQL. Implemented JWT-based authentication with persistent user sessions via localStorage. Features include user registration, login, and full CRUD functionality for managing employees, along with an admin dashboard for managing user roles and permissions. The frontend, styled with Sass, is fully responsive and utilizes Zod for robust form validation. The backend delivers clear, structured response messages. Hosted on render.",

    imagePath: "/images/projects/employee-manager.webp",
    projectIcons: [
      { icon: FaVuejs, text: "Vue" },
      { icon: SiExpress, text: "Express" },
      { icon: SiTypescript, text: "TypeScript" },
      { icon: FaSass, text: "Sass" },
      { icon: SiPostgresql, text: "PostgreSQL" },
    ],
    code: "https://github.com/MarioMilosevic/Employee-Manager",
    liveDemo: "https://employee-manager-ashy.vercel.app/",
  },
];

export const MY_SKILLS = [
  { icon: FaHtml5, text: "HTML5" },
  { icon: FaCss3, text: "CSS3" },
  { icon: FaSass, text: "Sass" },
  { icon: SiTailwindcss, text: "TailwindCSS" },
  { icon: SiJavascript, text: "JavaScript" },
  { icon: SiTypescript, text: "TypeScript" },
  { icon: FaReact, text: "React" },
  { icon: FaVuejs, text: "Vue" },
  { icon: RiNextjsFill, text: "Next" },
  { icon: SiNuxtdotjs, text: "Nuxt" },
  { icon: FaNodeJs, text: "Node" },
  { icon: SiExpress, text: "Express" },
  { icon: SiNestjs, text: "Nest" },
  { icon: SiRedux, text: "Redux" },
  { icon: SiSupabase, text: "Supabase" },
  { icon: FaGitAlt, text: "Git" },
  { icon: SiJira, text: "Jira" },
  { icon: SiVitest, text: "Vitest" },
];

const sky = "border-sky-300/30 bg-sky-300/10 text-sky-300";
const blue = "border-blue-300/30 bg-blue-300/10 text-blue-300";
const cyan = "border-cyan-300/30 bg-cyan-300/10 text-cyan-300";
const teal = "border-teal-300/30 bg-teal-300/10 text-teal-300";
const emerald = "border-emerald-300/30 bg-emerald-300/10 text-emerald-300";
const lime = "border-lime-300/30 bg-lime-300/10 text-lime-300";
const yellow = "border-yellow-300/30 bg-yellow-300/10 text-yellow-300";
const amber = "border-amber-300/30 bg-amber-300/10 text-amber-300";
const orange = "border-orange-300/30 bg-orange-300/10 text-orange-300";
const red = "border-red-300/30 bg-red-300/10 text-red-300";
const rose = "border-rose-300/30 bg-rose-300/10 text-rose-300";
const pink = "border-pink-300/30 bg-pink-300/10 text-pink-300";
const purple = "border-purple-300/30 bg-purple-300/10 text-purple-300";
const violet = "border-violet-300/30 bg-violet-300/10 text-violet-300";
const indigo = "border-indigo-300/30 bg-indigo-300/10 text-indigo-300";
const white = "border-slate-100/40 bg-slate-100/10 text-slate-100";
const slate = "border-slate-300/30 bg-slate-300/10 text-slate-300";

export const TECH_COLORS: Record<string, string> = {
  HTML: orange,
  HTML5: orange,
  CSS: violet,
  CSS3: violet,
  Sass: rose,
  TailwindCSS: cyan,
  "Tailwind CSS": cyan,
  JavaScript: yellow,
  TypeScript: blue,
  React: sky,
  "React 19": sky,
  Vue: emerald,
  "Vue 2": emerald,
  "Vue 3": emerald,
  Next: white,
  "Next-js": white,
  Nuxt: teal,
  "Nuxt 2": teal,
  Node: lime,
  "Node-js": lime,
  Express: slate,
  Nest: red,
  Redux: purple,
  "Redux Toolkit": purple,
  Supabase: emerald,
  Firebase: orange,
  PostgreSQL: indigo,
  Git: orange,
  Jira: blue,
  Vitest: amber,
  Storybook: pink,
};

export const DEFAULT_TECH_COLOR =
  "border-slate-300/30 bg-slate-300/10 text-slate-300";

export const RECOMMENDATIONS: RecommendationType[] = [
  {
    fullName: "Dejan Bogićević",
    image: DEJAN,
    role: "Lead Software Engineer",
    linkedin: "https://www.linkedin.com/in/dejan-bogi%C4%87evi%C4%87-66b47ba3/",
    github: "",
    instagram: "https://www.instagram.com/dbogi_89/",
    text: "I’ve known Mario for several years, and working with him has always been a pleasure. His curiosity and attention to detail stand out immediately. Rather than simply writing code to fix a problem, Mario carefully considers long-term maintainability, accessibility, and performance. He consistently looks beyond the immediate task, thinking about how each component fits into the overall system. His problem-solving is thoughtful, his code is clean and scalable, and he’s always eager to learn and improve. He welcomes feedback—positive or negative—and uses it as a tool to grow and refine his craft. As a reliable and growth-minded developer, Mario adds value to every project he joins.",
  },
  {
    fullName: "Dražen Jelić",
    image: DRAZEN,
    role: "Software Engineer",
    linkedin: "https://www.linkedin.com/in/drazen-jelic-1a1b24238/",
    github: "",
    instagram: "https://www.instagram.com/drazen.jelic/",
    text: "I met Mario last year, and we immediately clicked. What stood out to me was his professionalism and sharp attention to detail. Even when facing tight deadlines or high-pressure situations, he remained calm and focused. Rather than rushing into code, Mario would take a step back, map out the problem on a whiteboard, and clearly lay out his options before deciding on the most effective solution. That level of composure and strategic thinking is rare—and it made working with him not only productive but genuinely enjoyable.",
  },
  {
    fullName: "Ilhan Kalač",
    image: ILHAN,
    role: "Software Developer",
    linkedin: "https://www.linkedin.com/in/ilhankalac/",
    github: "https://github.com/ilhankalac",
    instagram: "https://www.instagram.com/vizija/",
    text: "Mario once asked me to review one of his personal side projects. Even outside of work, he’s always eager to improve—constantly practicing, experimenting with new ideas, and pushing his skills further. This clearly reflects his curiosity and strong commitment to becoming a better developer every day. After I gave him detailed feedback with suggestions for improvement, he took it seriously and implemented changes we discussed. I believe Mario is already a great developer, and with time, he will only continue to grow.",
  },
];

export const EXPERIENCES: ExperienceType[] = [
  {
    companyName: "Red Black Tree",
    destination: "Belgrade Serbia",
    job: "Frontend Developer",
    technologies: [
      "React 19",
      "TypeScript",
      "Vitest",
      "TailwindCSS",
      "Storybook",
      "Vue 2",
      "Nuxt 2",
      "JavaScript",
      "Sass",
    ],
    startDate: "Aug 2025",
    endDate: "Present",
    about:
      "At Red Black Tree, I am part of a team that specializes in developing web applications for various clients. The company is known for its innovative approach and commitment to delivering high-quality software solutions. Currently, I am working on a project that is regarding mental health of people, suffering from different mental disorders. ",
    accomplishments: [
      "Delivered 200+ merged PRs across a legacy Vue 2/Nuxt 2 app and a React 19 + TypeScript micro-frontend monorepo, working in both stacks during the company's legacy-to-modern frontend migration,",
      "Built and continuously extended the internal scheduling tool for clinical operations, used to schedule 300+ bookings across 100 practitioners,",
      "Refactored Cursor-generated pages by splitting logic into dedicated components and extracting shared code into reusable hooks, improving maintainability,",

      "Built a held-slots booking tool and a Session Volume Limits tool with timezone-aware date-range logic based on contract rules, used to manage capacity across multiple contracts,",
      "Built ADHD and Autism waitlist tables with live booked-slot counts, giving the ops team visibility into 500+ waitlisted patients, and led the responsive redesign of the ops admin,",
      "Designed, built and owned several end-to-end multi-step forms from scratch, covering patient details, digital forms, uploads, consent and a client dashboard, which have processed 300+ referrals since launch,",
      "Implemented clinical risk triage flows (green/amber/red criteria, discharge and holding-page redirects) that control how patients move through the app, rolled out gradually behind feature flags to limit clinical risk,",
      "Extended several client enrollment flows, added Existing Diagnosis Review workflows, and integrated with Semble, a third-party clinical scheduling system, to handle appointment redirects and keep client-record fields in sync,",
      "Added reusable components to the shared design system and covered new features with Vitest unit/integration tests and Storybook stories.",
    ],
  },
  {
    companyName: "Emasys",
    destination: "Zagreb Croatia",
    job: "Frontend Developer",
    technologies: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "Vue 3",
      "JavaScript",
      "Node-js",
      "Next-js",
    ],
    startDate: "Aug 2023",
    endDate: "Aug 2025",
    about:
      "At Emasys, I joined the team through a recommendation from a colleague at Devcor and have been working with them remotely. The company specializes in energy efficiency, providing solutions to optimize energy consumption.",
    accomplishments: [
      "Built responsive frontend interfaces for multiple client projects utilizing modern CSS techniques,",
      "Integrated state management stores, optimizing application performance and reducing load time by 47%,",
      "Participated in peer code reviews, providing feedback on best practices, which helped resolve 52% of production bugs improving code maintainabillity,",
      "Mentored junior developers and established code review processes to enhance performance and meet bussiness goals, reducint production issues by 15%,",
      "Collaborating effectively with the backend team utilizing Laravel,",
      "Deploying code to QA environments to address bugs not detected locally, ensuring smoother product releases,",
      "Maintaining high productivity during weekly development meetings.",
    ],
  },
  {
    companyName: "Devcor",
    destination: "Podgorica Montenegro",
    job: "Frontend Developer",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue"],
    startDate: "Oct 2022",
    endDate: "Jun 2023",
    about:
      "At Devcor, I had the opportunity to work on multiple projects for various clients. As an agency, we handled a diverse range of tasks using different solutions.",
    accomplishments: [
      "Utilized HTML CSS and JavaScript to crate 15+ responsive landing pages,",
      "Successfully migrated legacy JavaScript codebases to React and Vue with TypeScript,",
      "Participated in product releases and code reviews with senior developers and team leads,",
      "Worked in a cross-functional team to receive and implement design requirements to build and enhance 10+ web applicatons,",
      "Identified and implemented dynamic web solutions in accordance to company standards and best practices.",
    ],
  },
];
