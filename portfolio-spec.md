# Saloni Saraf — Portfolio Website: Full Specification

> **Purpose**: This document is a complete specification for building Saloni Saraf's portfolio website from scratch. It is written for Claude Code (terminal agent) to execute step by step. Every section contains exact content, design tokens, component specs, and implementation details — no ambiguity.

---

## Table of Contents

1. Project Overview & Goals
2. Tech Stack & Project Structure
3. Design System (Electric Rose)
4. Content Data (Resume, Projects, Experience)
5. Page Sections (detailed specs)
6. Feature 1: Interactive Career Constellation
7. Feature 2: Agent Orchestration Visualizer
8. Feature 3: AI Resume Chatbot (Claude API)
9. Feature 4: Live NMT Demo
10. Feature 5: GitHub Activity Dashboard
11. Environment Variables & API Keys
12. Deployment (Vercel)
13. Implementation Order

---

## 1. Project Overview & Goals

**Who**: Saloni Kushal Saraf — MS Computer Science (AI Specialization) graduate from Stevens Institute of Technology (May 2026). US Citizen, based in Jersey City, NJ.

**Target roles**: AI/ML Engineer, Software Engineer/Developer, Data Analyst.

**Portfolio goals**:
1. Help Saloni find a job by impressing recruiters and hiring managers
2. Demonstrate domain expertise in AI/ML, software engineering, and data analysis through interactive features that ARE projects themselves
3. Clearly communicate interests and technical depth
4. Stand out from other portfolios in the AI/ML space — this site should feel like a product, not a template

**Design philosophy**: Minimal, clean (Apple-like), with vibrant Electric Rose accent color. Dark mode default. Single-page scroll with smooth navigation. Every interactive feature (chatbot, agent visualizer, NMT demo, GitHub dashboard) doubles as a portfolio project showcasing real engineering capability.

**Reference site for inspiration**: https://adityajhaveri.com/ — specifically the Career Orbit Map connecting experiences, the Impact Console with metrics, and the overall narrative-driven structure. Our version will be distinctly different (constellation network, not orbits) but equally impressive.

---

## 2. Tech Stack & Project Structure

### Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS custom properties for design tokens
- **Animations**: Framer Motion for scroll/entrance animations, Canvas API for data visualizations
- **API**: Claude API (Anthropic) for the resume chatbot
- **External APIs**: GitHub REST API for activity dashboard
- **Deployment**: Vercel
- **Font**: Inter (Google Fonts)
- **Icons**: Lucide React

### Project Structure
```
saloni-portfolio/
├── app/
│   ├── layout.tsx              # Root layout with fonts, metadata, theme provider
│   ├── page.tsx                # Main single-page portfolio
│   ├── globals.css             # Design tokens, Tailwind config, global styles
│   └── api/
│       ├── chat/
│       │   └── route.ts        # Claude API proxy for resume chatbot
│       └── github/
│           └── route.ts        # GitHub API proxy (caches results)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky nav with scroll detection + dark mode toggle
│   │   ├── Footer.tsx
│   │   └── ThemeProvider.tsx   # Dark/light mode context
│   ├── sections/
│   │   ├── Hero.tsx            # Hero with tagline, CTAs, photo placeholder
│   │   ├── CareerConstellation.tsx  # Interactive career network map (canvas)
│   │   ├── ImpactStats.tsx     # Metrics dashboard
│   │   ├── DomainFocus.tsx     # Three domain pillars
│   │   ├── Education.tsx
│   │   ├── Experience.tsx      # Work experience timeline
│   │   ├── Projects.tsx        # Project cards with animated headers
│   │   ├── AgentDemo.tsx       # Agent orchestration visualizer
│   │   ├── NmtDemo.tsx         # Live NMT translation demo
│   │   ├── GitHubDashboard.tsx # GitHub activity visualization
│   │   ├── Skills.tsx          # Tech stack grid
│   │   └── Contact.tsx         # CTA section
│   ├── features/
│   │   ├── ChatBot.tsx         # Floating AI chatbot widget
│   │   └── ChatBot.module.css
│   └── ui/
│       ├── SectionLabel.tsx
│       ├── Tag.tsx
│       └── AnimatedCard.tsx
├── lib/
│   ├── data.ts                 # All portfolio content data
│   ├── design-tokens.ts        # Color palette constants
│   └── resume-context.ts       # Full resume text for chatbot system prompt
├── public/
│   ├── SaloniSaraf_Resume.pdf  # Downloadable resume
│   └── fonts/
├── .env.local                  # API keys (not committed)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### Key Dependencies
```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.383.0",
    "@anthropic-ai/sdk": "^0.30.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/react": "^18.3.0",
    "@types/node": "^20.0.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

---

## 3. Design System — "Electric Rose"

### Color Palette

