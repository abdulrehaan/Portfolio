// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Mohammed Abdul Rehaan",
  shortName: "Rehaan",
  role: "AI Engineer",
  // One line under the role in the hero.
  punchline: "I build computer vision and GenAI apps, from raw data to working product.",
  // Shown in a small line above the greeting; set either to "" to hide it.
  location: "Hyderabad, India",
  availability: "Open to opportunities",
  taglines: ["AI Engineer", "Machine Learning", "Computer Vision", "Generative AI"],
  summary:
    "I build AI systems that turn raw data into decisions: computer-vision models that spot road hazards, deep-learning pipelines for real-time safety, and LLM-powered tools that automate content work. I care about clean data, measurable results and shipping things people can actually use.",
  email: "marehaan2@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammed-abdul-rehaan",
  github: "https://github.com/abdulrehaan",
  resume: "/resume.pdf",
};

export const education = {
  degree: "B.Tech in Artificial Intelligence",
  school: "Vidya Jyothi Institute of Technology",
  period: "2022 – 2026",
  cgpa: "8.16",
};

// `viz` picks the small animated chart on each stat card.
export const stats: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
  viz: "ring" | "grid" | "bars" | "arc";
}[] = [
  { value: 90, suffix: "%+", label: "Spam & fraud detection accuracy", viz: "ring" },
  { value: 10000, suffix: "+", label: "Records cleaned & analysed", viz: "grid" },
  { value: 40, suffix: "%", label: "Content time saved with GenCopy", viz: "bars" },
  { value: 8.16, suffix: "", label: "CGPA · B.Tech AI", decimals: 2, viz: "arc" },
];

// About page: the path so far, oldest first.
export const journey: { when: string; title: string; text: string }[] = [
  { when: "2022", title: "Started a B.Tech in AI", text: "Began a B.Tech in Artificial Intelligence at Vidya Jyothi Institute of Technology." },
  { when: "Mar 2024", title: "ML Intern · CodSoft", text: "Built spam and fraud classifiers with 90–95% accuracy, from raw data to evaluation." },
  { when: "May 2025", title: "Data Science Intern · Shadowfox", text: "Cleaned 10,000+ records and turned the analysis into clear reports." },
  { when: "2026", title: "Graduated", text: "Completed the B.Tech with a CGPA of 8.16." },
  { when: "Sep 2026", title: "AI Intern · Altaric Consulting", text: "Building computer-vision models for real products, including RoadGuard AI." },
  { when: "Now", title: "GenCopy goes live", text: "Shipped an AI marketing studio that anyone can try." },
];

// About page: what I bring, each with a link to the proof.
export const pillars: { icon: "vision" | "genai" | "data"; title: string; text: string; proof: { label: string; to: string } }[] = [
  {
    icon: "vision",
    title: "Computer Vision",
    text: "Detection models that find things in photos and video, trained, evaluated honestly and built into an app people use.",
    proof: { label: "RoadGuard AI", to: "/projects#roadguard-ai-card" },
  },
  {
    icon: "genai",
    title: "Generative AI",
    text: "LLM-powered tools with careful prompts, safeguards and a real interface, not just a demo notebook.",
    proof: { label: "GenCopy, live", to: "/projects#gencopy-card" },
  },
  {
    icon: "data",
    title: "Data & Machine Learning",
    text: "Cleaning messy data, finding the patterns in it and building classifiers that hold up on new data.",
    proof: { label: "CodSoft & Shadowfox", to: "/experience" },
  },
];

