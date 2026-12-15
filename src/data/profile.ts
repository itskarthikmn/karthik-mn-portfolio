// Single source of truth for all portfolio content.
// Every statement here comes from the Master Professional Profile (15 Dec 2026),
// checked against the Professional Profile Audit, the certificates and the
// public repositories. Edit this file to update the site; components only render it.

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  context?: string;
  stack: string[];
  /** The problem the project solves, in one sentence (from the profile audit). */
  problem: string;
  /** Your role on the project. */
  role: string;
  summary: string;
  highlights: string[];
  image?: { src: string; alt: string };
  /** Live and code links may be withheld by PUBLISH_GATES below. */
  liveUrl?: string;
  codeUrl?: string;
  extraLinks?: Link[];
  facts?: { label: string; value: string }[];
}

const GITHUB = "https://github.com/itskarthikmn";

/**
 * Links are withheld until the security issue noted against each one is fixed.
 * Flip a value to `true` once the matching item is resolved.
 *
 * - bandhavyaCode:   a Gmail app password is still readable in commit d640217.
 *                    Revoke it in the Google account first.
 * - freshFruitsLive: the live site runs Razorpay in live mode; a visitor testing
 *                    checkout could be charged. Switch to test keys first.
 * - antharJalaCode:  the Google Maps key is unrestricted and the README advises
 *                    open Firebase read/write rules. Restrict the key and the rules.
 * - jarvisCode:      100 face photos and a trained face model are in backend/auth/.
 *                    Remove them and purge them from history.
 */
export const PUBLISH_GATES = {
  bandhavyaCode: false,
  freshFruitsLive: false,
  antharJalaCode: false,
  jarvisCode: false,
} as const;

/** Phone number is kept off the public site (and out of the bundle) by default to avoid spam.
 *  To show it: set SHOW_PHONE to true and fill in profile.phone. */
export const SHOW_PHONE = false;

export const profile = {
  name: "Karthik M N",
  role: "Junior Software Developer",
  company: "Swan Digital Solutions",
  title: "Information Science Engineer",
  tagline:
    "Information Science engineer building software across the web, mobile and machine learning, from database to deployed product.",
  location: "Bengaluru, India",
  email: "thekarthikmn@gmail.com",
  phone: "",
  photo: { src: "/images/karthik-mn.webp", alt: "Portrait of Karthik M N" },
  github: GITHUB,
  linkedin: "https://www.linkedin.com/in/karthik-mn-98645327a",
  linkedinLabel: "linkedin.com/in/karthik-mn-98645327a",
  languages: ["Kannada", "English", "Hindi"],
  targetRoles: [
    "Software Engineer",
    "Associate Software Engineer",
    "Junior Software Developer",
    "Full Stack Developer",
    "Backend Developer",
    "AI/ML Engineer",
  ],
};

export const about = {
  paragraphs: [
    "I'm an Information Science and Engineering graduate (2026, First Class with Distinction) from Sir M. Visvesvaraya Institute of Technology, Bengaluru, now working as a Junior Software Developer at Swan Digital Solutions.",
    "I like building software for real users. I built the website for Bandhavya Trophy, a local cricket tournament, covering player registration, teams, schedules and results. I also built Fresh Fruits, an online fruit store with Firebase sign-in, Firestore and Razorpay checkout. During my MindMatrix internship, rated Excellent, I built Anthar-Jala Watch, an Android app that maps community borewell data.",
    "I work mainly with React, TypeScript, Express.js, Supabase, Firebase, Kotlin and Python. In a four-member final-year project on breast cancer classification, I prepared and augmented the image data and assisted with model training. I also use AI-assisted development tools in my projects.",
    "I'm open to software engineering roles, including full-stack, backend and applied AI/ML work.",
  ],
  facts: [
    { label: "Current role", value: "Junior Software Developer, Swan Digital Solutions" },
    { label: "Degree", value: "B.E., Information Science & Engineering (2026)" },
    { label: "Result", value: "First Class with Distinction · CGPA 8.51/10" },
    { label: "Location", value: "Bengaluru, India" },
    { label: "Languages", value: "Kannada, English, Hindi" },
  ],
};

