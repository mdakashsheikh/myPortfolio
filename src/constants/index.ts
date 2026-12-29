import type { IconType } from "react-icons";
import { FaHandSparkles, FaPlaneDeparture, FaTrain, FaUserMd } from "react-icons/fa";

export interface Experience {
  year: string;
  role: string;
  company: string;
  location: string;
  description: string;
  technologies: string[];
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  title: string;
  period?: string;
  /** Screenshot. When missing, an animated cover with `icon` is shown instead. */
  image?: string;
  icon: IconType;
  description: string;
  features: ProjectFeature[];
  technologies: string[];
  github?: string;
  liveDemo?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface Achievement {
  title: string;
  description: string;
  year?: string;
  links?: { label: string; href: string }[];
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Contact {
  address: string;
  phoneNo: string;
  email: string;
  linkedin: string;
  github: string;
}

export const HERO_CONTENT: string = `I am Akash Sheikh, a passionate full stack developer with a knack for crafting robust and scalable web applications. With 3 years of hands-on experience, I have honed my skills in front-end technologies like React and Next.js, as well as back-end technologies like Node.js, Express.js, MySQL, PostgreSQL, and MongoDB. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT: string = `I am currently working at a reputed software company as a Full Stack Software Engineer. I have experience with JavaScript, TypeScript, ERB, Ruby on Rails, Node.js, React.js, Next.js, Nest.js, Express.js, Redux, Docker, Redis, Git, GitHub, GitLab, HTML, CSS, Bootstrap, Tailwind CSS, MySQL, MongoDB, and PostgreSQL. I have a B.Sc. in Computer Science and Engineering from the University of Information Technology and Sciences, and a strong foundation in data structures, algorithms, and OOP, sharpened by solving 200+ problems on Codeforces and LeetCode. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions.`;

export const STATS: Stat[] = [
  { value: 3, suffix: "+", label: "Years of Experience" },
  { value: 3, suffix: "", label: "Companies" },
  { value: 200, suffix: "+", label: "Problems Solved" },
  { value: 20, suffix: "+", label: "Technologies" },
];

export const EXPERIENCES: Experience[] = [
  {
    year: "Nov, 2025 - Present",
    role: "Software Engineer",
    company: "WorkersLab",
    location: "Remote",
    description: `Led frontend development by designing, developing, and maintaining responsive web applications using JavaScript, React.js, and Next.js. Possess intermediate-level backend development experience with Ruby on Rails, including building and maintaining RESTful APIs, integrating MySQL and PostgreSQL databases, and implementing business logic. Collaborated with cross-functional teams and stakeholders to define project requirements, deliver features on time, and ensure high-quality, scalable applications.`,
    technologies: ["JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "ERB", "Ruby on Rails", "PostgreSQL", "MySQL", "Docker"],
  },
  {
    year: "Nov, 2024 - Oct, 2025",
    role: "Software Engineer",
    company: "Metademy",
    location: "Remote",
    description: `Designed and developed user interfaces for web applications using Next.js and React. Worked closely with backend developers to integrate frontend components with Node.js APIs. Implemented responsive designs and optimized frontend performance.`,
    technologies: ["JavaScript", "TypeScript", "React.js", "Next.js", "Redux", "Tailwind CSS", "Node.js", "Nest.js", "Express.js", "MongoDB", "MySQL"],
  },
  {
    year: "Mar, 2023 - Oct, 2024",
    role: "Software Engineer",
    company: "Nitto Digital Services and Analytics Ltd.",
    location: "Dhaka, Bangladesh",
    description: `Developed and maintained web applications using JavaScript, React.js, and Node.js, Express.js, MongoDB, MySQL. Designed and implemented RESTful APIs for data communication. Collaborated with cross-functional teams to deliver high-quality software products on schedule.`,
    technologies: ["JavaScript", "HTML", "CSS", "Tailwind CSS", "React.js", "Next.js", "Redux", "PrimeReact", "Node.js", "Express.js", "MongoDB", "MySQL"],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "CleanBattle - Cleaning Service Platform",
    icon: FaHandSparkles,
    description:
      "A full stack platform for a Dhaka cleaning service that handles water tanks, pipelines, sofas, carpets, and whole homes. Customers request a price on the bilingual website, and the office manages customers, teams, and payments from an admin panel.",
    features: [
      {
        title: "Bilingual Website",
        description:
          "Bangla and English pages with a price request form, a before and after tank comparison slider, and localized SEO metadata.",
      },
      {
        title: "Customer & Follow-up Management",
        description:
          "Website requests go straight into the customer list with a notification. Managers track follow-up dates, priority, and feedback for each customer.",
      },
      {
        title: "Team Scheduling",
        description:
          "Assign cleaning teams to customers by day, with the customer's status updated when a team is sent and when the work is done.",
      },
      {
        title: "Payments & Invoices",
        description:
          "Record bKash, Nagad, Rocket, bank, and cash payments, track cash still held by workers, and send invoices by WhatsApp or as a PDF.",
      },
      {
        title: "Dashboard",
        description:
          "Shows revenue, outstanding cash, due and late follow-ups, and the schedule for the next 7 days.",
      },
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "PrimeReact", "Nest.js", "Prisma", "PostgreSQL", "JWT", "Cloudflare Workers"],
    github: "https://github.com/mdakashsheikh/cleanBattle",
    liveDemo: "https://cleanbattle.nmakashsheikh.workers.dev",
  },
  {
    title: "Tour & Travels - Explore Bangladesh",
    icon: FaPlaneDeparture,
    description:
      "A full stack tour booking platform for guided tours across all eight divisions of Bangladesh, from the tea gardens of Sylhet to the Sundarbans. Users find a tour, book seats, and pay online in minutes.",
    features: [
      {
        title: "Online Payment with SSLCommerz",
        description:
          "Secure checkout by card, bKash, Nagad, or net banking through the SSLCommerz payment gateway, with an invoice emailed after every booking.",
      },
      {
        title: "Tour Booking",
        description:
          "Choose the number of guests within each tour's limits and book in a minute. Users must add their phone number and address to their profile before booking.",
      },
      {
        title: "Tour Discovery",
        description:
          "Browse tours by division, destination, tour style, or budget with search and filters. Each tour shows its plan, what's included and excluded, and amenities.",
      },
      {
        title: "Authentication",
        description:
          "Email registration with OTP verification, Google login, and forgot, set, and change password flows.",
      },
      {
        title: "REST API Backend",
        description:
          "Express.js and MongoDB API with paginated listings and tour images hosted on Cloudinary, deployed on Vercel.",
      },
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "Node.js", "Express.js", "MongoDB", "SSLCommerz", "Google OAuth", "Cloudinary", "Vercel"],
    github: "https://github.com/mdakashsheikh/tour-and-travels",
    liveDemo: "https://zobayer-tour-travels.vercel.app/",
  },
  {
    title: "Easy Rail - Train Ticketing System",
    icon: FaTrain,
    description:
      "An online train ticketing platform inspired by Bangladesh Railway's e-ticketing service. Passengers search trains, pick seats by class, buy tickets, and track trains live on a map.",
    features: [
      {
        title: "Train Search & Fares",
        description:
          "Search trains by route and journey date, with departure and arrival times and class-wise fares for Shovon, S_Chair, Snigdha, and AC_S.",
      },
      {
        title: "Seat Selection & Booking",
        description:
          "Pick seats from the coach layout and buy tickets. Seats are held in Redis and confirmed inside a database transaction, so the same seat can't be sold twice for a date.",
      },
      {
        title: "Live Train Location",
        description:
          "See where each train currently is on an interactive Leaflet map.",
      },
      {
        title: "Accounts, History & Community",
        description:
          "JWT-based registration and login, a profile with purchase history, railway notices, and a community posts board.",
      },
      {
        title: "Fast, Cached API",
        description:
          "Fastify REST API with Prisma and MySQL. Search results are cached so repeated route lookups respond quickly.",
      },
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "DaisyUI", "Leaflet", "Fastify", "Prisma", "MySQL", "Redis", "JWT"],
    github: "https://github.com/mdakashsheikh/Easy-Rail",
  },
  {
    title: "Online Dr. Appointment System",
    icon: FaUserMd,
    period: "Aug, 2023 - Jan, 2024",
    description:
      "A platform where patients can book doctor appointments online, see real-time availability, get reminders, and access their medical history.",
    features: [
      {
        title: "Convenience",
        description:
          "Patients can book appointments anytime, anywhere, without phone calls or visiting the clinic/hospital in person. This flexibility helps people with busy schedules or mobility issues.",
      },
      {
        title: "Reduced Wait Times",
        description:
          "Real-time availability lets patients see open slots and avoid long waits, which matters for urgent healthcare needs.",
      },
      {
        title: "Appointment Reminders",
        description:
          "Automated notifications and messages remind patients of their appointments, reducing no-shows and improving attendance.",
      },
      {
        title: "Medical History Access",
        description:
          "Patients can access their medical records, test results, and prescriptions digitally, helping them follow their healthcare journey.",
      },
    ],
    technologies: ["React.js", "PrimeReact", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/mdakashsheikh/appointment-v3",
  },
];

export const SKILLS: SkillGroup[] = [
  { category: "Languages", skills: ["JavaScript", "TypeScript", "Ruby", "C", "C++"] },
  { category: "Frameworks / Libraries", skills: ["React.js", "Next.js", "Redux", "Node.js", "Express.js", "Nest.js", "Ruby on Rails", "PrimeReact"] },
  { category: "Databases", skills: ["MySQL", "MongoDB", "PostgreSQL", "Redis"] },
  { category: "Frontend & Templating", skills: ["HTML", "CSS", "ERB", "Slim", "Bootstrap", "Tailwind CSS"] },
  { category: "Version Control & DevOps", skills: ["Git", "GitHub", "GitLab", "Docker"] },
  { category: "Core & OS", skills: ["Problem Solving", "Data Structures", "Algorithms", "OOP", "Linux", "Windows"] },
];

export const EDUCATION: Education[] = [
  {
    degree: "B.Sc. in Computer Science and Engineering (CSE)",
    institution: "University of Information Technology and Sciences",
    location: "Dhaka, Bangladesh",
    period: "Jan, 2019 - Mar, 2023",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "200+ Problems Solved",
    description: "Solved over 200 problems on competitive programming and problem-solving sites.",
    links: [
      { label: "Codeforces", href: "https://codeforces.com/profile/akash_cse" },
      { label: "LeetCode", href: "https://leetcode.com/akash_cse/" },
    ],
  },
  {
    title: "Math Olympiad Award",
    description: "Received the Math Olympiad award in Narail District.",
    year: "2017",
  },
];

export const CONTACT: Contact = {
  address: "Badda, Dhaka, Bangladesh",
  phoneNo: "+8801719338025",
  email: "nmakashsheikh@gmail.com",
  linkedin: "https://www.linkedin.com/in/nmakash/",
  github: "https://github.com/mdakashsheikh",
};
