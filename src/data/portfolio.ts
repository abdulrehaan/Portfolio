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

// `short` is the label used on small screens, where the full title doesn't fit.
export const skillGroups = [
  { title: "Languages & Frameworks", short: "Code", skills: ["Python", "SQL", "PyTorch", "OpenCV"] },
  {
    title: "Machine Learning",
    short: "ML",
    skills: ["Supervised Learning", "Unsupervised Learning", "Feature Engineering", "ML Pipelines", "Model Evaluation"],
  },
  {
    title: "Computer Vision",
    short: "Vision",
    skills: ["Object Detection", "YOLO11", "CNN", "VGG16", "MobileNetV2", "Transfer Learning"],
  },
  {
    title: "Generative AI",
    short: "GenAI",
    skills: ["LLM APIs", "Prompt Engineering", "Gemini API", "Groq", "AI Automation"],
  },
  {
    title: "Data & Analytics",
    short: "Data",
    skills: ["Pandas", "NumPy", "Data Cleaning", "EDA", "Matplotlib", "Power BI", "Excel"],
  },
  { title: "Tools", short: "Tools", skills: ["GitHub", "Streamlit", "n8n", "Jupyter", "Google Colab", "Kaggle", "SQLite"] },
];

export const experience = [
  {
    role: "AI Intern",
    company: "Altaric Consulting",
    period: "Sep 2026 – Present",
    current: true,
    points: [
      "Developing computer-vision models for real-world detection tasks.",
      "Training, evaluating and integrating AI models into client products.",
      "Collaborating with the engineering team to take AI features from prototype to production.",
    ],
    tech: ["Python", "YOLO11", "PyTorch", "Computer Vision"],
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

/**
 * Model cards. Anything marked `todo: true` is shown as a "to confirm" placeholder
 * when you run `npm run dev`, and is left out of the live site (`npm run build`).
 * Fill in the real value and delete `todo: true` to publish it.
 */
export type CardFact = { label: string; value: string; todo?: boolean };
export type CardMetric = CardFact & { score?: number }; // score 0–1 draws a bar
export type CardNote = { text: string; todo?: boolean };
export type ModelCard = {
  kind: "model" | "system"; // "system" for apps built on someone else's model (e.g. LLM APIs)
  overview: string;
  details: CardFact[];
  data?: CardFact[];
  metrics: CardMetric[];
  intendedUse: CardNote[];
  limitations: CardNote[];
};

export type Project = {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  metric: { value: string; label: string };
  tech: string[];
  icon: "scan" | "pen" | "eye" | "car";
  link?: string;
  card?: ModelCard;
};

export const projects: Project[] = [
  {
    title: "RoadGuard AI",
    tagline: "Pothole & road-damage detection with computer vision",
    description:
      "An end-to-end system that detects potholes and road cracks in images, video and live camera feeds, scores their risk and tracks them over time.",
    highlights: [
      "YOLO11n model trained on 27k road images from 7 countries",
      "Image, video and live inference with risk levels and hazard tracking",
      "Database-backed dashboard with PDF/CSV hazard reports and Windows packaging",
    ],
    metric: { value: "0.611", label: "test mAP50 · 7 countries" },
    tech: ["YOLO11 · Ultralytics", "PyTorch", "OpenCV", "Streamlit", "SQLite"],
    icon: "scan",
    card: {
      kind: "model",
      overview:
        "An object-detection model that finds potholes and three types of road crack in images, video and live camera feeds, then scores and tracks each hazard.",
      details: [
        { label: "Architecture", value: "YOLO11n (Ultralytics) · 2.6M parameters" },
        { label: "Framework", value: "PyTorch" },
        { label: "Task", value: "Object detection + risk scoring" },
        { label: "Classes detected", value: "Longitudinal crack, transverse crack, alligator crack, pothole" },
        { label: "Input", value: "Images, video files, live camera feed · 640 px" },
        { label: "Output", value: "Bounding boxes, hazard class, risk level, PDF/CSV reports" },
        { label: "Training", value: "50 epochs: 40 on RDD2022, then 10 fine-tuning with UK data" },
        { label: "Inference speed", value: "~94 ms/image (10.7 FPS) on a laptop CPU, no GPU" },
      ],
      data: [
        { label: "Coverage", value: "Road images from 7 countries" },
        { label: "Dataset size", value: "27,036 images · 44,842 labelled boxes" },
        { label: "Train / val / test split", value: "17,721 / 6,203 / 3,112 (65 / 23 / 12%)" },
        { label: "Source", value: "RDD2022 (6 countries) + University of Kent UK pothole dataset" },
        { label: "Capture", value: "Smartphone, vehicle, motorbike and drone footage" },
      ],
      metrics: [
        { label: "mAP50 (test)", value: "0.611", score: 0.611 },
        { label: "mAP50-95 (test)", value: "0.317", score: 0.317 },
        { label: "Precision (test)", value: "0.650", score: 0.65 },
        { label: "Recall (test)", value: "0.562", score: 0.562 },
      ],
      intendedUse: [
        { text: "Detecting and logging potholes and road cracks from images, video and live feeds" },
        { text: "Ranking hazards by risk level and exporting reports for review" },
      ],
      limitations: [
        { text: "Potholes are the weakest class: mAP50 0.53 and recall 0.46, against 0.60–0.67 for cracks" },
        { text: "Small or distant damage is often missed: recall is 25% on boxes under 32 × 32 px" },
        { text: "Accuracy varies by country, from mAP50 0.30 (Czech Republic) to 0.90 (China, motorbike footage)" },
        { text: "Water-filled potholes and unpaved or gravel roads remain weak spots" },
        { text: "Detects only the four classes; repairs, manholes, ruts and other damage are not covered" },
        { text: "Not yet evaluated separately for night, rain or motion blur" },
      ],
    },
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
    card: {
      kind: "system",
      overview:
        "A content tool built on hosted LLMs: it turns a short product brief into marketing copy, cleans it up with rules, and can generate product images.",
      details: [
        { label: "Models used", value: "Gemini API, Groq-hosted LLMs" },
        { label: "Approach", value: "Prompt engineering + rule-based post-processing" },
        { label: "Input", value: "Short product or campaign brief" },
        { label: "Output", value: "Marketing copy and AI-generated product images" },
        { label: "Interface", value: "Streamlit studio" },
      ],
      metrics: [
        { label: "Manual writing time saved", value: "~40%", score: 0.4 },
        { label: "How the 40% was measured", value: "e.g. timed 20 briefs before / after", todo: true },
      ],
      intendedUse: [{ text: "Drafting marketing copy quickly, for a person to review and edit" }],
      limitations: [
        { text: "Known failure cases, e.g. made-up product claims, off-brand tone", todo: true },
        { text: "Guardrails in place, e.g. banned-claims filter, human review", todo: true },
      ],
    },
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
    card: {
      kind: "model",
      overview:
        "A CNN classifier that watches a driver's eyes through a camera and raises an alert when it detects signs of drowsiness.",
      details: [
        { label: "Architecture", value: "VGG16, fine-tuned with transfer learning" },
        { label: "Task", value: "Real-time drowsiness classification" },
        { label: "Input", value: "Live camera feed of the driver" },
        { label: "Output", value: "Drowsy / alert state, with an alarm" },
        { label: "Classes", value: "e.g. eyes open / eyes closed", todo: true },
        { label: "Framework", value: "e.g. TensorFlow / Keras", todo: true },
      ],
      data: [
        { label: "Dataset", value: "e.g. MRL Eye Dataset", todo: true },
        { label: "Dataset size", value: "e.g. 8,000 eye images", todo: true },
      ],
      metrics: [
        { label: "Accuracy", value: "~92%", score: 0.92 },
        { label: "False alerts after optimisation", value: "−25%" },
        { label: "Training time with transfer learning", value: "−40%" },
        { label: "Precision / recall", value: "—", todo: true },
      ],
      intendedUse: [{ text: "Warning a driver in real time when they show signs of fatigue" }],
      limitations: [
        { text: "Conditions where it struggles, e.g. low light, sunglasses, head turned away", todo: true },
      ],
    },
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
