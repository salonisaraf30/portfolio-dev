export const personalInfo = {
  name: "Saloni Kushal Saraf",
  title: "AI/ML Engineer · Software Developer · Data Analyst",
  location: "Jersey City, NJ",
  citizenship: "US Citizen",
  phone: "+1 (201) 736-4585",
  email: "salonisaraf307@gmail.com",
  linkedin: "https://www.linkedin.com/in/salonisaraf02",
  github: "https://github.com/salonisaraf30",
  githubUsername: "salonisaraf30",
};

export const heroTagline = "Saloni Saraf builds intelligent systems that solve real problems.";

export const heroDescription =
  "MS Computer Science (AI) graduate from Stevens Institute of Technology. From orchestrating 7-agent AI pipelines to fine-tuning transformers for low-resource NLP, I turn research ideas into production software that teams actually use.";

export const education = [
  {
    school: "Stevens Institute of Technology",
    degree: "MS Computer Science — AI Specialization",
    gpa: "3.6 / 4.0",
    period: "Sep 2024 – May 2026",
    coursework: "ML Foundations, AI, NLP, Deep Learning, Agile",
  },
  {
    school: "K.J. Somaiya College of Engineering",
    degree: "BTech Information Technology — Honors in AI",
    gpa: "9.41 CGPA",
    period: "Aug 2020 – Jun 2024",
    coursework: "DSA, OS, DBMS, Cloud Computing, DevOps",
  },
];

export const experience = [
  {
    company: "Panasonic Connect North America",
    role: "Software Engineer Intern",
    subtitle: "Automation, Validation & Systems Engineering",
    location: "New Jersey, USA",
    period: "Mar 2025 – May 2026",
    focus:
      "Partnered with cross-functional teams to build internal automation tooling, maintain production applications, and expand validation coverage across Toughbook platforms.",
    highlights: [
      "Built Django + Salesforce API platform automating sales/inventory workflows, reducing manual reporting by 80%",
      "Designed Power BI dashboards + Power Automate pipelines, cutting reporting effort by 60%",
      "Maintained production C# application — modular BIOS/EC/WWAN packaging across 3+ platforms",
      "Expanded test coverage across 10+ hardware components (SIM, GNSS, RFID, barcode scanners)",
      "Authored 15+ validation checklists, runbooks, and KB articles for Tier 3 teams",
    ],
    tags: ["Python", "Django", "C#", "Power BI", "Salesforce API", "PowerShell", "Agile"],
  },
  {
    company: "Baoiam Innovations Pvt. Ltd.",
    role: "Website Developer Intern",
    subtitle: "Frontend Development & SEO",
    location: "Mumbai, India",
    period: "Oct 2021 – Feb 2022",
    focus:
      "Led frontend redesign and SEO optimization while managing a team of developer interns.",
    highlights: [
      "Redesigned website — 20% traffic increase, 30% load time improvement",
      "Implemented SEO best practices, boosting search rankings by 15%",
      "Led team of 10 developer interns to 100% project completion",
    ],
    tags: ["HTML/CSS", "JavaScript", "SEO", "Team Leadership"],
  },
];

export const projects = [
  {
    id: "competitorpulse",
    title: "CompetitorPulse",
    tagline: "Agentic AI competitive intelligence platform",
    description:
      "Production multi-agent system using 7 coordinated AI agents to autonomously generate strategic insights, weekly digests, and competitor signal analysis.",
    impact: "90% reduction in manual tracking",
    details: [
      "Architected agent orchestration layer with shared context management using NVIDIA Nemotron + Claude API",
      "Built full-stack platform: Next.js 14, TypeScript, React, Supabase, PostgreSQL, Vercel serverless",
      "Automated ingestion pipeline: Node.js, Cheerio, HTML diffing, Vercel Cron Jobs (6-hour intervals)",
    ],
    tags: ["Multi-Agent AI", "Next.js", "Claude API", "Supabase", "TypeScript"],
    link: null,
    accentLight: "#D4507A",
    accentDark: "#E8708F",
    animation: "agent-network",
  },
  {
    id: "nmt",
    title: "Neural Machine Translation",
    tagline: "Turkish–English NMT with morphological features",
    description:
      "Transformer-based NMT research achieving 78.80 chrF score, demonstrating transfer learning outweighs explicit morphological feature engineering.",
    impact: "+2.1 BLEU gain via fine-tuning",
    details: [
      "Fine-tuned MarianMT across 2K–12.8K data regimes, validated via bootstrap resampling",
      "Managed 16,000-sentence parallel corpus with VNLP morphological annotations",
      "Statistically significant results (p < 0.01) through controlled experimental design",
    ],
    tags: ["HuggingFace", "BART", "MarianMT", "NLP", "Fine-Tuning"],
    link: null,
    accentLight: "#7C4DFF",
    accentDark: "#9B7AFF",
    animation: "text-morph",
  },
  {
    id: "kanban",
    title: "Kanban Krusaders",
    tagline: "Voice health assistant for senior citizens",
    description:
      "GenAI-powered conversational health assistant using Microsoft Phi-1.5 LLM with voice interface for context-aware health conversations.",
    impact: "30% health log accuracy improvement",
    details: [
      "React.js voice interface with end-to-end GenAI integration — voice input to LLM inference to structured output",
      "Led team of 5 using Agile/Scrum (Jira, Git, code reviews) across full delivery lifecycle",
      "Unit testing with Python Unittest for code quality assurance",
    ],
    tags: ["React.js", "Phi-1.5 LLM", "GenAI", "Agile/Scrum", "Voice UI"],
    link: "https://drive.google.com/file/d/1OvhSffI2DfLhPaf3mH7zeIamasu2KSyT/view",
    accentLight: "#D85A30",
    accentDark: "#E87850",
    animation: "waveform",
  },
  {
    id: "arrhythmia",
    title: "Arrhythmia Classification",
    tagline: "LSTM & HRV analysis for ECG signals",
    description:
      "Deep learning pipeline for ECG signal classification with hyperparameter optimization, outperforming conventional ML baselines.",
    impact: "90% classification accuracy",
    details: [
      "Preprocessed ECG signals with Pandas/NumPy, 10+ key features extracted",
      "Keras Tuner optimization for learning rates, dropout, batch sizes — 15% training time reduction",
      "Benchmarked against conventional ML, demonstrating 15% accuracy improvement",
    ],
    tags: ["TensorFlow", "LSTM", "Keras Tuner", "Pandas", "NumPy"],
    link: "https://github.com/salonisaraf30/Arryhthmia-classification-using-LSTM-and-HRV-analysis",
    accentLight: "#1D9E75",
    accentDark: "#5DCAA5",
    animation: "ecg",
  },
];

