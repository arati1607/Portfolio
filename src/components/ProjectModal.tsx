import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/resumeData';
import { ProjectSchematic } from './ProjectSchematic';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    setActiveStageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  const currentStage = project ? project.stages[activeStageIdx] ?? project.stages[0] : null;

  return (
    <AnimatePresence>
      {project && currentStage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E2E5EB] bg-white p-6 shadow-2xl sm:p-10 dark:border-[#1E222D] dark:bg-[#0F1219]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E5EB] pb-6 dark:border-[#1E222D]">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  Project {project.index} · Architecture Breakdown
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl dark:text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-2 font-mono text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                  {project.stack.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E5EB] text-[#111318] transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:border-[#1E222D] dark:text-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Schematic */}
            <div className="mt-7">
              <ProjectSchematic type={project.schematicType} />
            </div>

            {/* Interactive pipeline step-through */}
            <div className="mt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-base font-semibold text-[#111318] dark:text-white">
                  Pipeline Execution Walkthrough
                </h3>
                <div className="flex flex-wrap gap-1 rounded-lg bg-[#F1F3F6] p-1 dark:bg-[#171B26]">
                  {project.stages.map((stage, idx) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        idx === activeStageIdx
                          ? 'bg-white font-medium text-[#111318] shadow-sm dark:bg-[#1D4ED8] dark:text-white'
                          : 'text-[#4B5563] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white'
                      }`}
                    >
                      {stage.step}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#E2E5EB] bg-[#F8F9FA] p-5 dark:border-[#1E222D] dark:bg-[#141824]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-base font-semibold text-[#111318] dark:text-white">
                    {currentStage.step}. {currentStage.label}
                  </h4>
                  <span className="font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">
                    {currentStage.tool}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
                  {currentStage.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E5EB] pt-3 dark:border-white/10">
                  <code className="font-mono text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                    {currentStage.outputPreview}
                  </code>
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx((i) => (i + 1) % project.stages.length)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] hover:underline dark:text-[#60A5FA] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Next step
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Key Implementation Highlights */}
            <div className="mt-8">
              <h3 className="font-display text-base font-semibold text-[#111318] dark:text-white">
                Key Implementation Details
              </h3>
              <ul className="mt-4 space-y-3 border-t border-[#E2E5EB] pt-4 dark:border-[#1E222D]">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 text-sm leading-relaxed text-[#374151] dark:text-[#CBD5E1]"
                  >
                    <span className="mt-1 font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* API Endpoints (when applicable) */}
            {project.endpoints && project.endpoints.length > 0 && (
              <div className="mt-8 border-t border-[#E2E5EB] pt-6 dark:border-[#1E222D]">
                <h3 className="font-display text-base font-semibold text-[#111318] dark:text-white">
                  FastAPI REST Surface
                </h3>
                <div className="mt-4 divide-y divide-[#E2E5EB] rounded-xl border border-[#E2E5EB] dark:divide-[#1E222D] dark:border-[#1E222D]">
                  {project.endpoints.map((ep) => (
                    <div
                      key={ep.path}
                      className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <span className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] shrink-0">
                        {ep.method} {ep.path}
                      </span>
                      <span className="text-sm text-[#374151] dark:text-[#CBD5E1]">
                        {ep.description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