#### Light Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg` | `#FAF8F9` | Page background |
| `--card-bg` | `#FFFFFF` | Card/section backgrounds |
| `--text` | `#221E20` | Primary text |
| `--text-soft` | `#6B5D63` | Secondary text, body copy |
| `--text-muted` | `#9E8B92` | Captions, placeholders, timestamps |
| `--accent` | `#D4507A` | Primary accent — buttons, highlights, links |
| `--accent-hover` | `#BF3D66` | Accent hover state |
| `--accent-light` | `#FADCE7` | Light accent fill — tags, icon backgrounds |
| `--accent-lighter` | `#FDF0F4` | Very light accent — section backgrounds |
| `--border` | `#E8DDE2` | Default borders |
| `--border-light` | `#F2EAED` | Subtle dividers |
| `--tag-bg` | `#FDF0F4` | Tag/chip backgrounds |
| `--nav-bg` | `rgba(250,248,249,0.88)` | Navbar backdrop |

#### Dark Mode
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg` | `#1A1618` | Page background |
| `--card-bg` | `#241E21` | Card/section backgrounds |
| `--text` | `#F2ECEE` | Primary text |
| `--text-soft` | `#B8A5AD` | Secondary text |
| `--text-muted` | `#8A7078` | Captions, placeholders |
| `--accent` | `#E8708F` | Primary accent (brighter for dark bg) |
| `--accent-hover` | `#F08BA5` | Accent hover |
| `--accent-light` | `#3A2830` | Dark accent fill |
| `--accent-lighter` | `#2E2226` | Very dark accent fill |
| `--border` | `#3E3338` | Borders |
| `--border-light` | `#332930` | Subtle dividers |
| `--tag-bg` | `#2E2226` | Tag backgrounds |
| `--nav-bg` | `rgba(26,22,24,0.88)` | Navbar backdrop |

#### Project-Specific Accent Colors
Each project card has its own accent to feel distinct:

| Project | Light | Dark | Meaning |
|---------|-------|------|---------|
| CompetitorPulse | `#D4507A` | `#E8708F` | Rose — primary brand |
| NMT Research | `#7C4DFF` | `#9B7AFF` | Vivid violet — AI/research |
| Kanban Krusaders | `#D85A30` | `#E87850` | Hot copper — health/warmth |
| Arrhythmia Classification | `#1D9E75` | `#5DCAA5` | Teal — medical/health |

#### Career Constellation Node Colors
| Type | Light | Dark |
|------|-------|------|
| Education | `#7C4DFF` | `#9B7AFF` |
| Experience | `#D4507A` | `#E8708F` |
| Projects | `#D85A30` | `#E87850` |
| Skill Clusters | `#1D9E75` | `#5DCAA5` |

### Typography
| Element | Font | Size | Weight | Letter Spacing |
|---------|------|------|--------|----------------|
| Nav logo | `SF Mono, Fira Code, JetBrains Mono, monospace` | 17px | 700 | -0.02em |
| Section labels | Same mono stack | 11px | 600 | 0.12em, uppercase |
| Experience dates | Same mono stack | 12-13px | 600 | — |
| H1 (hero) | Inter | clamp(38px, 5vw, 56px) | 700 | -0.035em |
| H2 (section) | Inter | 26px | 700 | -0.02em |
| H3 (card titles) | Inter | 18-19px | 700 | — |
| Body | Inter | 14-16px | 400 | — |
| Small/captions | Inter | 11-12px | 500 | — |

### Spacing & Layout
- Max content width: `1100px`
- Section padding: `80px 28px` (vertical, horizontal)
- Card padding: `24-28px`
- Card border radius: `14-16px`
- Button border radius: `10px`
- Tag border radius: `6px`
- Gap between cards: `20-24px`

### Interaction Patterns
- **Buttons**: Hover lifts (`translateY(-2px)`) + accent shadow (`0 10px 28px {accent}40`)
- **Cards**: Hover lifts (`translateY(-4px)`) + subtle shadow
- **Border buttons**: Hover changes border color to accent
- **Links**: Color transition on hover (muted → accent)
- **Dark mode toggle**: Sun/moon icon in nav, smooth 0.4s transition on all colors
- **Nav**: Sticky with backdrop blur (24px), border appears on scroll

### Default Theme
Dark mode is the default (`useState(true)`). Users can toggle to light mode.

---

## 4. Content Data

### Personal Info
```
Name: Saloni Kushal Saraf
Title: AI/ML Engineer · Software Developer · Data Analyst
Location: Jersey City, NJ
Citizenship: US Citizen
Phone: +1 (201) 736-4585
Email: salonisaraf307@gmail.com
LinkedIn: https://www.linkedin.com/in/salonisaraf02
GitHub: https://github.com/salonisaraf30
```

