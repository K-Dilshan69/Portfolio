import type {
  CertificateEntry,
  EducationEntry,
  ProfileData,
  ReferenceEntry,
  SkillItem,
} from "../types/resume";

export const PROFILE: ProfileData = {
  name: "Kawidu Dilshan",
  monogram: "KD",
  headline: "Aspiring IT Professional",
  locationShort: "Udugama, Galle · Sri Lanka",
  address: "Dola Ihala Kanda, Gonadeniya, Udugama, Galle",
  phone: "+94 71 325 238",
  email: "Kavindushan69@gmail.com",
  summary:
    "I am a motivated and enthusiastic ICT student with a strong interest in Information Technology, computer networking and software development. I have basic knowledge of programming, computer hardware and troubleshooting. I am a quick learner with good problem-solving skills and a willingness to learn new technologies. I am eager to gain practical experience, develop my technical skills, and build a successful career in the IT industry.",
  languages: [
    { language: "Sinhala", proficiency: "Native" },
    { language: "English", proficiency: "Intermediate" },
  ],
};

export const SKILLS: SkillItem[] = [
  {
    id: "python",
    name: "Python Programming",
    kind: "technical",
    category: "Programming & Data",
    summary: "Core scripting, control flow, and foundational problem solving.",
  },
  {
    id: "java",
    name: "Java Programming",
    kind: "technical",
    category: "Programming & Data",
    summary: "Structured application logic and strongly typed fundamentals.",
  },
  {
    id: "oop",
    name: "Object-Oriented Programming (OOP)",
    kind: "technical",
    category: "Programming & Data",
    summary: "Classes, encapsulation, inheritance, and modular code design.",
  },
  {
    id: "sql",
    name: "Basic Database Management (SQL)",
    kind: "technical",
    category: "Programming & Data",
    summary: "Relational tables, queries, and structured data organization.",
  },
  {
    id: "networking",
    name: "Computer Networking",
    kind: "technical",
    category: "Networking & Security",
    summary: "Network fundamentals, connectivity diagnostics, and IP basics.",
  },
  {
    id: "cybersecurity",
    name: "Basic Cybersecurity",
    kind: "technical",
    category: "Networking & Security",
    summary: "Security hygiene, threat awareness, and safe system practices.",
  },
  {
    id: "hardware",
    name: "Computer Hardware & Troubleshooting",
    kind: "technical",
    category: "Systems & Hardware",
    summary: "Component inspection, fault isolation, and hardware replacement.",
  },
  {
    id: "windows",
    name: "Windows Operating Systems",
    kind: "technical",
    category: "Systems & Hardware",
    summary: "System setup, administration, and OS-level issue resolution.",
  },
  {
    id: "software-config",
    name: "Software Installation & Configuration",
    kind: "technical",
    category: "Systems & Hardware",
    summary: "Clean deployment, driver setup, and application configuration.",
  },
  {
    id: "pc-maintenance",
    name: "PC Maintenance and Troubleshooting",
    kind: "technical",
    category: "Systems & Hardware",
    summary: "Preventive upkeep, performance checks, and workstation care.",
  },
  {
    id: "diagnosis",
    name: "Problem Diagnosis and Technical Support",
    kind: "technical",
    category: "Systems & Hardware",
    summary: "Step-by-step root-cause analysis and end-user assistance.",
  },
  {
    id: "office",
    name: "Microsoft Office",
    kind: "technical",
    category: "Programming & Data",
    summary: "Documentation, spreadsheets, reporting, and presentations.",
  },
  {
    id: "project-management",
    name: "Project Management",
    kind: "soft",
    category: "Soft Skills",
    summary: "Organizing tasks, milestones, and deliverables reliably.",
  },
  {
    id: "public-relations",
    name: "Public Relations",
    kind: "soft",
    category: "Soft Skills",
    summary: "Clear, respectful communication across teams and stakeholders.",
  },
  {
    id: "teamwork",
    name: "Teamwork",
    kind: "soft",
    category: "Soft Skills",
    summary: "Collaborative problem solving and dependable group contribution.",
  },
  {
    id: "time-management",
    name: "Time Management",
    kind: "soft",
    category: "Soft Skills",
    summary: "Prioritizing deadlines across study and practical tasks.",
  },
  {
    id: "leadership",
    name: "Leadership",
    kind: "soft",
    category: "Soft Skills",
    summary: "Taking initiative and supporting peers toward shared goals.",
  },
  {
    id: "communication",
    name: "Effective Communication",
    kind: "soft",
    category: "Soft Skills",
    summary: "Translating technical issues into clear, actionable steps.",
  },
  {
    id: "critical-thinking",
    name: "Critical Thinking",
    kind: "soft",
    category: "Soft Skills",
    summary: "Evaluating evidence methodically before acting on a fix.",
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: "vta-diploma",
    title: "Diploma in Information and Communication Technology",
    institution: "Vocational Training Authority (VTA), Sri Lanka",
    year: "2026",
    status: "Currently Following",
  },
  {
    id: "al-2025",
    title: "G.C.E. Advanced Level (A/L)",
    stream: "Technology Stream",
    year: "2025",
    status: "Completed",
    subjects: [
      { subject: "Information & Communication Technology (ICT)", grade: "C" },
      { subject: "Science for Technology (SFT)", grade: "S" },
      { subject: "Engineering Technology (ET)", grade: "S" },
    ],
  },
  {
    id: "ol-2022",
    title: "G.C.E. Ordinary Level (O/L)",
    year: "2022",
    status: "Completed",
    subjects: [
      { subject: "Mathematics", grade: "A" },
      { subject: "ICT", grade: "A" },
      { subject: "Buddhism", grade: "C" },
      { subject: "History", grade: "C" },
      { subject: "Science", grade: "C" },
      { subject: "Sinhala", grade: "C" },
      { subject: "English", grade: "S" },
      { subject: "Art", grade: "S" },
      { subject: "Commerce", grade: "S" },
    ],
  },
];

export const CERTIFICATES: CertificateEntry[] = [
  {
    id: "cisco-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    year: "2025",
    domain: "Cybersecurity",
  },
  {
    id: "uom-python",
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    year: "2025",
    domain: "Programming",
  },
  {
    id: "cisco-data-science",
    title: "Introduction to Data Science",
    issuer: "Cisco",
    year: "2025",
    domain: "Data Science",
  },
  {
    id: "unicef-data-management",
    title: "Handling, Storing and Managing Data for Information Management",
    issuer: "Global Nutrition Cluster & UNICEF",
    year: "2023",
    domain: "Information Management",
  },
];

export const REFERENCE: ReferenceEntry = {
  name: "M.V. Lakshan Thilakarathne",
  role: "ICT Instructor (NVQ Level V)",
  organization: "National Vocational Training Institute, Niyagama - Galle.",
  phone: "(+94) 76 545 1027",
  email: "vithanageshan123@gmail.com",
};
