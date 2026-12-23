import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface HeaderProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { href: '#summary', label: 'Summary' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#credentials', label: 'Credentials' },
];

export function Header({ onOpenResume }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E2E5EB] bg-[#F8F9FA]/92 backdrop-blur-md dark:border-[#1E222D] dark:bg-[#090A0F]/92'
          : 'border-b border-transparent bg-[#F8F9FA]/85 backdrop-blur-sm dark:bg-[#090A0F]/85'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 dark:text-[#F3F4F6] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#090A0F]"
        >
          Arati Jadhavar
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563] dark:text-[#9CA3AF]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link hover:text-[#111318] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-4 dark:hover:text-[#F3F4F6] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#090A0F] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#111318] px-4 py-2 text-xs font-medium text-white transition-all duration-200 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 dark:bg-[#F3F4F6] dark:text-[#090A0F] dark:hover:bg-[#60A5FA] dark:hover:text-[#090A0F] dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#090A0F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E5EB] text-[#111318] transition-colors hover:bg-black/5 md:hidden dark:border-[#1E222D] dark:text-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="border-t border-[#E2E5EB] bg-[#F8F9FA] px-6 py-4 md:hidden dark:border-[#1E222D] dark:bg-[#090A0F]"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-[#E2E5EB]/60 text-sm font-medium text-[#111318] last:border-b-0 dark:border-[#1E222D] dark:text-[#F3F4F6]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#111318] px-4 py-2.5 text-sm font-medium text-white dark:bg-[#F3F4F6] dark:text-[#090A0F] cursor-pointer"
              >
                View Resume
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
