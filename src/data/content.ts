import {
  Github,
  Linkedin,
  Mail,
  BriefcaseBusiness,
  Trophy,
  GraduationCap,
} from "lucide-react";
export const profile = {
  name: "Adarsh Gajula",
  suffix: ".dev",
  status: "Available for work",
  portraitAlt:
    "Adarsh Gajula in a navy suit with cybernetic details along one side of his face",
  scroll: "Play a quick game",
  roles: [
    "Data Analyst",
    "ML Explorer",
    "Project Manager",
    "Vibe-Coder",
    "Insight Hunter",
  ],
  tagline:
    "I build dashboards and software around everyday questions, from traffic delays to how students study together.",
  email: "adarsh259gajula@gmail.com",
  formSubmitId: "8620061d87e944abf1c4d2fc9be8b326",
  resumeUrl: import.meta.env.BASE_URL + "Adarshh-Resume.pdf",
  bio: [
    "Hey, I'm Adarsh Gajula — a tech enthusiast, aspiring data scientist, and product management professional passionate about building meaningful digital experiences.",
    "I enjoy working at the intersection of technology, data, and business, transforming complex problems into practical, user-centric solutions. With hands-on experience in product management, programming, and data analytics, I'm constantly exploring emerging technologies, artificial intelligence, and automation.",
    "My interests extend beyond writing code to understanding how technology can solve real-world challenges, improve decision-making, and create business value. I enjoy turning ideas into structured strategies, designing intuitive product experiences, and uncovering meaningful insights from data.",
    "I am particularly fascinated by AI-powered solutions, intelligent systems, and the evolving digital ecosystem. I thrive in environments that encourage innovation, collaboration, critical thinking, and creative problem-solving.",
    "Driven by curiosity, creativity, and an entrepreneurial mindset, I believe in continuous learning, experimenting with new ideas, and building things that make a difference. My goal is to bridge the gap between technical innovation and business impact while growing both personally and professionally.",
  ],
  motto: "Always learning. Always building. Always evolving.",
  education: "Computer Science & Data Science from Somaiya Vidyavihar University and Jain Deemed-to-be University.",
  skills: {
    Python: "Intermediate",
    Tableau: "Intermediate",
    "Power BI": "Intermediate",
    "AI & machine learning": "Fundamentals",
    SQL: "Intermediate",
    "Project & product management": "Working experience",
    "Microsoft 365": "Intermediate",
  },
};
export const runner = {
  title: "Night Shift",
  ready: "Start run",
  jump: "Jump",
  paused: "Resume run",
  over: "Run again",
  pause: "Pause run",
  resume: "Resume run",
  best: "Best",
  instructions:
    "Tap or press Space to jump over rooftop vents. Jump again in midair for an extra boost.",
  end: "Run over",
  stopped: "Paused",
  subtitle: "Rooftop run",
};
export const nav = ["About", "Projects", "Experience", "Socials"];
export const ui = {
  talk: "Let’s Talk",
  work: "View Projects",
  resume: "Download Resume",
  theme: "Toggle color theme",
  menu: "Navigation menu",
  top: "Back to top",
  skills: "Tools & skills",
  certificate: "View certificate",
  demo: "Live",
  source: "GitHub",
  close: "Close",
  pause: "Pause projects",
  play: "Play projects",
  flip: "Flip card",
  back: "Flip back",
  details: "Details",
  stack: "Tech stack",
  contact: "Let’s build something with data",
  name: "Your name",
  email: "Email address",
  message: "Message",
  phone: "Phone number (optional)",
  invalidPhone: "Enter a phone number with 7 to 15 digits, or leave it blank.",
  required: "Please enter a message.",
  subject: "New message from your portfolio",
  send: "Send message",
  sending: "Sending…",
  success: "Thanks! Your message was submitted.",
  pending:
    "Your message is waiting for the site owner to activate email delivery. You can also email",
  error: "We couldn’t confirm your submission. Please try again or email",
  notice:
    "FormSubmit processes your contact details and message for email delivery.",
  rights: "All rights reserved.",
};
export const socials = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/adarsh259gajula-eng",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/adarshgajula25",
  },
  { name: "Email", icon: Mail, url: "mailto:" + profile.email },
];
export const experience = [
  {
    role: "Product Management Intern",
    org: "IGEN WORLD",
    website: "https://www.igenworld.com",
    dates: "Sep 2026 – Present",
    icon: BriefcaseBusiness,
    items: ["Bengaluru, Karnataka, India · Hybrid"],
    tags: ["Software Product Management", "Product Analysis"],
  },
  {
    role: "Odoo x NMIT Hackathon 2026",
    org: "Odoo",
    dates: "Oct 2026",
    icon: Trophy,
    items: ["Received a certificate of participation in October 2026."],
    tags: ["Software Product Management", "Web Technologies"],
    certificate:
      "https://certificate.givemycertificate.com/c/e42502b7-f760-4282-a2e2-41056ace2b65",
  },
  {
    role: "Apprentice",
    org: "Capita India",
    dates: "Nov 2025 – May 2026",
    icon: GraduationCap,
    items: [
      "Worked in a hybrid team and learned how the company handled reporting and day-to-day workflows.",
      "Practiced communicating with colleagues, adapting to changes, and collaborating remotely.",
    ],
    tags: ["Communication", "Adaptability", "Teamwork"],
  },
];
export type Project = {
  title: string;
  description: string;
  detail: string;
  tags: string[];
  color: string;
  live: string;
  github: string;
  showcase: {
    title: string;
    features: string[];
    tools: string[];
  } & (
    | { kind: "study"; prompt: string; quiz: string }
    | { kind: "marketplace" }
    | { kind: "hiring"; stages: string[] }
    | {
        kind: "traffic";
        plans: { label: string; northSouth: number; eastWest: number }[];
        directions: [string, string];
      }
  );
};
const dayflow: Project = {
  title: "Dayflow HRMS",
  description: "Employee self-service and applicant tracking",
  detail:
    "Employees clock in, request leave, and download PDF paystubs. HR teams approve leave, run payroll, and track applicants on a six-stage hiring board.",
  tags: [
    "React 18",
    "Vite",
    "Tailwind CSS",
    "Python 3.10",
    "FastAPI",
    "MongoDB Atlas",
  ],
  color: "#ff6266",
  live: "",
  github: "https://github.com/adarsh259gajula-eng/DayFlow-HR-Management-System",
  showcase: {
    kind: "hiring",
    title: "Hiring pipeline",
    stages: [
      "Applied",
      "Screening",
      "Interview",
      "Offer Extended",
      "Hired",
      "Rejected",
    ],
    features: [
      "Shifts under seven hours trigger a half-day alert for HR. Approved leave appears on the employee’s calendar.",
      "Recruiters can record interview notes and move candidates through the hiring process.",
      "HR can generate monthly payroll, set pay dates, and export attendance, payroll, leave, and staff reports as CSV files.",
      "Employees can reset their passwords with a six-digit code sent through Gmail.",
    ],
    tools: [
      "React Router v6",
      "Lucide React",
      "Axios",
      "Uvicorn",
      "Motor",
      "Pydantic v2",
      "PyJWT",
      "Gmail SMTP",
      "ReportLab",
      "Pytest",
      "asyncio",
    ],
  },
};
const flowSync: Project = {
  title: "FlowSync",
  description: "AI-assisted traffic signal optimization",
  detail:
    "FlowSync compares green-light timings at one simulated intersection. It estimates how shorter waits could reduce fuel use and CO₂ emissions.",
  tags: ["React", "Python", "FastAPI", "Pandas", "NumPy", "Scikit-learn"],
  color: "#ff6266",
  live: "",
  github: "https://github.com/adarsh259gajula-eng/FlowSync-Hackathon",
  showcase: {
    kind: "traffic",
    title: "Green time · 08:17",
    directions: ["N/S", "E/W"],
    plans: [
      { label: "Baseline", northSouth: 41, eastWest: 41 },
      { label: "Optimized", northSouth: 51, eastWest: 31 },
    ],
    features: [
      "Built for the Sustainable Cities track of the AI for Sustainability Hackathon 2026.",
      "The prototype uses 4,354 traffic observations. Since the dataset lacks reliable counts by direction, users choose a simulated traffic split.",
      "In the 08:17 example, 60% of traffic runs north–south. The optimizer shifts 10 seconds of green time from east–west to north–south within a 90-second cycle.",
      "The Webster delay model compares signal plans. Estimated fuel and CO₂ savings depend on the modeled reduction in waiting time.",
    ],
    tools: ["Vite", "JavaScript", "CSS", "Pydantic"],
  },
};
const driveLuxx: Project = {
  title: "DriveLuxx",
  description: "Car rentals, resale, and AI trip planning",
  detail:
    "Drivers can rent or buy cars, compare self-drive and chauffeur options, and plan trips with AI recommendations based on live weather forecasts.",
  tags: [
    "React 19",
    "Node.js",
    "Express 5",
    "MongoDB",
    "OpenAI API",
    "WeatherAPI",
  ],
  color: "#ff6266",
  live: "",
  github: "https://github.com/adarsh259gajula-eng/DriveLuxx",
  showcase: {
    kind: "marketplace",
    title: "Luxury and everyday cars",
    features: [
      "Customers can check availability, manage bookings, message hosts, chat with a concierge, and download PDF invoices.",
      "The trip planner uses GPT-4o mini and WeatherAPI forecasts to suggest stops, vehicles, and packing lists and estimate fuel and travel costs.",
      "Owners manage rental and resale listings, review booking requests, and track earnings.",
      "Administrators approve vehicles, manage users, and monitor platform revenue.",
    ],
    tools: [
      "Vite 8",
      "React Router 7",
      "Tailwind CSS 3",
      "Zustand 5",
      "Axios",
      "Framer Motion",
      "Lucide React",
      "jsPDF",
      "Mongoose 9",
      "JWT",
    ],
  },
};
const studySphere: Project = {
  title: "StudySphere",
  description: "Live study rooms and an AI study assistant",
  detail:
    "Students can meet in video rooms, chat with classmates, and ask an AI assistant questions about their PDFs or turn them into quizzes.",
  tags: ["React 19", "Node.js", "Socket.IO", "Jitsi", "FastAPI", "ChromaDB"],
  color: "#ff6266",
  github: "https://github.com/adarsh259gajula-eng/StudySphere",
  live: "",
  showcase: {
    kind: "study",
    title: "Study room",
    prompt: "Ask about a PDF",
    quiz: "10-question quiz",
    features: [
      "Students join communities by invitation, organize text and voice channels, and see which friends are online.",
      "Socket.IO powers real-time chat. Jitsi lets classmates check their camera and microphone, share screens, and raise a hand during a call.",
      "The study assistant uses Groq to explain concepts and help plan study sessions. It can also generate 10 multiple-choice questions from an uploaded PDF.",
      "PyMuPDF extracts document text. LlamaIndex and ChromaDB retrieve relevant passages using local embeddings to answer questions about the material.",
    ],
    tools: [
      "Vite",
      "React Router 7",
      "MUI",
      "Axios",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Python",
      "Uvicorn",
      "LlamaIndex",
      "Groq",
      "Hugging Face",
      "PyMuPDF",
    ],
  },
};
export const projects: Project[] = [dayflow, flowSync, driveLuxx, studySphere];
