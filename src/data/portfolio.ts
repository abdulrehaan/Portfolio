// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Mohammed Abdul Rehaan",
  shortName: "Rehaan",
  role: "AI Engineer",
  taglines: ["AI Engineer", "Machine Learning", "Computer Vision", "Generative AI"],
  summary:
    "I build AI systems that turn raw data into decisions: computer-vision models that spot road hazards, deep-learning pipelines for real-time safety, and LLM-powered tools that automate content work. I care about clean data, measurable results and shipping things people can actually use.",
  email: "marehaan2@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammed-abdul-rehaan",
  github: "https://github.com/abdulrehaan",
  resume: "./resume.pdf",
};

export const education = {
  degree: "B.Tech in Artificial Intelligence",
  school: "Vidya Jyothi Institute of Technology",
  period: "2022 – 2026",
  cgpa: "8.16",
};

export const stats = [
  { value: 92, suffix: "%", label: "Drowsiness detection accuracy" },
  { value: 10000, suffix: "+", label: "Records cleaned & analysed" },
  { value: 40, suffix: "%", label: "Content time saved with GenCopy" },
  { value: 8.16, suffix: "", label: "CGPA · B.Tech AI", decimals: 2 },
];

export const skillGroups = [
  { title: "Languages", icon: "code", skills: ["Python", "Java", "SQL"] },
  {
    title: "Machine & Deep Learning",
    icon: "brain",
    skills: ["Supervised Learning", "Unsupervised Learning", "CNN", "YOLO11", "VGG16", "MobileNetV2", "Transfer Learning"],
  },
  { title: "Generative AI", icon: "sparkles", skills: ["LLM APIs", "Prompt Engineering", "AI Automation"] },
  { title: "Data & Analytics", icon: "database", skills: ["Pandas", "NumPy", "Matplotlib", "Power BI", "Excel"] },
  {
    title: "Tools",
    icon: "terminal",
    skills: ["GitHub", "n8n", "Jupyter", "Google Colab", "Kaggle", "Streamlit"],
  },
];

export const experience = [
  {
    role: "AI Intern",
    company: "Altaric Consulting",
    period: "Sep 2026 – Present",
    current: true,
    points: [
      "Building RoadGuard AI: a YOLO11n computer-vision system that detects potholes and road hazards in images, video and live feeds, scores their risk and reports them (test mAP50 0.599 across 6 countries).",
      "Built the admin portal backend for Tuggle, a social discovery app: role-based access control, TOTP multi-factor auth with lockout, audit logging, and moderation views for users, reports, plans, reviews, photos and analytics.",
      "Shipped Tuggle mobile features in Expo / React Native: meetup scheduling (clash handling, reject or suggest a new time, invite expiry, cancellation reasons), map directions to venues, and star ratings with private notes for moderators.",
      "Redesigned the Home and Discover screens, fixed Android-specific bugs, and rolled out the app's new brand copy and typography as part of the product team.",
    ],
    tech: ["YOLO11", "PyTorch", "FastAPI", "PostgreSQL", "Expo / React Native"],
  },
  {
    role: "Data Science Intern",
    company: "Shadowfox",
    period: "May 2025 – Jun 2025",
    points: [
      "Cleaned and processed datasets with 10,000+ records, reducing inconsistencies by 30% and improving data quality.",
      "Performed exploratory data analysis with Pandas & Matplotlib, uncovering trends that improved decision accuracy by ~20%.",
      "Built data visualisations and reports to communicate insights, cutting analysis time by 25%.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "CodSoft",
    period: "Mar 2024 – Apr 2024",
    points: [
      "Developed ML models for SMS spam detection and fraud classification with 90–95% accuracy.",
      "Designed an end-to-end pipeline (preprocessing → training → evaluation), improving model efficiency by 35%.",
      "Applied feature engineering that reduced false positives by 20%, making predictions more reliable.",
    ],
  },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  metric: { value: string; label: string };
  tech: string[];
  icon: "scan" | "pen" | "eye" | "car";
  link?: string;
};

export const projects: Project[] = [
  {
    title: "RoadGuard AI",
    tagline: "Pothole & road-risk detection with computer vision",
    description:
      "An end-to-end system that detects potholes and local road hazards in images, video and live camera feeds, scores their risk and tracks them over time.",
    highlights: [
      "YOLO11n model retrained on a multi-country dataset (6 countries)",
      "Image, video and live inference with risk levels and hazard tracking",
      "Database-backed dashboard with PDF/CSV hazard reports and Windows packaging",
    ],
    metric: { value: "0.599", label: "test mAP50 · 6 countries" },
    tech: ["YOLO11 · Ultralytics", "PyTorch", "OpenCV", "Streamlit", "SQLite"],
    icon: "scan",
  },
  {
    title: "GenCopy",
    tagline: "AI-powered marketing content generator",
    description:
      "A generative-AI tool that writes marketing copy from a short brief, using LLM APIs and engineered prompts for relevant, on-brand output.",
    highlights: [
      "Cut manual content-creation time by about 40%",
      "Prompt-engineering techniques for consistent, relevant output",
      "Rule-based post-processing plus AI product-image generation in a Streamlit studio",
    ],
    metric: { value: "~40%", label: "less manual writing time" },
    tech: ["Gemini API", "Groq", "Prompt Engineering", "Streamlit", "Python"],
    icon: "pen",
  },
  {
    title: "Driver Drowsiness Detection",
    tagline: "Real-time fatigue alerts with VGG16",
    description:
      "A real-time system that watches a driver's eyes through a camera and raises an alert when signs of drowsiness appear.",
    highlights: [
      "Transfer learning on VGG16 cut training time by 40%",
      "False alerts reduced by 25%",
      "Real-time detection on a live video feed",
    ],
    metric: { value: "~92%", label: "detection accuracy" },
    tech: ["VGG16", "CNN", "Transfer Learning", "Python"],
    icon: "eye",
  },
  {
    title: "Obstacle-Avoidance Surveillance Vehicle",
    tagline: "Autonomous sensor-driven robot",
    description:
      "An autonomous vehicle that navigates on its own with sensor-based obstacle avoidance and streams real-time surveillance.",
    highlights: [
      "Sensor-based self-navigation with reliable obstacle detection",
      "Real-time monitoring feed",
      "Hardware + software integration end to end",
    ],
    metric: { value: "Real-time", label: "obstacle response" },
    tech: ["Embedded Systems", "Sensors", "Robotics"],
    icon: "car",
  },
];

export const certifications = [
  {
    name: "Data Analytics Essentials",
    issuer: "Cisco",
    link: "https://drive.google.com/file/d/1vyIzmiSeoY_ATINaN7nODpbfPn2q1NcL/view?usp=sharing",
  },
  {
    name: "Machine Learning Foundations",
    issuer: "AWS",
    link: "https://drive.google.com/file/d/1o1F6e3LSHjtHgAx7uiSy-6GQRjnBgWNh/view?usp=sharing",
  },
  { name: "Generative AI Foundations", issuer: "AWS" },
  {
    name: "AI, Machine Learning & Deep Learning Applications",
    issuer: "NIT Warangal",
    link: "https://drive.google.com/file/d/1KAYdQrW3kqUod5bAmCk7UexBSmp27QUX/view?usp=sharing",
  },
  {
    name: "Python for Data Science",
    issuer: "IBM",
    link: "https://drive.google.com/file/d/1-Es7aJ6Ld5kUCnxWczXqY11uhcqhri3V/view?usp=sharing",
  },
] as { name: string; issuer: string; link?: string }[];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
];