### Hero Tagline
```
Saloni Saraf builds intelligent systems that solve real problems.
```

### Hero Description
```
MS Computer Science (AI) graduate from Stevens Institute of Technology.
From orchestrating 7-agent AI pipelines to fine-tuning transformers
for low-resource NLP, I turn research ideas into production software
that teams actually use.
```

### Education
```
1. Stevens Institute of Technology
   Degree: MS Computer Science — AI Specialization
   GPA: 3.6 / 4.0
   Period: Sep 2024 – May 2026
   Coursework: ML Foundations, AI, NLP, Deep Learning, Agile

2. K.J. Somaiya College of Engineering
   Degree: BTech Information Technology — Honors in AI
   CGPA: 9.41
   Period: Aug 2020 – Jun 2024
   Coursework: DSA, OS, DBMS, Cloud Computing, DevOps
```

### Work Experience

#### Panasonic Connect North America
- **Role**: Software Engineer Intern — Automation, Validation & Systems Engineering
- **Location**: New Jersey, USA
- **Period**: Mar 2025 – May 2026
- **Role Focus**: Partnered with cross-functional teams to build internal automation tooling, maintain production applications, and expand validation coverage across Toughbook platforms.
- **Highlights**:
  - Built Django + Salesforce API platform automating sales/inventory workflows, reducing manual reporting by 80%
  - Designed Power BI dashboards + Power Automate pipelines, cutting reporting effort by 60%
  - Maintained production C# application — modular BIOS/EC/WWAN packaging across 3+ platforms
  - Expanded test coverage across 10+ hardware components (SIM, GNSS, RFID, barcode scanners)
  - Authored 15+ validation checklists, runbooks, and KB articles for Tier 3 teams
- **Tags**: Python, Django, C#, Power BI, Salesforce API, PowerShell, Agile

#### Baoiam Innovations Pvt. Ltd.
- **Role**: Website Developer Intern — Frontend Development & SEO
- **Location**: Mumbai, India
- **Period**: Oct 2021 – Feb 2022
- **Role Focus**: Led frontend redesign and SEO optimization while managing a team of developer interns.
- **Highlights**:
  - Redesigned website — 20% traffic increase, 30% load time improvement
  - Implemented SEO best practices, boosting search rankings by 15%
  - Led team of 10 developer interns to 100% project completion
- **Tags**: HTML/CSS, JavaScript, SEO, Team Leadership

### Projects

#### CompetitorPulse — Agentic AI Competitive Intelligence Platform
- **Tagline**: Agentic AI competitive intelligence platform
- **Description**: Production multi-agent system using 7 coordinated AI agents to autonomously generate strategic insights, weekly digests, and competitor signal analysis.
- **Impact**: 90% reduction in manual tracking
- **Details**:
  - Architected agent orchestration layer with shared context management using NVIDIA Nemotron + Claude API
  - Built full-stack platform: Next.js 14, TypeScript, React, Supabase, PostgreSQL, Vercel serverless
  - Automated ingestion pipeline: Node.js, Cheerio, HTML diffing, Vercel Cron Jobs (6-hour intervals)
