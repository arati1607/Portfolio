Arati Jadhavar — AI Engineer Portfolio
A modern, responsive personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS, showcasing my work as an AI Engineer | Generative AI & LLM Specialist specializing in privacy-safe local RAG pipelines, Hybrid Search, Cross-Encoder re-ranking, automated RAG evaluation, and FastAPI services.
Features
Interactive Hybrid RAG Blueprint: A clickable 6-stage architecture diagram in the hero (Ingestion → Layout Chunking → Hybrid Search → Re-ranking → Local Inference → Evaluation) detailing each stage of the pipeline.
Light / Dark Theme Toggle: Dual-theme editorial design with preference persisted in localStorage and smooth transitions.
Professional Summary & Contact Directory: Full overview alongside one-click copy-to-clipboard actions for email and phone, plus direct links to LinkedIn and GitHub.
Searchable Technical Skills Matrix: Interactive domain tabs (All Domains, GenAI & RAG, LLMs & Evaluation, Python & Data, Testing & Tools) paired with live keyword filtering.
Professional Experience: Structured timeline covering roles at Infosys and Agiliad Technologies with expandable/collapsible deliverable lists.
AI Engineering Projects & Walkthrough Modals: Custom architectural SVG schematics and interactive step-through modals for:
Local Hybrid RAG & Automated Evaluation System (including FastAPI /ingest and /ask endpoint overview)
Structured Document Intelligence & JSON Extraction Pipeline
Education & Credentials: B.Tech. in Computer Science Engineering (SPPU, 2022), certifications, and the Innovation Excellence Award at Infosys.
Embedded Resume PDF Viewer: In-page PDF preview modal with direct download support.
Accessible & Responsive: Smooth framer-motion animations honoring prefers-reduced-motion, keyboard-accessible modals (ESC to close), and mobile navigation drawer.
Tech Stack
Framework: React 19 + TypeScript
Build Tool: Vite 8
Styling: Tailwind CSS v4 (Bricolage Grotesque, Fraunces, DM Sans, JetBrains Mono)
Animations: Framer Motion
Icons: Lucide React
Project Structure
Text
├── public/
│   └── assets/aistudio/
│       └── Resume__9__26675635.pdf
├── src/
│   ├── components/
│   │   ├── ExperienceSection.tsx
│   │   ├── Header.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectSchematic.tsx
│   │   ├── RagHeroVisual.tsx
│   │   ├── ResumeModal.tsx
│   │   └── SkillsSection.tsx
│   ├── data/
│   │   └── resumeData.ts        # All portfolio content, links, and resume data
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
Getting Started
Prerequisites
Node.js (v18 or higher recommended)
npm
Run Locally
Bash
git clone https://github.com/arati1607/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME
npm install
npm run dev
Open http://localhost:3000 in your browser.
Available Scripts
Command	Description
npm run dev	Starts the Vite dev server on port 3000
npm run build	Builds the production bundle into dist/
npm run preview	Previews the production build locally
npm run lint	Runs TypeScript type checking (tsc --noEmit)
Customization
All text, skills, experience entries, project walkthroughs, education details, certifications, and contact links are centralized in src/data/resumeData.ts.
To update the downloadable PDF resume:
Replace the file inside public/assets/aistudio/.
Update RESUME_PDF_PATH in src/data/resumeData.ts.
Deployment
Vercel or Netlify (Recommended)
Push this repository to GitHub.
Import the repository on Vercel or Netlify.
Keep the detected Vite defaults:
Build Command: npm run build
Output Directory: dist
Both hosts serve the app from the root path /, so the embedded resume PDF works automatically with no extra configuration.
GitHub Pages Note
If deploying to a GitHub Pages project URL (https://<username>.github.io/<repo-name>/), set base: '/<repo-name>/' in vite.config.ts and update RESUME_PDF_PATH in src/data/resumeData.ts so it includes the repository base path.
Contact
Name: Arati Jadhavar
Location: Pune, Maharashtra, India
Email: aratijadhavar07@gmail.com
LinkedIn: linkedin.com/in/aratijadhavar
GitHub: github.com/arati1607
