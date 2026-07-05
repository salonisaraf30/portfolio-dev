# Portfolio Project — Handoff Context (2026-07-03)

Context dump for continuing work on Saloni Saraf's portfolio site in a new session/model.

## Project

- **Location:** `C:\Users\salon\OneDrive\Desktop\portfolio\portfolio-dev\` — Next.js app is `saloni-portfolio/`
- **Spec:** `portfolio-dev/portfolio-spec.md` (full design/content spec, 5 key features, Section 13 has 10-step build order)
- **Purpose:** Job-hunting portfolio for MS CS (AI) grad targeting AI/ML Engineer, SWE, Data Analyst roles
- **Tech:** Next.js 14, TypeScript, Tailwind CSS, Framer Motion, Canvas API, Claude API, GitHub REST API, Vercel
- **Design system:** "Electric Rose" IDE-themed aesthetic — dark mode default, rose/pink accent (#D4507A light / #E8708F dark), CSS Grid IDE shell (sidebar file tree, tab bar, status bar, breadcrumbs), Fraunces italic headings + DM Mono chrome, Inter body font

## Git status

Repo: `portfolio-dev` (git). 3 commits so far:
1. `Initial commit`
2. `feat: build IDE-themed portfolio with AI chatbot and live demos` — full IDE shell, chatbot, GitHub dashboard, NMT demo, agent visualizer, Career Constellation canvas, project cards
3. `feat: add profile photo, AI skills to sidebar` — real photo replacing initials placeholder, added LangChain/HuggingFace/RAG-VectorDBs/Prompt Engineering to sidebar skills

**Currently uncommitted changes (working tree, not yet committed):**
- **Removed** `components/sections/CareerConstellation.tsx` (canvas network visualization) entirely
- **Added** `components/sections/Terminal.tsx` — new interactive terminal component, placed as a "capstone easter egg" section (`id="terminal"`, comment `terminal.sh — try it yourself`) right before the Contact section
- `app/page.tsx` reordered sections: Experience now comes before Education (was after); Impact Stats moved to right before Projects (was right after the now-deleted career map); Education section background swapped to `--accent-lighter`
- Minor edits to `globals.css`, `IDELayout.tsx`, `AgentDemo.tsx`, `Hero.tsx`, `lib/data.ts`, `lib/resume-context.ts`, `.gitignore`
- Untracked: `portfolio-spec.md` (top-level, not yet added), `website photo.jpeg`

**These changes have NOT been committed yet.** Run `git status` / `git diff` to review before committing.

## Current file structure

**`app/`**: `layout.tsx`, `page.tsx`, `globals.css`, `error.tsx`, `not-found.tsx`, `api/chat/route.ts` (Claude API chatbot backend), `api/github/route.ts` (GitHub REST proxy)

**`components/layout/`**: `IDELayout.tsx`, `Navbar.tsx`, `Footer.tsx`, `ThemeProvider.tsx`

**`components/sections/`**: `Hero.tsx`, `Experience.tsx`, `Education.tsx`, `DomainFocus.tsx`, `ImpactStats.tsx`, `Projects.tsx`, `Skills.tsx`, `Contact.tsx`, `GitHubDashboard.tsx`, `NmtDemo.tsx`, `AgentDemo.tsx`, `Terminal.tsx` (new, uncommitted)

**`components/features/`**: `ChatBot.tsx`

**`components/ui/`**: `SectionLabel.tsx`, `SocialIcons.tsx`, `Tag.tsx`

**`lib/`**: `data.ts` (content/data source), `resume-context.ts` (context fed to chatbot)

## 5 key features (from spec)

1. ~~Career Constellation (canvas network)~~ — **removed from current working tree**, replaced by Terminal easter egg
2. Agent Orchestration Visualizer (`AgentDemo.tsx`)
3. AI Resume Chatbot via Claude API (`ChatBot.tsx` + `api/chat/route.ts` + `resume-context.ts`)
4. Live NMT Demo (`NmtDemo.tsx`)
5. GitHub Activity Dashboard (`GitHubDashboard.tsx` + `api/github/route.ts`)

## Open items / likely next steps

- Decide whether to commit the Career Constellation removal + Terminal addition + section reorder as a real commit, or if it's still WIP
- `portfolio-spec.md` sitting untracked at top level — confirm if it should be added to git or is intentionally excluded
- Review `website photo.jpeg` — appears to be a full-size screenshot/photo sitting in `saloni-portfolio/`, not `public/` — check if that's intentional or should be moved/removed
- No indication of deployment status beyond `.vercel/` folder existing (Vercel project is linked, but check latest deploy state)