export interface Capability {
  area: string;
  skills: string[];
  /** Where the skill is demonstrated. Project names match the case studies below. */
  appliedIn?: string[];
}

export const capabilities: Capability[] = [
  {
    area: "Programming languages",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "Kotlin", "SQL"],
  },
  {
    area: "Full-stack web",
    skills: ["React", "Node.js", "Express.js", "REST APIs", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
    appliedIn: ["Bandhavya Trophy", "Fresh Fruits"],
  },
  {
    area: "Databases",
    skills: ["Supabase (PostgreSQL)", "Cloud Firestore", "Firebase Realtime Database", "MongoDB", "SQLite"],
    appliedIn: ["Bandhavya Trophy", "Fresh Fruits", "Anthar-Jala Watch", "Personal AI Jarvis"],
  },
  {
    area: "Mobile",
    skills: ["Android", "Kotlin", "Jetpack Compose", "Material 3", "Google Maps API", "GPS location"],
    appliedIn: ["Anthar-Jala Watch"],
  },
  {
    area: "AI / ML & data",
    skills: ["TensorFlow / Keras", "CNNs", "OpenCV", "scikit-learn", "Image preprocessing & augmentation"],
    appliedIn: ["Breast Cancer Classification", "Personal AI Jarvis"],
  },
  {
    area: "Payments, auth & security",
    skills: ["Razorpay", "Firebase Authentication", "Signed admin sessions", "Payment signature checks", "Rate limiting"],
    appliedIn: ["Bandhavya Trophy", "Fresh Fruits"],
  },
  {
    area: "Tools & platforms",
    skills: ["Git", "GitHub", "Vercel", "Android Studio", "Google Colab", "Automated testing", "AI-assisted development"],
  },
  {
    area: "CS foundations",
    skills: ["Data structures & algorithms", "Object-oriented programming", "DBMS", "Operating systems"],
    appliedIn: ["B.E. coursework"],
  },
];

export interface Role {
  company: string;
  title: string;
  type?: string;
  period: string;
  location: string;
  points: string[];
}

