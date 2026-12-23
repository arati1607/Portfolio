import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SKILL_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => {
        if (!normalized) return cat;
        const matchesCat =
          cat.title.toLowerCase().includes(normalized) ||
          cat.description.toLowerCase().includes(normalized);
        if (matchesCat) return cat;
        const matchingSkills = cat.skills.filter(
          (skill) =>
            skill.name.toLowerCase().includes(normalized) ||
            (skill.detail && skill.detail.toLowerCase().includes(normalized))
        );
        return { ...cat, skills: matchingSkills };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, query]);

  const totalMatchingSkills = filteredCategories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  return (
    <section
      id="skills"
      className="border-t border-[#E2E5EB] py-20 lg:py-24 dark:border-[#1E222D]"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              02. Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111318] sm:text-4xl dark:text-white">
              Core stack across Generative AI, evaluation &amp; Python systems
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. BM25, RAGAS)"
              aria-label="Filter technical skills"
              className="h-10 w-full rounded-lg border border-[#E2E5EB] bg-white pl-10 pr-9 text-sm text-[#111318] placeholder:text-[#6B7280] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 dark:border-[#1E222D] dark:bg-[#111521] dark:text-white dark:placeholder:text-[#6B7280] dark:focus:border-[#60A5FA]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear skill filter"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-[#6B7280] hover:text-[#111318] dark:hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive segmented filter tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E5EB] pb-5 dark:border-[#1E222D]">
          <div
            role="tablist"
            aria-label="Skill domains"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#ECEFF3] p-1 dark:bg-[#141824]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-white text-[#111318] shadow-sm dark:bg-[#1D4ED8] dark:text-white'
                  : 'text-[#4B5563] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-white text-[#111318] shadow-sm dark:bg-[#1D4ED8] dark:text-white'
                    : 'text-[#4B5563] hover:text-[#111318] dark:text-[#9CA3AF] dark:hover:text-white'
                }`}
              >
                {cat.shortLabel}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
            Showing {totalMatchingSkills} skills across {filteredCategories.length}{' '}
            {filteredCategories.length === 1 ? 'domain' : 'domains'}
          </p>
        </div>

        {/* Hairline-ruled architectural skill matrix (zero static pills) */}
        {filteredCategories.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E2E5EB] bg-white p-10 text-center dark:border-[#1E222D] dark:bg-[#0F1219]">
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF]">
              No skills matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-[#E2E5EB] px-4 py-2 text-xs font-medium text-[#111318] hover:bg-black/5 dark:border-[#1E222D] dark:text-white dark:hover:bg-white/10 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={`mt-10 grid gap-8 ${
              filteredCategories.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {filteredCategories.map((category, idx) => (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col rounded-2xl border border-[#E2E5EB] bg-white p-6 sm:p-8 dark:border-[#1E222D] dark:bg-[#0F1219]"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E5EB] pb-4 dark:border-[#1E222D]">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#111318] dark:text-white">
                    {category.index}. {category.title}
                  </h3>
                  <span className="font-mono text-xs text-[#6B7280] tabular-nums shrink-0 dark:text-[#9CA3AF]">
                    {category.skills.length} items
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                  {category.description}
                </p>

                <dl className="mt-6 divide-y divide-[#ECEFF3] dark:divide-[#1A1F2B]">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <dt className="text-sm font-medium text-[#111318] dark:text-[#F3F4F6]">
                        {skill.name}
                      </dt>
                      {skill.detail && (
                        <dd className="font-mono text-xs text-[#4B5563] sm:text-right dark:text-[#9CA3AF]">
                          {skill.detail}
                        </dd>
                      )}
                    </div>
                  ))}
                </dl>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
