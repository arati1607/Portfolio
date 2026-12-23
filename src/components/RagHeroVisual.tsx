import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { RAG_HERO_STAGES } from '../data/resumeData';

export function RagHeroVisual() {
  const [activeIndex, setActiveIndex] = useState(2); // Default focus on Hybrid Search
  const activeStage = RAG_HERO_STAGES[activeIndex];

  return (
    <div className="relative flex h-full min-h-[460px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0C0F17] p-6 text-[#F3F4F6] sm:p-8 arch-grid-dark border border-[#1E2433]">
      {/* Top quiet architectural caption */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-[11px] tracking-wide text-[#93C5FD]">
            Architecture Blueprint
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold tracking-tight text-white">
            Privacy-Safe Local Hybrid RAG
          </h2>
        </div>
        <span className="font-mono text-[11px] text-[#9CA3AF] tabular-nums">
          Stage {activeStage.step} / 06
        </span>
      </div>

      {/* Interactive SVG topology */}
      <div className="my-5 flex-1 flex flex-col justify-center">
        <svg
          viewBox="0 0 564 232"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Interactive six-stage Local Hybrid RAG architecture diagram"
        >
          <defs>
            <linearGradient id="connector-active" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Row 1 horizontal connectors: 168->204 and 356->392 */}
          <line x1="168" y1="56" x2="204" y2="56" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <line x1="356" y1="56" x2="392" y2="56" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />

          {/* Return connector from stage 03 (right=468, bottom=92) to stage 04 (top=140, x=92) */}
          <path
            d="M 468 92 L 468 108 Q 468 116 460 116 L 100 116 Q 92 116 92 124 L 92 140"
            stroke={activeIndex >= 3 ? '#60A5FA' : 'rgba(255,255,255,0.16)'}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />

          {/* Row 2 horizontal connectors: 168->204 and 356->392 */}
          <line x1="168" y1="176" x2="204" y2="176" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <line x1="356" y1="176" x2="392" y2="176" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />

          {/* Active directional highlight lines */}
          {activeIndex >= 1 && (
            <line
              x1="168"
              y1="56"
              x2="204"
              y2="56"
              stroke="url(#connector-active)"
              strokeWidth="2.2"
            />
          )}
          {activeIndex >= 2 && (
            <line
              x1="356"
              y1="56"
              x2="392"
              y2="56"
              stroke="url(#connector-active)"
              strokeWidth="2.2"
            />
          )}
          {activeIndex >= 4 && (
            <line
              x1="168"
              y1="176"
              x2="204"
              y2="176"
              stroke="url(#connector-active)"
              strokeWidth="2.2"
            />
          )}
          {activeIndex >= 5 && (
            <line
              x1="356"
              y1="176"
              x2="392"
              y2="176"
              stroke="url(#connector-active)"
              strokeWidth="2.2"
            />
          )}

          {/* Render 6 interactive nodes in 2 rows of 3 */}
          {RAG_HERO_STAGES.map((stage, idx) => {
            const col = idx % 3;
            const row = Math.floor(idx / 3);
            const x = 16 + col * 188;
            const y = 20 + row * 120;
            const isActive = idx === activeIndex;
            const isPassed = idx < activeIndex;

            return (
              <g
                key={stage.id}
                transform={`translate(${x}, ${y})`}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`Inspect stage ${stage.step}: ${stage.label}`}
                className="cursor-pointer outline-none"
              >
                <rect
                  width="152"
                  height="72"
                  rx="10"
                  fill={isActive ? '#1D4ED8' : isPassed ? '#131A2B' : '#111521'}
                  stroke={
                    isActive
                      ? '#93C5FD'
                      : isPassed
                        ? 'rgba(96,165,250,0.45)'
                        : 'rgba(255,255,255,0.12)'
                  }
                  strokeWidth={isActive ? 1.5 : 1}
                  className="transition-colors duration-200"
                />
                <text
                  x="14"
                  y="24"
                  fill={isActive ? '#DBEAFE' : '#60A5FA'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="10"
                  fontWeight="500"
                >
                  {stage.step}
                </text>
                <text
                  x="14"
                  y="45"
                  fill="#FFFFFF"
                  fontFamily="Bricolage Grotesque, sans-serif"
                  fontSize="14"
                  fontWeight="600"
                >
                  {stage.label}
                </text>
                <text
                  x="14"
                  y="60"
                  fill={isActive ? '#EFF6FF' : '#9CA3AF'}
                  fontFamily="DM Sans, sans-serif"
                  fontSize="10.5"
                >
                  {stage.subtitle}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom stage detail inspector */}
      <div className="rounded-xl border border-white/10 bg-[#121622]/90 p-4 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-white">
                {activeStage.step}. {activeStage.label}
              </h3>
              <span className="font-mono text-[11px] text-[#93C5FD]">
                {activeStage.tool}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
              {activeStage.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
              <code className="font-mono text-[11px] text-[#94A3B8]">
                {activeStage.outputPreview}
              </code>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % RAG_HERO_STAGES.length)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] transition-colors hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                Next stage
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
