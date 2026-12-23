<div align="center">

# Arati Jadhavar

### AI Engineer · Generative AI & LLM Specialist

Building privacy-safe local LLM applications, Hybrid RAG pipelines, and reliable FastAPI services.

<p>
  <a href="https://linkedin.com/in/aratijadhavar"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/arati1607"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="mailto:aratijadhavar07@gmail.com"><img src="https://img.shields.io/badge/Email-1D4ED8?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

</div>

---

## Overview

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** to showcase my experience across **Generative AI**, **Local LLMs**, **Retrieval-Augmented Generation (RAG)**, **automated evaluation**, and **production Python APIs**.

## Key Features

| Feature | Description |
| :--- | :--- |
| **Interactive Hybrid RAG Blueprint** | Clickable 6-stage architecture diagram in the hero (`Ingestion` → `Layout Chunking` → `Hybrid Search` → `Re-ranking` → `Local Inference` → `Evaluation`). |
| **Light & Dark Theme** | Clean dual-theme design with automatic preference persistence in `localStorage`. |
| **Searchable Skills Matrix** | Interactive domain filter tabs (`GenAI & RAG`, `LLMs & Evaluation`, `Python & Data`, `Testing & Tools`) with live keyword search. |
| **Professional Experience** | Structured roles at **Infosys** and **Agiliad Technologies** with expandable deliverable highlights. |
| **AI Project Walkthroughs** | Custom SVG schematics and step-through modals for *Local Hybrid RAG & Automated Evaluation System* and *Structured Document Intelligence & JSON Extraction Pipeline*. |
| **Credentials & Resume Viewer** | Education (B.Tech. CSE, SPPU 2022), certifications, Infosys Innovation Excellence Award, plus an embedded PDF viewer and download button. |

## Featured Pipeline Flow

```mermaid
flowchart LR
    A[PDF Ingestion] --> B[Layout Chunking]
    B --> C[Dense Vector + BM25]
    C --> D[Cross-Encoder Re-rank]
    D --> E[Ollama Llama 3.2]
    E --> F[RAGAS & TruLens]
```

## Project Structure

```text
Portfolio/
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
```

## Run Locally

```bash
git clone https://github.com/arati1607/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open **`http://localhost:3000`** in your browser.

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Start the local Vite dev server on port `3000` |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |

## Customization

All text, skills, roles, projects, education, certifications, and links live in **`src/data/resumeData.ts`**.

To update your resume PDF:
1. Replace the PDF inside `public/assets/aistudio/`.
2. Update `RESUME_PDF_PATH` in `src/data/resumeData.ts`.

## Deployment

### Vercel or Netlify (Recommended)

1. Import **`arati1607/Portfolio`** on [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).
2. Keep the default **Vite** settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

*(The embedded resume PDF works automatically on Vercel and Netlify with no extra config.)*

### GitHub Pages Note

If hosting under `https://arati1607.github.io/Portfolio/`, add `base: '/Portfolio/'` in `vite.config.ts` and prefix `RESUME_PDF_PATH` in `src/data/resumeData.ts` with `/Portfolio`.

## Contact

- **Location:** Pune, Maharashtra, India
- **Email:** [aratijadhavar07@gmail.com](mailto:aratijadhavar07@gmail.com)
- **LinkedIn:** [linkedin.com/in/aratijadhavar](https://linkedin.com/in/aratijadhavar)
- **GitHub:** [github.com/arati1607](https://github.com/arati1607)