- **Tags**: Multi-Agent AI, Next.js, Claude API, Supabase, TypeScript
- **Link**: null
- **Accent**: Rose (#D4507A / #E8708F)
- **Animation type**: Agent network with signal pulses

#### Neural Machine Translation — Turkish–English NMT
- **Tagline**: Turkish–English NMT with morphological features
- **Description**: Transformer-based NMT research achieving 78.80 chrF score, demonstrating transfer learning outweighs explicit morphological feature engineering.
- **Impact**: +2.1 BLEU gain via fine-tuning
- **Details**:
  - Fine-tuned MarianMT across 2K–12.8K data regimes, validated via bootstrap resampling
  - Managed 16,000-sentence parallel corpus with VNLP morphological annotations
  - Statistically significant results (p < 0.01) through controlled experimental design
- **Tags**: HuggingFace, BART, MarianMT, NLP, Fine-Tuning
- **Link**: null
- **Accent**: Violet (#7C4DFF / #9B7AFF)
- **Animation type**: Text morphing Turkish → English

#### Kanban Krusaders — Voice Health Assistant
- **Tagline**: Voice health assistant for senior citizens
- **Description**: GenAI-powered conversational health assistant using Microsoft Phi-1.5 LLM with voice interface for context-aware health conversations.
- **Impact**: 30% health log accuracy improvement
- **Details**:
  - React.js voice interface with end-to-end GenAI integration — voice input to LLM inference to structured output
  - Led team of 5 using Agile/Scrum (Jira, Git, code reviews) across full delivery lifecycle
  - Unit testing with Python Unittest for code quality assurance
- **Tags**: React.js, Phi-1.5 LLM, GenAI, Agile/Scrum, Voice UI
- **Link**: https://drive.google.com/file/d/1OvhSffI2DfLhPaf3mH7zeIamasu2KSyT/view
- **Accent**: Copper (#D85A30 / #E87850)
- **Animation type**: Voice waveform → LLM → health metrics

#### Arrhythmia Classification — LSTM & HRV Analysis
- **Tagline**: LSTM & HRV analysis for ECG signals
- **Description**: Deep learning pipeline for ECG signal classification with hyperparameter optimization, outperforming conventional ML baselines.
- **Impact**: 90% classification accuracy
- **Details**:
  - Preprocessed ECG signals with Pandas/NumPy, 10+ key features extracted
  - Keras Tuner optimization for learning rates, dropout, batch sizes — 15% training time reduction
  - Benchmarked against conventional ML, demonstrating 15% accuracy improvement
- **Tags**: TensorFlow, LSTM, Keras Tuner, Pandas, NumPy
- **Link**: https://github.com/salonisaraf30/Arryhthmia-classification-using-LSTM-and-HRV-analysis
- **Accent**: Teal (#1D9E75 / #5DCAA5)
- **Animation type**: ECG heartbeat trace with classification label

### Impact Metrics (for Stats section)
| Value | Label | Icon |
|-------|-------|------|
| 80% | Manual reporting reduced | Zap |
| 90% | Competitor tracking automated | Target |
| 7 | AI agents orchestrated | Cpu |
| 90% | ECG classification accuracy | Activity |
| 78.80 | chrF score in NMT | BarChart3 |
| 15+ | Internal assets authored | Layers |

### Domain Focus Areas
1. **AI/ML Engineering**: Multi-agent LLM pipelines, transformer fine-tuning, RAG systems, and deep learning for real-world applications — from NLP research to production AI tools.
   - Proof: Built 7-agent orchestration system
   - Proof: Fine-tuned MarianMT across data regimes
   - Proof: LSTM-based ECG classification at 90% accuracy

2. **Software Development**: Full-stack product delivery with React, Django, C#, and TypeScript — internal tooling, automation platforms, and production systems with Agile practices.
   - Proof: Django + Salesforce API automation platform
   - Proof: Production C# application maintenance
   - Proof: Full SDLC ownership from requirements to deploy

3. **Data Analysis**: Turning messy data into decisions with Power BI dashboards, automated reporting pipelines, and ML-driven insights across structured and unstructured datasets.
   - Proof: Power BI dashboards cutting effort by 60%
   - Proof: Power Automate report distribution
   - Proof: ECG signal preprocessing and feature extraction

### Skills
1. **AI & Machine Learning**: LLM APIs (Claude, OpenAI, Bedrock), Multi-Agent Systems, RAG Pipelines, Transformers / BERT / MarianMT, LSTM / RNN, Fine-Tuning & Transfer Learning, NLP, Prompt Engineering, HuggingFace, TensorFlow, PyTorch, Scikit-Learn
2. **Languages**: Python, TypeScript, JavaScript (ES6+), C#, SQL, HTML / CSS, PowerShell
3. **Cloud & Infrastructure**: AWS (S3, Lambda, Bedrock), Azure, Google Cloud, Vercel Serverless, Docker, REST APIs
4. **Data & Analytics**: Power BI, Power Automate, PostgreSQL, MySQL, Supabase, MongoDB, DynamoDB, Pandas, NumPy, Matplotlib
5. **Tools & Practices**: Git / GitHub / Bitbucket, Jira, Agile / Scrum, CI/CD, Code Reviews, Design Patterns, Postman, Visual Studio

---

## 5. Page Sections (scroll order)

1. **Navbar** — Sticky, blur backdrop, logo `<S.S />` in monospace, links: About, Experience, Projects, Demos, Skills, Contact. Dark/light toggle (sun/moon). Active section highlighted with accent underline.

2. **Hero** (#about) — Full viewport height. Left: subtitle label (mono, uppercase) "AI/ML Engineer · Software Developer · Data Analyst", H1 tagline with accent-colored keyword, description paragraph, 3 buttons (Get in touch, Resume download, View Career Map ↓), social icons (LinkedIn, GitHub, Email). Right: Photo placeholder (gradient circle with initials "SS", replaceable with actual photo later).

3. **Career Constellation** (#about-map) — See Feature 1 spec below.

4. **Impact Stats** — Grid of 6 metric cards with icons, large accent-colored numbers, muted labels.

5. **Domain Focus** — 3 cards for AI/ML, SWE, Data Analysis. Each has icon, title, description, and 3 proof-point arrows.

6. **Education** — 2 side-by-side cards with school, degree, GPA, period, coursework.

7. **Experience** (#experience) — Cards with company name, role, subtitle, period (mono), location (with MapPin icon), role focus statement (italic), bullet highlights, tech tags.

8. **Projects** (#projects) — Cards with: animated visual header (canvas/CSS animation specific to each project), title, tagline, impact badge (accent background), description, expandable details (click to toggle), tech tags, optional project link. Each card has its own accent color.

9. **Live Demos** (#demos) — Agent Orchestration Visualizer (see Feature 2), plus future demos.

10. **Skills** (#skills) — Grid of 5 category cards with icon, title, and wrapped tech tags.

11. **Contact** (#contact) — Centered. "Let's build something together" heading, email button (accent filled), LinkedIn and GitHub buttons (outlined), location/phone info.

12. **Footer** — Simple copyright line.

13. **Floating Chatbot** — Fixed bottom-right chat widget (see Feature 3).

---

## 6. Feature 1: Interactive Career Constellation

### What It Is
A canvas-based network graph showing how Saloni's education, work experience, projects, and skill domains connect. Nodes are color-coded by type, and edges show relationships. Hovering a node highlights its connections and shows a tooltip.

### Nodes
| ID | Label | Subtitle | Position (x%, y%) | Type | Radius |
|----|-------|----------|-------------------|------|--------|
| stevens | Stevens | MS CS, AI | 38%, 15% | edu | 22 |
| kjsce | KJSCE | BTech IT, AI Honors | 62%, 15% | edu | 20 |
| panasonic | Panasonic | SWE Intern | 18%, 45% | exp | 24 |
| baoiam | Baoiam | Web Dev Intern | 15%, 72% | exp | 16 |
| competitor | CompetitorPulse | Multi-Agent AI | 72%, 38% | proj | 22 |
| nmt | NMT | Transformer NLP | 85%, 55% | proj | 18 |
| kanban | Kanban | Voice + GenAI | 78%, 72% | proj | 17 |
| arrhythmia | Arrhythmia | LSTM / ECG | 60%, 82% | proj | 17 |
| aiml | AI/ML | Core focus | 50%, 48% | skill | 28 |
| swe | Full-Stack | React, Django, C# | 35%, 60% | skill | 20 |
| data | Data | Power BI, SQL | 52%, 68% | skill | 18 |

### Edges
```
stevens↔aiml, kjsce↔aiml, stevens↔competitor, stevens↔nmt,
kjsce↔arrhythmia, kjsce↔swe, panasonic↔swe, panasonic↔data,
panasonic↔aiml, baoiam↔swe, competitor↔aiml, nmt↔aiml,
kanban↔aiml, kanban↔swe, arrhythmia↔aiml, arrhythmia↔data,
aiml↔swe, aiml↔data, swe↔data
```

### Interactions
- **Hover node**: Node glows, radius expands by 4px, label becomes bold, subtitle appears, all connected edges highlight with accent color, signal pulses animate along active edges
- **Hover nothing**: All nodes at default state with muted labels
- **Tooltip**: Appears below canvas showing node label, subtitle, and list of connected nodes
- **Legend**: Below canvas showing 4 colored dots with labels (Education, Experience, Projects, Skill Cluster)

### Implementation Notes
- Use Canvas API for performance (11 nodes, 19 edges, multiple pulses)
- Responsive: use ResizeObserver on container, scale node positions proportionally
- Handle devicePixelRatio for crisp rendering on retina displays
- Edges are dashed when idle, solid when active
- Pulses are small circles (r=3) that travel along edges with fade-out

---

## 7. Feature 2: Agent Orchestration Visualizer

### What It Is
An interactive simulation of CompetitorPulse's 7-agent pipeline where visitors can run the full pipeline or step through each agent one by one. Shows a canvas with the agent network, control buttons, and a live activity log.

### Layout
Two columns:
- **Left (wider)**: Canvas showing 7 agent nodes with edges, signal pulses, and status indicators
- **Right (narrower)**: Control panel + scrollable activity log

### Agent Nodes
| ID | Label | Subtitle | Position (x%, y%) | Color | Radius |
|----|-------|----------|-------------------|-------|--------|
| orch | Orchestrator | Coordinates pipeline | 50%, 8% | #D4507A | 28 |
| scraper | Web Scraper | Fetches competitor pages | 15%, 32% | #7C4DFF | 22 |
| differ | HTML Differ | Detects page changes | 38%, 42% | #7C4DFF | 20 |
| signal | Signal Detector | Identifies key signals | 50%, 62% | #D85A30 | 22 |
| analyzer | Analyzer | Processes with Nemotron | 72%, 42% | #D85A30 | 22 |
| insight | Insight Gen | Claude API reasoning | 85%, 65% | #1D9E75 | 22 |
| digest | Digest Writer | Weekly AI summary | 50%, 88% | #1D9E75 | 24 |

### Pipeline Edges
```
orch→scraper, scraper→differ, differ→signal,
orch→analyzer, signal→analyzer, analyzer→insight,
insight→digest, signal→digest, digest→orch
```

### Pipeline Steps (sequential)
| Step | Agent | Log Message | Delay from start |
|------|-------|-------------|-----------------|
| 1 | orch | Orchestrator initialized — triggering 6-hour pipeline cycle | 0ms |
| 2 | scraper | Web Scraper activated — fetching 12 competitor pages via Node.js Fetch API | 800ms |
| 3 | differ | HTML Differ processing — comparing snapshots with Cheerio diffing engine | 1600ms |
| 4 | signal | Signal Detector found 3 new signals — pricing change, feature launch, blog post | 2600ms |
| 5 | analyzer | Analyzer reasoning via NVIDIA Nemotron — classifying signal severity and impact | 3600ms |
| 6 | insight | Insight Generator engaged Claude API — producing strategic recommendations | 4800ms |
| 7 | digest | Digest Writer compiling weekly summary — 3 signals, 2 insights, 1 alert generated | 6000ms |
| 8 | orch | Pipeline complete — results stored in Supabase, next run in 6 hours | 7200ms |

### Controls
- **"Run pipeline"** button (accent filled): Runs all 8 steps automatically with the delays above. Disabled while running.
- **"Step through"** button (outlined): Manual mode — each click advances one step. Shows "Step N/8" label.
- **"Reset"** button (outlined): Clears all state, returns to idle.

### Agent Visual States
- **Idle**: Muted border, dashed edges, no glow
- **Active** (processing): Node glows with color, border thickens, pulsing status dot, connected edges become solid with accent color, signal pulse animates along edges
- **Complete**: Green checkmark dot (top-right of node), solid colored border, stays colored

### Activity Log
- Scrollable container (220px height)
- Each log entry is a small card with: colored dot matching agent, agent label in mono, timestamp, and descriptive log message
- Auto-scrolls to newest entry
- Empty state: italic placeholder text "Click 'Run pipeline' or 'Step through' to start the simulation."

### Footer Bar
Below the visualizer, a subtle accent-tinted bar showing: "Built with: Next.js 14, TypeScript, NVIDIA Nemotron via OpenRouter, Claude API, Supabase, PostgreSQL, Vercel Cron Jobs — pipeline runs every 6 hours in production."

### Legend
Below canvas: 4 colored dots with labels — Orchestrator (rose), Data collection (violet), Analysis (copper), Generation (teal).

---

## 8. Feature 3: AI Resume Chatbot (Claude API)

### What It Is
A floating chat widget in the bottom-right corner that uses Claude API to answer recruiter questions about Saloni's background. The chatbot has her full resume embedded as context in the system prompt.

### UI Components

#### Chat Toggle Button
- Fixed position: bottom 24px, right 24px
- Round button (56px) with accent background
- Chat icon (MessageCircle from Lucide)
- Pulse animation on first load to draw attention (subtle, stops after 5 seconds)
- Click toggles the chat panel open/closed
- When chat is open, icon changes to X (close)

#### Chat Panel
- Fixed position: bottom 88px, right 24px
- Width: 380px, Height: 500px (max-height: 70vh)
- Border radius: 16px
- Card background with border
- Box shadow for elevation

**Header**:
- Accent background
- "Ask me about Saloni" title in white
- Subtitle: "AI-powered · Trained on resume data" in white/80%
- Close button (X)

**Message Area**:
- Scrollable container
- Messages alternate left (bot) and right (user)
- Bot messages: card background, left-aligned, with small "AI" avatar circle
- User messages: accent background, white text, right-aligned
- Typing indicator: 3 bouncing dots when waiting for response

**Starter Questions** (shown when no messages yet):
- "What AI/ML frameworks has Saloni used?"
- "Tell me about her Panasonic experience"
- "What projects showcase multi-agent systems?"
- "Why should I hire Saloni?"
Each is a clickable chip that sends the question.

**Input Area**:
- Text input with placeholder "Ask about my experience..."
- Send button (accent color) with arrow icon
- Disabled while waiting for response

### API Integration

#### Frontend → API Route
```typescript
// POST /api/chat
// Body: { messages: [{ role: "user", content: "..." }, ...] }
// Returns: { response: "..." }
```

#### API Route (`app/api/chat/route.ts`)
- Uses `@anthropic-ai/sdk` to call Claude
- Model: `claude-sonnet-4-6`
- Max tokens: 500
- System prompt contains full resume data (see below)
- Maintains conversation history from frontend
- Rate limiting: max 20 requests per minute per IP (simple in-memory counter)

#### System Prompt for Chatbot
```
You are an AI assistant embedded in Saloni Saraf's portfolio website.
Your job is to answer questions about Saloni's background, skills,
experience, and projects based on the resume data below. Be concise,
friendly, and professional. Keep answers under 150 words unless asked
for detail. If asked something not covered in the resume data, say
you don't have that information and suggest they reach out to Saloni
directly at salonisaraf307@gmail.com.

Never make up information. Only answer based on what's in the data below.

=== RESUME DATA ===

[Insert full contents of SaloniSaraf_Resume_final2.pdf here — the full
text from the resume including all sections: Technical Skills,
Professional Experience, Projects, Education. Also include the
additional project details from the master resume for deeper answers.]

=== END RESUME DATA ===
```

The full resume text should be stored in `lib/resume-context.ts` as a string constant and imported by the API route.

### Behavior
- Chat state persists during the session (React state), clears on page refresh
- Smooth scroll-to-bottom on new messages
- Error handling: if API fails, show "Sorry, I couldn't process that. Try again." as a bot message
- Mobile: panel goes full-width with 16px margin on each side

---

## 9. Feature 4: Live NMT Demo

### What It Is
An interactive translation demo showcasing the Turkish→English NMT research. Visitors can select from pre-computed sentence pairs and see the translation with BLEU/chrF scores and a visual breakdown of the transformer pipeline.

### Layout
Section with:
- Left: Input/output translation panel
- Right: Model performance metrics

### Pre-computed Translation Examples
| Turkish | English (Model Output) | BLEU | chrF |
|---------|----------------------|------|------|
| Merhaba, benim adım Saloni. | Hello, my name is Saloni. | 92.4 | 95.1 |
| Bugün hava çok güzel. | The weather is very nice today. | 78.3 | 84.7 |
| Yapay zeka geleceğin teknolojisidir. | Artificial intelligence is the technology of the future. | 71.2 | 79.8 |
| Makine öğrenmesi çok ilginç bir alan. | Machine learning is a very interesting field. | 68.5 | 76.2 |
| İstanbul dünyanın en güzel şehridir. | Istanbul is the most beautiful city in the world. | 65.8 | 74.1 |
| Türk mutfağı dünyaca ünlüdür. | Turkish cuisine is world famous. | 73.9 | 81.3 |

### UI Components

**Sentence Selector**: Clickable chips/pills for each Turkish sentence. Active sentence highlighted with accent border.

**Translation Display**: Two panels side by side:
- Left: Turkish input (with "TR" label in mono)
- Arrow between them (animated)
- Right: English output (accent-colored text, "EN" label)

**Pipeline Visualization**: Below the translation, a horizontal flow showing:
```
Input → Tokenizer → MarianMT Encoder → Decoder → Detokenizer → Output
```
Each step lights up sequentially (with a short delay) when a new sentence is selected, simulating the inference pipeline.

**Performance Dashboard**: Small grid showing:
- BLEU score for current sentence
- chrF score for current sentence
- Overall model stats: "68.66 BLEU / 78.80 chrF on full test set"
- Data regime: "12.8K training pairs"
- Key finding: "Direct TR→EN fine-tuning outperformed gloss-augmented input (p < 0.01)"

**Model Info Card**: Small card showing:
- Base model: MarianMT (opus-mt-tr-en)
- Architecture: Transformer (encoder-decoder)
- Training: Fine-tuned on 16,000 parallel sentences
- Framework: HuggingFace Transformers

### Implementation Notes
- All translations are pre-computed (no model inference on the client)
- Sentence selection triggers a brief animation simulating processing
- Use Framer Motion for entrance animations on the pipeline steps
- The pipeline visualization uses colored blocks that light up in sequence

---

## 10. Feature 5: GitHub Activity Dashboard

### What It Is
A live dashboard pulling data from Saloni's GitHub profile showing repositories, language breakdown, and recent activity.

### API Integration

#### API Route (`app/api/github/route.ts`)
- Fetches from GitHub REST API: `https://api.github.com/users/salonisaraf30/repos?sort=updated&per_page=30`
- Also fetches: `https://api.github.com/users/salonisaraf30` for profile data
- Caches results in-memory for 1 hour (avoid rate limits)
- No auth token required for public repos (but include GITHUB_TOKEN env var if available for higher rate limits)

#### Data to Display

**Profile Stats Row**:
- Public repos count
- Total stars across repos
- Most used language
- Account age / member since

**Language Breakdown** (pie/donut chart):
- Aggregate language bytes across all repos using GitHub's language API
- Display as a donut chart with the Electric Rose palette extended colors
- Show top 6 languages with percentages

**Repository Cards** (top 6 most recently updated):
- Repo name (linked)
- Description (truncated to 100 chars)
- Primary language (colored dot)
- Stars count
- Last updated (relative time: "2 days ago")
- Fork count if > 0

**Contribution Activity** (simplified):
- Show a simple "recent activity" list of last 5 push events
- Each shows: repo name, "pushed N commits", relative timestamp

### UI Layout
- Section title: "GitHub activity" with a "Live" badge (green dot + "Live" text)
- Profile stats as a row of metric cards
- Language chart + repo grid side by side on desktop, stacked on mobile
- Refresh button that re-fetches data

### Implementation Notes
- Use Canvas API or a simple SVG donut chart for the language breakdown
- Handle loading state with skeleton placeholders
- Handle error state gracefully (show "GitHub data unavailable" with retry button)
- All rendering happens client-side after fetching from the Next.js API route

---

## 11. Environment Variables

Create `.env.local` (not committed to git):

```bash
# Claude API for resume chatbot
ANTHROPIC_API_KEY=sk-ant-...

# GitHub API (optional, increases rate limit from 60 to 5000 req/hr)
GITHUB_TOKEN=ghp_...

# Optional: Analytics
# VERCEL_ANALYTICS_ID=...
```

Add to `.env.example` (committed, no values):
```bash
ANTHROPIC_API_KEY=
GITHUB_TOKEN=
```

---

## 12. Deployment (Vercel)

### Vercel Configuration
- Framework: Next.js (auto-detected)
- Build command: `next build`
- Output directory: `.next`
- Node.js version: 20.x
- Environment variables: Set ANTHROPIC_API_KEY and GITHUB_TOKEN in Vercel dashboard

### `next.config.ts`
```typescript
const nextConfig = {
  images: {
    domains: ['avatars.githubusercontent.com'],
  },
};
export default nextConfig;
```

### Custom Domain
- User will configure custom domain in Vercel dashboard after initial deployment

### Performance Targets
- Lighthouse score > 90 on all categories
- First Contentful Paint < 1.5s
- Cumulative Layout Shift < 0.1

---

## 13. Implementation Order

Execute these steps in order. Each step should result in a working, deployable state.

### Step 1: Project Setup
- Initialize Next.js 14 with TypeScript, Tailwind, App Router
- Install all dependencies
- Set up design tokens in globals.css
- Create ThemeProvider with dark/light mode toggle
- Create basic layout.tsx with metadata, fonts

### Step 2: Core Sections
- Navbar with scroll detection, section links, theme toggle
- Hero section with CTAs and photo placeholder
- Education cards
- Experience section with role cards
- Skills grid
- Contact section
- Footer

### Step 3: Career Constellation
- Build canvas-based network visualization
- Add hover interactions and tooltips
- Add legend

### Step 4: Impact Stats + Domain Focus
- Stats grid with metric cards
- Domain focus cards with proof points

### Step 5: Project Cards with Animations
- Build 4 project cards with expandable details
- Add canvas/CSS animations for each project header:
  - CompetitorPulse: agent network with pulses
  - NMT: text morphing Turkish → English
  - Kanban: voice waveform → LLM → health data
  - Arrhythmia: ECG heartbeat trace

### Step 6: Agent Orchestration Visualizer
- Build canvas visualization with 7 agents
- Implement pipeline simulation logic
- Add control panel and activity log
- Add built-with footer bar

### Step 7: AI Resume Chatbot
- Create API route with Claude integration
- Build floating chat widget
- Add starter questions
- Test with various recruiter questions

### Step 8: Live NMT Demo
- Build sentence selector UI
- Create translation display with pipeline animation
- Add performance metrics dashboard

### Step 9: GitHub Activity Dashboard
- Create API route with caching
- Build language donut chart
- Build repo cards grid
- Add profile stats

### Step 10: Polish & Deploy
- Add Framer Motion scroll animations (fade-in on scroll for each section)
- Test dark/light mode thoroughly
- Test responsive design (mobile, tablet, desktop)
- Optimize images and bundle size
- Deploy to Vercel
- Test all API integrations in production

---

## Appendix: Resume Download

The file `public/SaloniSaraf_Resume.pdf` should be the `SaloniSaraf_Resume_final2.pdf` resume. The download button in the Hero links to `/SaloniSaraf_Resume.pdf` with `download` attribute.

---

## Appendix: SEO & Metadata

```typescript
// app/layout.tsx metadata
export const metadata = {
  title: "Saloni Saraf | AI/ML Engineer | Portfolio",
  description: "MS Computer Science (AI) graduate from Stevens. Building multi-agent LLM pipelines, fine-tuning transformers, and shipping AI-powered production tools.",
  openGraph: {
    title: "Saloni Saraf | AI/ML Engineer",
    description: "Portfolio showcasing AI/ML engineering, software development, and data analysis.",
    url: "https://salonisaraf.com", // Update with actual domain
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saloni Saraf | AI/ML Engineer",
    description: "Multi-agent systems, transformer fine-tuning, production AI tools.",
  },
  robots: "index, follow",
};
```

---

**End of specification. This document contains everything needed to build the complete portfolio from scratch using Claude Code.**
