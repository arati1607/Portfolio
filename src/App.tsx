import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Moon,
  Sun,
} from 'lucide-react';
import {
  CREDENTIALS,
  EDUCATION,
  HERO_METRICS,
  MARQUEE_ITEMS,
  PROFILE,
  PROJECTS,
  RESUME_PDF_PATH,
  type ProjectItem,
} from './data/resumeData';
import { Header } from './components/Header';
import { RagHeroVisual } from './components/RagHeroVisual';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectSchematic } from './components/ProjectSchematic';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('arati_portfolio_theme') === 'dark';
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      window.localStorage.setItem('arati_portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('arati_portfolio_theme', 'light');
    }
  }, [darkMode]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#F8F9FA] text-[#111318] transition-colors duration-200 dark:bg-[#090A0F] dark:text-[#F3F4F6]">
        <Header onOpenResume={() => setResumeOpen(true)} />

        <main>
          {/* Split-Screen Editorial Hero */}
          <section className="relative overflow-hidden arch-grid-light dark:arch-grid-dark">
            <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-12 lg:px-8 lg:pb-20 lg:pt-16">
              {/* Quiet hero utility line: location + theme switcher (keeps header strictly 3-zone) */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                <div className="flex flex-wrap items-center gap-2">
                  <span>{PROFILE.title}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.specialty}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROFILE.location}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setDarkMode((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E2E5EB] bg-white/80 px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:bg-white dark:border-[#1E222D] dark:bg-[#111521] dark:text-[#F3F4F6] dark:hover:bg-[#1A2030] cursor-pointer whitespace-nowrap shrink-0"
                  aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
                >
                  {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  {darkMode ? 'Light mode' : 'Dark mode'}
                </button>
              </div>

              {/* 2-Column Hero Split with matching vertical heights */}
              <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Typographic Column */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-center lg:col-span-6"
                >
                  <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.35rem)] font-bold leading-[1.03] tracking-tight text-[#111318] dark:text-white">
                    Arati Jadhavar
                  </h1>

                  <p className="mt-4 font-serif text-2xl italic leading-snug text-[#1D4ED8] sm:text-[1.75rem] dark:text-[#60A5FA]">
                    Building privacy-safe LLM &amp; retrieval systems that stay grounded in truth.
                  </p>

                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
                    AI Engineer specializing in Python, Generative AI, Local LLMs via Ollama,
                    Hybrid Search (dense vectors + BM25), Cross-Encoder re-ranking, automated RAG
                    evaluation with RAGAS &amp; TruLens, and asynchronous FastAPI services.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6] dark:focus-visible:ring-offset-[#090A0F] whitespace-nowrap shrink-0"
                    >
                      Explore Projects
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <a
                      href={RESUME_PDF_PATH}
                      download="Arati_Jadhavar_Resume.pdf"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 py-3 text-sm font-medium text-[#111318] transition-colors hover:border-[#111318] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#2A3040] dark:bg-[#111521] dark:text-[#F3F4F6] dark:hover:border-[#60A5FA] whitespace-nowrap shrink-0"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                  </div>

                  {/* Direct contact links row */}
                  <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E2E5EB] pt-6 text-xs text-[#4B5563] dark:border-[#1E222D] dark:text-[#9CA3AF]">
                    <a
                      href={PROFILE.linkedinHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                    >
                      LinkedIn
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={PROFILE.githubHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={PROFILE.emailHref}
                      className="transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </motion.div>

                {/* Right Interactive Architectural Showcase */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6"
                >
                  <RagHeroVisual />
                </motion.div>
              </div>

              {/* Full-width resume metrics row below the hero split */}
              <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#E2E5EB] pt-8 md:grid-cols-4 dark:border-[#1E222D]">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.value}>
                    <p className="font-display text-2xl font-bold tracking-tight text-[#111318] tabular-nums sm:text-3xl dark:text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[#4B5563] dark:text-[#9CA3AF]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Subtle Marquee Ribbon Divider */}
          <div
            aria-hidden="true"
            className="overflow-hidden border-y border-[#E2E5EB] bg-white py-3.5 dark:border-[#1E222D] dark:bg-[#0D1017]"
          >
            <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-[#4B5563] dark:text-[#9CA3AF]">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                  <span>{item}</span>
                  <span className="text-[#1D4ED8] dark:text-[#60A5FA]">·</span>
                </span>
              ))}
            </div>
          </div>

          {/* Section 01: Professional Summary & Contact Directory */}
          <section id="summary" className="py-20 lg:py-24">
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7"
                >
                  <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                    01. Professional Summary
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl dark:text-white">
                    Engineering reliable, local-first Generative AI pipelines
                  </h2>
                  <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[#374151] dark:text-[#CBD5E1]">
                    {PROFILE.summary}
                  </p>
                </motion.div>

                {/* Contact & Profile Directory */}
                <motion.aside
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-5"
                >
                  <div className="rounded-2xl border border-[#E2E5EB] bg-white p-6 sm:p-8 dark:border-[#1E222D] dark:bg-[#0F1219]">
                    <h3 className="font-display text-base font-semibold text-[#111318] dark:text-white">
                      Contact &amp; Profiles
                    </h3>

                    <dl className="mt-5 divide-y divide-[#ECEFF3] text-sm dark:divide-[#1E222D]">
                      <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Location</dt>
                        <dd className="font-medium text-[#111318] dark:text-[#F3F4F6]">
                          {PROFILE.location}
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Email</dt>
                        <dd className="flex items-center gap-2 min-w-0">
                          <a
                            href={PROFILE.emailHref}
                            className="truncate font-medium text-[#111318] hover:text-[#1D4ED8] dark:text-[#F3F4F6] dark:hover:text-[#60A5FA]"
                          >
                            {PROFILE.email}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(PROFILE.email, 'email')}
                            aria-label="Copy email address"
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[#6B7280] transition-colors hover:bg-black/5 hover:text-[#111318] dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                          >
                            {copiedField === 'email' ? (
                              <Check className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Phone</dt>
                        <dd className="flex items-center gap-2">
                          <a
                            href={PROFILE.phoneHref}
                            className="font-mono text-xs font-medium text-[#111318] tabular-nums hover:text-[#1D4ED8] dark:text-[#F3F4F6] dark:hover:text-[#60A5FA]"
                          >
                            {PROFILE.phone}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(PROFILE.phone, 'phone')}
                            aria-label="Copy phone number"
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[#6B7280] transition-colors hover:bg-black/5 hover:text-[#111318] dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                          >
                            {copiedField === 'phone' ? (
                              <Check className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">LinkedIn</dt>
                        <dd>
                          <a
                            href={PROFILE.linkedinHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                          >
                            {PROFILE.linkedinLabel}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">GitHub</dt>
                        <dd>
                          <a
                            href={PROFILE.githubHref}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA]"
                          >
                            {PROFILE.githubLabel}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </motion.aside>
              </div>
            </div>
          </section>

          {/* Section 02: Technical Skills */}
          <SkillsSection />

          {/* Section 03: Professional Experience */}
          <ExperienceSection />

          {/* Section 04: AI Engineering Projects */}
          <section
            id="projects"
            className="border-t border-[#E2E5EB] py-20 lg:py-24 dark:border-[#1E222D]"
          >
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                    04. AI Engineering Projects
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl dark:text-white">
                    Featured architectures &amp; interactive walkthroughs
                  </h2>
                </div>
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  Select any project to step through its execution flow
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
                {PROJECTS.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.38,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E5EB] bg-white p-6 transition-colors duration-200 hover:border-[#1D4ED8]/50 sm:p-8 dark:border-[#1E222D] dark:bg-[#0F1219] dark:hover:border-[#60A5FA]/50"
                  >
                    <ProjectSchematic type={project.schematicType} />

                    <div className="mt-6 flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]">
                        Project {project.index}
                      </span>
                      <span className="font-mono text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                        {project.stack.length} core tools
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111318] dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-mono text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                      {project.stack.join(' · ')}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#ECEFF3] pt-5 text-sm leading-relaxed text-[#374151] dark:border-[#1E222D] dark:text-[#CBD5E1]">
                      {project.highlights.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex gap-3">
                          <span className="mt-1 font-mono text-[11px] text-[#6B7280] tabular-nums shrink-0 dark:text-[#60A5FA]">
                            0{bulletIdx + 1}
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex w-full items-center justify-between rounded-lg border border-[#E2E5EB] bg-[#F8F9FA] px-4 py-3 text-sm font-medium text-[#111318] transition-colors hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#1E222D] dark:bg-[#141824] dark:text-white dark:hover:border-[#60A5FA] dark:hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        <span>Inspect pipeline walkthrough</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 05: Education & Certifications / Achievements */}
          <section
            id="credentials"
            className="border-t border-[#E2E5EB] py-20 lg:py-24 dark:border-[#1E222D]"
          >
            <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  05. Education &amp; Credentials
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl dark:text-white">
                  Academic foundation, certifications &amp; recognition
                </h2>
              </div>

              <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                {/* Education Column */}
                <motion.article
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E5EB] bg-white p-6 sm:p-8 lg:col-span-5 dark:border-[#1E222D] dark:bg-[#0F1219]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#E2E5EB] pb-4 dark:border-[#1E222D]">
                      <span className="text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF]">
                        Education
                      </span>
                      <GraduationCap
                        className="h-5 w-5 text-[#1D4ED8] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold leading-snug tracking-tight text-[#111318] dark:text-white">
                      {EDUCATION.degree}
                    </h3>
                    <p className="mt-3 font-serif text-lg italic text-[#374151] dark:text-[#D1D5DB]">
                      {EDUCATION.institution}
                    </p>
                  </div>

                  <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#ECEFF3] pt-5 dark:border-[#1E222D]">
                    <div>
                      <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Graduated</dt>
                      <dd className="mt-1 font-mono text-sm font-medium text-[#111318] tabular-nums dark:text-white">
                        {EDUCATION.graduated}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Location</dt>
                      <dd className="mt-1 text-sm font-medium text-[#111318] dark:text-white">
                        {EDUCATION.location}
                      </dd>
                    </div>
                  </dl>
                </motion.article>

                {/* Certifications & Achievements Column */}
                <motion.article
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-2xl border border-[#E2E5EB] bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#1E222D] dark:bg-[#0F1219]"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-[#E2E5EB] pb-4 dark:border-[#1E222D]">
                    <span className="text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF]">
                      Certifications &amp; Professional Achievements
                    </span>
                    <Award
                      className="h-5 w-5 text-[#1D4ED8] dark:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-2 divide-y divide-[#ECEFF3] dark:divide-[#1E222D]">
                    {CREDENTIALS.map((cred) => (
                      <div key={cred.index} className="flex gap-4 py-6 last:pb-2">
                        <span className="mt-1 font-mono text-xs text-[#1D4ED8] tabular-nums shrink-0 dark:text-[#60A5FA]">
                          {cred.index}
                        </span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-lg font-semibold text-[#111318] dark:text-white">
                              {cred.title}
                            </h3>
                            <span className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                              {cred.type} · {cred.issuer}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
                            {cred.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.article>
              </div>
            </div>
          </section>
        </main>

        {/* Closing Contact & Footer */}
        <footer className="border-t border-[#E2E5EB] bg-white py-16 dark:border-[#1E222D] dark:bg-[#0C0F16]">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  Connect
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl dark:text-white">
                  Let&rsquo;s build reliable Generative AI systems together.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  Available for AI Engineering, LLM pipeline architecture, and Python backend
                  opportunities. Based in {PROFILE.location}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#111318] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#F3F4F6] dark:text-[#090A0F] dark:hover:bg-[#60A5FA] whitespace-nowrap shrink-0"
                >
                  Email Arati
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D1D5DB] px-5 py-3 text-sm font-medium text-[#111318] transition-colors hover:border-[#111318] dark:border-[#2A3040] dark:text-[#F3F4F6] dark:hover:border-[#60A5FA] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Preview Resume PDF
                </button>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E2E5EB] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center dark:border-[#1E222D] dark:text-[#9CA3AF]">
              <p>
                &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#111318] dark:hover:text-white"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.githubHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#111318] dark:hover:text-white"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.phoneHref}
                  className="font-mono tabular-nums hover:text-[#111318] dark:hover:text-white"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>
          </div>
        </footer>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