export const impactStats = [
  { value: "80%", label: "Manual reporting reduced", icon: "Zap" },
  { value: "90%", label: "Competitor tracking automated", icon: "Target" },
  { value: "7", label: "AI agents orchestrated", icon: "Cpu" },
  { value: "90%", label: "ECG classification accuracy", icon: "Activity" },
  { value: "78.80", label: "chrF score in NMT", icon: "BarChart3" },
  { value: "15+", label: "Internal assets authored", icon: "Layers" },
];

export const domainFocus = [
  {
    title: "AI/ML Engineering",
    description:
      "Multi-agent LLM pipelines, transformer fine-tuning, RAG systems, and deep learning for real-world applications — from NLP research to production AI tools.",
    icon: "Brain",
    proofs: [
      "Built 7-agent orchestration system",
      "Fine-tuned MarianMT across data regimes",
      "LSTM-based ECG classification at 90% accuracy",
    ],
  },
  {
    title: "Software Development",
    description:
      "Full-stack product delivery with React, Django, C#, and TypeScript — internal tooling, automation platforms, and production systems with Agile practices.",
    icon: "Code2",
    proofs: [
      "Django + Salesforce API automation platform",
      "Production C# application maintenance",
      "Full SDLC ownership from requirements to deploy",
    ],
  },
  {
    title: "Data Analysis",
    description:
      "Turning messy data into decisions with Power BI dashboards, automated reporting pipelines, and ML-driven insights across structured and unstructured datasets.",
    icon: "BarChart2",
    proofs: [
      "Power BI dashboards cutting effort by 60%",
      "Power Automate report distribution",
      "ECG signal preprocessing and feature extraction",
    ],
  },
];

export const skills = [
  {
    category: "AI & Machine Learning",
    icon: "Brain",
    items: [
      "LLM APIs (Claude, OpenAI, Bedrock)",
      "Multi-Agent Systems",
      "RAG Pipelines",
      "Transformers / BERT / MarianMT",
      "LSTM / RNN",
      "Fine-Tuning & Transfer Learning",
      "NLP",
      "Prompt Engineering",
      "HuggingFace",
      "TensorFlow",
      "PyTorch",
      "Scikit-Learn",
    ],
  },
  {
    category: "Languages",
    icon: "Code2",
    items: ["Python", "TypeScript", "JavaScript (ES6+)", "C#", "SQL", "HTML / CSS", "PowerShell"],
  },
  {
    category: "Cloud & Infrastructure",
    icon: "Cloud",
    items: [
      "AWS (S3, Lambda, Bedrock)",
      "Azure",
      "Google Cloud",
      "Vercel Serverless",
      "Docker",
      "REST APIs",
    ],
  },
  {
    category: "Data & Analytics",
    icon: "BarChart2",
    items: [
      "Power BI",
      "Power Automate",
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "MongoDB",
      "DynamoDB",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
  },
  {
    category: "Tools & Practices",
    icon: "Wrench",
    items: [
      "Git / GitHub / Bitbucket",
      "Jira",
      "Agile / Scrum",
      "CI/CD",
      "Code Reviews",
      "Design Patterns",
      "Postman",
      "Visual Studio",
    ],
  },
];

export const nmtExamples = [
  {
    turkish: "Merhaba, benim adım Saloni.",
    english: "Hello, my name is Saloni.",
    bleu: 92.4,
    chrf: 95.1,
  },
  {
    turkish: "Bugün hava çok güzel.",
    english: "The weather is very nice today.",
    bleu: 78.3,
    chrf: 84.7,
  },
  {
    turkish: "Yapay zeka geleceğin teknolojisidir.",
    english: "Artificial intelligence is the technology of the future.",
    bleu: 71.2,
    chrf: 79.8,
  },
  {
    turkish: "Makine öğrenmesi çok ilginç bir alan.",
    english: "Machine learning is a very interesting field.",
    bleu: 68.5,
    chrf: 76.2,
  },
  {
    turkish: "İstanbul dünyanın en güzel şehridir.",
    english: "Istanbul is the most beautiful city in the world.",
    bleu: 65.8,
    chrf: 74.1,
  },
  {
    turkish: "Türk mutfağı dünyaca ünlüdür.",
    english: "Turkish cuisine is world famous.",
    bleu: 73.9,
    chrf: 81.3,
  },
];