export const experience: Role[] = [
  {
    company: "Swan Digital Solutions",
    title: "Junior Software Developer",
    type: "Full-time",
    period: "Nov 2026 – Present",
    location: "Devanahalli, Bengaluru",
    points: [
      "Develop software and web applications, implementing features from project requirements.",
      "Debug and resolve issues in existing applications.",
      "Contribute to client projects and ongoing software improvements.",
    ],
  },
  {
    company: "MindMatrix",
    title: "Android App Development Intern",
    type: "Internship",
    period: "Feb 2026 – May 2026",
    location: "Remote",
    points: [
      "Built Anthar-Jala Watch, a groundwater-monitoring Android app, using Kotlin, Jetpack Compose and Material 3.",
      "Added GPS-tagged borewell entries, Google Maps markers coloured by depth, and a heatmap.",
      "Integrated Firebase Realtime Database so new entries update every screen live.",
      "Created analytics and alert screens that classify wells as safe, moderate or critical by depth.",
      "Completed the “Android App Development using Generative AI” programme with an overall rating of Excellent.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "bandhavya-trophy",
    title: "Bandhavya Trophy",
    subtitle: "Cricket tournament platform",
    period: "2026",
    role: "Sole developer · AI-assisted",
    problem:
      "Running a village cricket tournament online: registration, payment, teams, fixtures, scores and administration.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express.js", "Supabase", "Razorpay"],
    summary:
      "A live full-stack website for a village cricket tournament, covering player registration, teams, fixtures, scores and administration.",
    highlights: [
      "Built a live full-stack platform for player registration, teams, schedules, scores and administration, publishing all 22 results from the 12-team 2026 tournament.",
      "Extended it with AI-assisted development to add Razorpay integration, separate seasons and an organiser admin panel.",
      "Secured the API with signed admin sessions, payment signature checks and rate limits, covered by 14 automated tests.",
    ],
    image: {
      src: "/images/bandhavya.webp",
      alt: "Home page of the Bandhavya Trophy website showing the 2027 season countdown",
    },
    liveUrl: "https://bandhavya-trophy.vercel.app",
    codeUrl: PUBLISH_GATES.bandhavyaCode ? `${GITHUB}/Bandhavya-trophy` : undefined,
    extraLinks: [
      {
        label: "2026 results",
        href: "https://bandhavya-trophy.vercel.app/#/matches?season=2026",
      },
    ],
    facts: [
      { label: "Dates", value: "8 – 9 August 2026" },
      { label: "Venue", value: "Chapparadakallu Ground, Devanahalli" },
      { label: "Organiser", value: "MCC Juniors, Managondanahalli" },
      { label: "Format", value: "4-over Wilson ball, 12 teams, 22 matches" },
      { label: "Champions", value: "Royal Mirage" },
      { label: "Runners-up", value: "MNS Kings" },
      { label: "Third place", value: "Koira Challengers" },
    ],
  },
  {
    id: "fresh-fruits",
    title: "Fresh Fruits",
    subtitle: "Fruit e-commerce store",
    period: "2026",
    context: "Personal project",
    role: "Sole developer · AI-assisted",
    problem: "Selling fresh fruit online, from browsing and payment to delivery and refunds.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express.js",
      "Firebase Authentication",
      "Cloud Firestore",
      "Razorpay",
    ],
    summary:
      "An online fruit store covering browsing, cart, checkout, order tracking, and customer and admin accounts.",
    highlights: [
      "Built a full-stack fruit store with product browsing, cart, checkout, order tracking, and customer and admin accounts.",
      "Used Firebase Authentication for email and Google sign-in, and Cloud Firestore for products, carts, orders and payments, accessed through an Express API.",
      "Integrated Razorpay checkout, with prices calculated on the server and payments confirmed by signature checks and webhooks.",
      "Extended it with AI-assisted development to add refunds, stock control, coupons, reviews, wishlists and order emails.",
    ],
    image: {
      src: "/images/freshfruits.webp",
      alt: "Home page of the Fresh Fruits store with a basket of seasonal fruit",
    },
    liveUrl: PUBLISH_GATES.freshFruitsLive ? "https://freshfruitshop.vercel.app" : undefined,
    codeUrl: `${GITHUB}/Fresh-Fruits`,
  },
  {
    id: "anthar-jala-watch",
    title: "Anthar-Jala Watch",
    subtitle: "Groundwater monitoring Android app",
    period: "2026",
    context: "MindMatrix internship",
    role: "Sole developer",
    problem:
      "Borewell owners often notice groundwater decline only after a well fails; the app lets a community log wells and see stressed areas.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Firebase Realtime Database", "Google Maps"],
    summary:
      "An Android app for communities to record borewells and view groundwater status on a map, so declining water levels are noticed before a well fails.",
    highlights: [
      "Built an Android app for communities to record borewells and view groundwater status on a map.",
      "Combined GPS capture, live cloud data, a heatmap, analytics and critical-depth alerts across seven screens.",
    ],
    codeUrl: PUBLISH_GATES.antharJalaCode ? `${GITHUB}/Internship-Anthar-Jala-Watch` : undefined,
  },
  {
    id: "breast-cancer-classification",
    title: "Breast Cancer Classification",
    subtitle: "Deep learning on histopathology images",
    period: "2025 – 2026",
    context: "Final-year project",
    role: "Team of four · data preparation and model training support",
    problem:
      "Classifying breast tissue images as benign or malignant, and into eight tumour types, using the public BreakHis dataset.",
    stack: ["Python", "TensorFlow / Keras", "OpenCV", "scikit-learn", "Google Colab"],
    summary:
      "A final-year project comparing CNN and transfer learning models for two-class and eight-class classification on the public BreakHis dataset.",
    highlights: [
      "Contributed to a four-member final-year project comparing CNN and transfer learning models for two-class and eight-class classification on the BreakHis dataset.",
      "Extracted and prepared the histopathology image dataset.",
      "Carried out image preprocessing and data augmentation.",
      "Assisted with model development and training, and supported the overall classification and detection workflow.",
    ],
    codeUrl: `${GITHUB}/Classification-and-Detection-of-Breast-Cancer-Using-Histopathology-Images`,
  },
  {
    id: "personal-ai-jarvis",
    title: "Personal AI Jarvis",
    subtitle: "Desktop voice assistant",
    period: "2025",
    role: "Team of two · with Dharshan H N",
    problem: "Controlling a Windows PC by voice or text.",
    stack: ["Python", "OpenCV", "Eel", "SQLite", "JavaScript", "HTML / CSS"],
    summary: "A Windows desktop assistant controlled by voice or text.",
    highlights: [
      "Co-developed a Windows assistant with face unlock, wake-word detection and voice commands.",
      "Automated app launching, YouTube playback and WhatsApp messaging, with a HuggingChat chatbot.",
    ],
    codeUrl: PUBLISH_GATES.jarvisCode ? `${GITHUB}/Personal-Ai-Jarvis` : undefined,
  },
];

