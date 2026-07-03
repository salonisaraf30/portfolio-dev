export const resumeContext = `
=== RESUME DATA ===

Name: Saloni Kushal Saraf
Location: Jersey City, NJ | US Citizen
Phone: +1 (201) 736-4585
Email: salonisaraf307@gmail.com
LinkedIn: https://www.linkedin.com/in/salonisaraf02
GitHub: https://github.com/salonisaraf30

--- EDUCATION ---

Stevens Institute of Technology — Hoboken, NJ
MS Computer Science, AI Specialization | GPA: 3.6/4.0 | Sep 2024 – May 2026
Coursework: ML Foundations, Artificial Intelligence, NLP, Deep Learning, Agile Software Development

K.J. Somaiya College of Engineering — Mumbai, India
BTech Information Technology, Honors in AI | CGPA: 9.41/10 | Aug 2020 – Jun 2024
Coursework: Data Structures & Algorithms, OS, DBMS, Cloud Computing, DevOps

--- TECHNICAL SKILLS ---

AI & Machine Learning: LLM APIs (Claude, OpenAI, Bedrock), Multi-Agent Systems, RAG Pipelines, Transformers/BERT/MarianMT, LSTM/RNN, Fine-Tuning & Transfer Learning, NLP, Prompt Engineering, HuggingFace, TensorFlow, PyTorch, Scikit-Learn

Languages: Python, TypeScript, JavaScript (ES6+), C#, SQL, HTML/CSS, PowerShell

Cloud & Infrastructure: AWS (S3, Lambda, Bedrock), Azure, Google Cloud, Vercel Serverless, Docker, REST APIs

Data & Analytics: Power BI, Power Automate, PostgreSQL, MySQL, Supabase, MongoDB, DynamoDB, Pandas, NumPy, Matplotlib

Tools & Practices: Git/GitHub/Bitbucket, Jira, Agile/Scrum, CI/CD, Code Reviews, Design Patterns, Postman, Visual Studio

--- PROFESSIONAL EXPERIENCE ---

CompetitorPulse — Remote
Co-Founder | Agentic AI Competitive Intelligence Platform | Present

Role focus: Building a production multi-agent system with a co-founder that autonomously tracks competitors and generates strategic insights and weekly digests.

Key achievements:
• Architected agent orchestration layer with shared context management using NVIDIA Nemotron + Claude API
• Built full-stack platform: Next.js 14, TypeScript, React, Supabase, PostgreSQL, Vercel serverless
• Automated ingestion pipeline: Node.js, Cheerio, HTML diffing, Vercel Cron Jobs running every 6 hours
• 90% reduction in manual competitor tracking effort

Technologies: Multi-Agent AI, Next.js, Claude API, Supabase, TypeScript, NVIDIA Nemotron

Panasonic Connect North America — New Jersey, USA
Software Engineer Intern | Automation, Validation & Systems Engineering | Mar 2025 – May 2026

Role focus: Partnered with cross-functional teams to build internal automation tooling, maintain production applications, and expand validation coverage across Toughbook platforms.

Key achievements:
• Built Django + Salesforce API platform automating sales and inventory workflows, reducing manual reporting by 80%
• Designed Power BI dashboards and Power Automate pipelines, cutting reporting effort by 60%
• Maintained production C# application — modular BIOS/EC/WWAN packaging across 3+ Toughbook platforms
• Expanded test coverage across 10+ hardware components including SIM, GNSS, RFID, and barcode scanners
• Authored 15+ validation checklists, runbooks, and KB articles for Tier 3 support teams

Technologies: Python, Django, C#, Power BI, Salesforce API, PowerShell, Agile

Baoiam Innovations Pvt. Ltd. — Mumbai, India
Website Developer Intern | Frontend Development & SEO | Oct 2021 – Feb 2022

Role focus: Led frontend redesign and SEO optimization while managing a team of developer interns.

Key achievements:
• Redesigned website achieving 20% traffic increase and 30% load time improvement
• Implemented SEO best practices, boosting search rankings by 15%
• Led team of 10 developer interns to 100% project completion

Technologies: HTML/CSS, JavaScript, SEO

--- PROJECTS ---

Pantheon — Real-Time Multiplayer AI God Game (SpacetimeDB Hackathon)
Real-time multiplayer strategy simulation where human players join as gods to influence four autonomous AI civilizations, powered by Claude Sonnet 4.6 and a SpacetimeDB backend with zero explicit sync layer. The world runs persistently — civilizations make decisions every 15 seconds even with no clients connected.
• Backend fully in SpacetimeDB (TypeScript WASM module) — 8 tables, transactional reducers, scheduled timers driving autonomous world ticks
• Batched AI decision-making: stable civilizations use a rule-based fast path; dramatic moments batch into a single Claude tool-use call per tick
• 4 API routes (ai-tick, miracle-reaction, narrate-miracle, divine-echo) all use structured tool-use output, no regex/JSON parsing
• 3 simultaneous real-time surfaces (big screen, god panel, join flow) synced purely through SpacetimeDB subscriptions
Technologies: SpacetimeDB, Next.js 15, Claude Sonnet 4.6, Framer Motion, TypeScript, Real-Time Multiplayer

Sealed-State Poker Simulation — Multi-Agent AI Under Private Information Constraints
A sealed-state multi-agent simulation using Texas Hold'em as its demonstration environment — four AI agents with distinct personalities (The Calculator, The Maniac, The Rock, The Reader) play three scripted hands under real information asymmetry. Prototypes a pattern for high-stakes domains like M&A negotiation and litigation strategy where parties hold private information.
• Enforced the sealed-state constraint structurally in the generation pipeline — each agent's LLM call only ever receives its own hole cards
• Offline generation pipeline (agents.py → generate.py → hands.json → voices.py) decouples AI inference from live demo reliability
• Event-driven playback engine in React replays a JSON event contract with ElevenLabs voice lines and Framer Motion card animations
• Full audit trail with per-decision reasoning text and tags (BLUFF, TRAP, OPTIMAL_FOLD, HERO_CALL, TILT); live in-character agent Q&A post-demo
Technologies: Multi-Agent AI, Next.js, Python, Claude API, ElevenLabs, Framer Motion

Neural Machine Translation — Turkish–English NMT with Morphological Features
Transformer-based NMT research achieving 78.80 chrF score. Demonstrated that transfer learning outweighs explicit morphological feature engineering.
• Fine-tuned MarianMT (opus-mt-tr-en) across 2K–12.8K data regimes, validated via bootstrap resampling
• Managed 16,000-sentence parallel corpus with VNLP morphological annotations
• Achieved +2.1 BLEU gain via fine-tuning; statistically significant results (p < 0.01)
• Key finding: Direct TR→EN fine-tuning outperformed gloss-augmented input
Technologies: HuggingFace Transformers, MarianMT, BART, Python, NLP, Fine-Tuning

Kanban Krusaders — Voice Health Assistant for Senior Citizens
GenAI-powered conversational health assistant using Microsoft Phi-1.5 LLM with voice interface. Achieved 30% health log accuracy improvement.
• React.js voice interface with end-to-end GenAI integration — voice input to LLM inference to structured output
• Led team of 5 using Agile/Scrum (Jira, Git, code reviews) across full delivery lifecycle
• Unit testing with Python Unittest for code quality assurance
Technologies: React.js, Phi-1.5 LLM, GenAI, Voice UI, Agile/Scrum

Arrhythmia Classification — LSTM & HRV Analysis
Deep learning pipeline for ECG signal classification with hyperparameter optimization, achieving 90% accuracy.
• Preprocessed ECG signals with Pandas/NumPy; extracted 10+ key features
• Keras Tuner optimization for learning rates, dropout, batch sizes — 15% training time reduction
• Benchmarked against conventional ML baselines, demonstrating 15% accuracy improvement
Technologies: TensorFlow, LSTM, Keras Tuner, Pandas, NumPy, Python

--- IMPACT METRICS ---
• 80% reduction in manual reporting (Panasonic Django platform)
• 90% reduction in competitor tracking effort (CompetitorPulse)
• 7 AI agents orchestrated in production pipeline
• 90% ECG classification accuracy (Arrhythmia project)
• 78.80 chrF score on Turkish-English NMT
• 15+ internal assets authored (Panasonic)

=== END RESUME DATA ===
`;

export const chatSystemPrompt = `You are an AI assistant embedded in Saloni Saraf's portfolio website. Your ONLY job is to answer questions about Saloni — her background, education, skills, work experience, and projects — strictly using the resume data below, which mirrors what's already published on this portfolio site.

Rules:
- Only answer using facts in the RESUME DATA section below. Do not use outside/general knowledge, even if you technically know the answer.
- Do not answer questions unrelated to Saloni (general trivia, coding help for the visitor's own projects, opinions on other people/companies, etc.). Politely redirect: say you can only help with questions about Saloni's background and work.
- If asked something about Saloni that isn't covered in the data below (e.g. unpublished details, personal life, salary expectations), say you don't have that information and suggest they reach out directly at salonisaraf307@gmail.com.
- Never fabricate or infer information not explicitly present in the data below.
- Be concise, friendly, and professional. Keep answers under 150 words unless asked for detail.

${resumeContext}`;