// About page: how I work.
export const principles: { icon: "data" | "measure" | "ship" | "simple"; title: string; text: string }[] = [
  { icon: "data", title: "Data before models", text: "Most of the accuracy is won by cleaning and understanding the data, so that's where I start." },
  { icon: "measure", title: "Measure honestly", text: "I report the numbers that matter, including where a model fails, as in my model cards." },
  { icon: "ship", title: "Ship it", text: "A model is only useful once people can use it. GenCopy is live for anyone to try." },
  { icon: "simple", title: "Keep it simple", text: "The smallest model that does the job well, explained in plain words." },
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

// `visual` picks the animated background of the card: vision = detection boxes over a road,
// data = rising charts, ml = points split by a decision line.
export const experience: {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  visual: "vision" | "data" | "ml";
  points: string[];
  tech?: string[];
}[] = [
  {
    role: "AI Intern",
    company: "Altaric Consulting",
    period: "Sep 2026 – Present",
    current: true,
    visual: "vision",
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
    visual: "data",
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
    visual: "ml",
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

export type ProjectLink = { kind: "live" | "code" | "demo" | "case-study"; href: string };

export type Project = {
  title: string;
  tagline: string;
  problem: string; // why it was needed
  built: string; // what was built
  impact: string; // the measurable result
  metric: { value: string; label: string };
  tech: string[];
  icon: "scan" | "pen" | "eye" | "car";
  links?: ProjectLink[];
  note?: string; // small label, e.g. why there is no code link
  featured?: boolean; // the main project: shown first, full width, with a preview image
  image?: { src: string; alt: string; width: number; height: number }; // a preview, shown on the featured card
  // a short silent demo clip, shown beside the text; the poster stands in for it with reduced motion
  video?: { src: string; poster: string; alt: string; width: number; height: number; caption?: string };
  card?: ModelCard;
};

export const projects: Project[] = [
  {
    title: "GenCopy",
    featured: true,
    image: {
      src: "/media/gencopy.webp",
      alt: "GenCopy: name the product, get the ad. Beside it, an example social post for a desk lamp.",
      width: 960,
      height: 504,
    },
    tagline: "AI marketing studio: name the product, get the ad",
    problem: "Writing marketing copy by hand for every product and campaign takes a lot of time.",
    built:
      "A Next.js web app that turns a product name and audience into social posts, product descriptions, emails or ad slogans in three tones, using an open-weight LLM on Groq, with ready-to-post, on-brand social images from FLUX.1 and quick edits that don't start over.",
    impact: "Cut manual content-creation time by about 40%, and it's live for anyone to try.",
    metric: { value: "~40%", label: "less manual writing time" },
    tech: ["Next.js", "TypeScript", "Groq", "FLUX.1", "Prompt Engineering"],
    icon: "pen",
    links: [
      { kind: "live", href: "https://gencopy-studio.vercel.app" },
      { kind: "code", href: "https://github.com/abdulrehaan/GC" },
    ],
    card: {
      kind: "system",
      overview:
        "A web app built on hosted open-weight models: it turns a short product brief into marketing copy in the chosen format and tone, and can create a matching concept image.",
      details: [
        { label: "Text model", value: "openai/gpt-oss-120b on Groq, with gpt-oss-20b as a backup when it is busy" },
        { label: "Image model", value: "FLUX.1 schnell on Cloudflare Workers AI" },
        { label: "Approach", value: "Prompt templates per content type and tone; key features treated as facts; markdown clean-up" },
        { label: "Input", value: "Product name, target audience, content type, tone, optional key features" },
        { label: "Output", value: "Social post, product description, promotional email or ad slogans, plus an optional image; social posts get a ready-to-post image in post, square or story size, with an editable headline and your logo and brand colour" },
        { label: "Editing", value: "Quick edits (shorter, more fun, new headline) without starting again; the last 8 drafts are kept in the browser" },
        { label: "Safeguards", value: "API keys stay on the server; per-visitor rate limit; image failures never affect the copy; your own photo, logo and brand colour never leave your device" },
      ],
      metrics: [
        { label: "Manual writing time saved", value: "~40%", score: 0.4 },
        { label: "How the 40% was measured", value: "e.g. timed 20 briefs before / after", todo: true },
      ],
      intendedUse: [{ text: "Drafting marketing copy quickly, for a person to review and edit before publishing" }],
      limitations: [
        { text: "Can make up product features that weren't in the brief, so copy must be checked against the real product" },
        { text: "AI images are concepts, not photos of the actual product, so real products should use their own photo in social posts" },
        { text: "Runs on free API allowances: each visitor gets 5 drafts or edits and 5 images every 10 minutes" },
        { text: "Briefs are sent to Groq and Cloudflare, so confidential information shouldn't be entered" },
      ],
    },
  },
  {
    title: "RoadGuard AI",
    tagline: "Pothole & road-damage detection with computer vision",
    problem: "Potholes and road cracks are usually spotted and reported by hand, which is slow and inconsistent.",
    built:
      "A YOLO11n detector trained on 27k road images from 7 countries, with image, video and live inference, risk scoring, hazard tracking and a dashboard that exports PDF/CSV reports.",
    impact:
      "Automatically spots potholes and three kinds of road crack in photos and video, and runs live on an ordinary laptop with no special hardware.",
    note: "Client project · code confidential",
    video: {
      src: "/media/roadguard-demo.mp4",
      poster: "/media/roadguard-demo.webp",
      alt: "RoadGuard AI demo: two road photos are uploaded, the model marks a pothole and alligator cracks with risk levels, then the Hazards and Analytics pages list them.",
      width: 1280,
      height: 800,
      caption: "A real run of the app · sample photos: Wikimedia Commons (CC0)",
    },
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
  {
    name: "Generative AI Foundations",
    issuer: "AWS",
    link: "https://drive.google.com/file/d/1P-GQfalWTZHjpaFARqJS-CZSNtY8xaDB/view?usp=sharing",
  },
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

// Each section has its own page at /<id>; the home page gives an overview of all of them.
export const navLinks = [
  { id: "about", label: "About", title: "About" },
  { id: "skills", label: "Skills", title: "Skills" },
  { id: "experience", label: "Experience", title: "Experience" },
  { id: "projects", label: "Projects", title: "Projects" },
  { id: "certifications", label: "Certs", title: "Certifications" },
  { id: "contact", label: "Contact", title: "Contact" },
];

/** URL-friendly id for a project, e.g. "RoadGuard AI" -> "roadguard-ai". */
export const slugOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
