import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCES } from '../data/resumeData';

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>(
    EXPERIENCES.map((exp) => exp.id)
  );

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="experience"
      className="border-t border-[#E2E5EB] py-20 lg:py-24 dark:border-[#1E222D]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              03. Professional Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl dark:text-white">
              Production AI &amp; software engineering roles
            </h2>
          </div>
          <p className="font-mono text-xs text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
            July 2022 – March 2026 · Pune, India
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#E2E5EB] border-y border-[#E2E5EB] dark:divide-[#1E222D] dark:border-[#1E222D]">
          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = expandedIds.includes(exp.id);
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-10 lg:py-12"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Left metadata column */}
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]">
                      {exp.period}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111318] dark:text-white">
                      {exp.company}
                    </h3>
                    <p className="mt-1 font-serif text-lg italic text-[#374151] dark:text-[#D1D5DB]">
                      {exp.role}
                    </p>
                    <p className="mt-3 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      {exp.location}
                    </p>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                      {exp.focusLine}
                    </p>
                  </div>

                  {/* Right achievements column */}
                  <div className="lg:col-span-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                        {exp.achievements.length} key engineering deliverables
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleItem(exp.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111318] transition-colors hover:text-[#1D4ED8] dark:text-[#E5E7EB] dark:hover:text-[#60A5FA] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isExpanded ? 'Collapse details' : 'Expand details'}
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <ul className="mt-6 space-y-4">
                        {exp.achievements.map((bullet, bulletIdx) => (
                          <li
                            key={bulletIdx}
                            className="flex gap-4 text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1]"
                          >
                            <span className="mt-1 font-mono text-xs text-[#6B7280] tabular-nums shrink-0 dark:text-[#60A5FA]">
                              0{bulletIdx + 1}
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Clean unboxed technology list with subtle separators */}
                    <div className="mt-7 border-t border-[#ECEFF3] pt-4 text-xs leading-relaxed text-[#4B5563] dark:border-[#1E222D] dark:text-[#9CA3AF]">
                      <span className="font-medium text-[#111318] dark:text-[#F3F4F6]">
                        Technologies:{' '}
                      </span>
                      {exp.technologies.join(' · ')}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