export const education = [
  {
    qualification: "Bachelor of Engineering, Information Science & Engineering",
    institution: "Sir M. Visvesvaraya Institute of Technology, Bengaluru",
    board: "Visvesvaraya Technological University (VTU)",
    period: "Completed July 2026",
    result: "First Class with Distinction · CGPA 8.51/10",
  },
  {
    qualification: "Pre-University Course (PCMB)",
    institution: "Shree Vani PU College, Doddaballapura",
    board: "Department of Pre-University Education, Karnataka",
    period: "April 2022",
    result: "563/600 (93.83%) · Distinction",
  },
  {
    qualification: "SSLC (Class 10)",
    institution: "Swamy Vivekananda English High School, Doddaballapura",
    board: "Karnataka Secondary Education Examination Board",
    period: "June/July 2020",
    result: "595/625 (95.2%)",
  },
];

export const achievements = [
  {
    title: "First Place, Star Pitch 2023",
    org: "Sir M. Visvesvaraya Institute of Technology",
    date: "December 2023",
    detail: "Won first place with my team for the pitch of the Stock Broker Simulator App.",
  },
  {
    title: "Internship Completed, Rated Excellent",
    org: "MindMatrix",
    date: "May 2026",
    detail:
      "Completed the “Android App Development using Generative AI” internship with an overall rating of Excellent.",
  },
  {
    title: "Participant, JSS Navotthana 24-Hour Hackathon",
    org: "JSS Academy of Technical Education, Bengaluru",
    date: "March 2025",
    detail: "Took part in a 24-hour hackathon with team Code4.",
  },
];

export const volunteering = {
  title: "Plantation and Protocol Lead (Volunteer)",
  org: "Bengaluru Urban Ecological Restoration Mission 2026–2030",
  coordinator: "Coordinated by the Bangalore Development Authority",
  date: "June 2026",
  points: [
    "Volunteered as a Plantation and Protocol Lead for the planting of native species saplings.",
    "The initiative received Guinness World Records recognition for “The most plants planted by a team in 12 hours.”",
  ],
};

export const research = {
  title:
    "Development of Deep Learning Framework for Classification and Detection of Breast Cancer Using Histopathology Images",
  venue: "International Journal of Innovative Research in Technology (IJIRT)",
  paperId: "189213",
  status: "Accepted – Awaiting Publication",
  authors: ["Raghav S", "K R Harsha", "Darshan S Naik", "Karthik M N", "Dharshan H N"],
  self: "Karthik M N",
  codeUrl: `${GITHUB}/Classification-and-Detection-of-Breast-Cancer-Using-Histopathology-Images`,
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];
