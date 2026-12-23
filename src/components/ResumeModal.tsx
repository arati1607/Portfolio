import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { PROFILE, RESUME_PDF_PATH } from '../data/resumeData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E2E5EB] bg-white shadow-2xl dark:border-[#1E222D] dark:bg-[#0F1219]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E5EB] px-6 py-4 dark:border-[#1E222D]">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-semibold text-[#111318] dark:text-white"
                >
                  {PROFILE.name} — Resume (PDF)
                </h2>
                <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF]">
                  {PROFILE.title} · {PROFILE.specialty}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={RESUME_PDF_PATH}
                  download="Arati_Jadhavar_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E5EB] text-[#111318] transition-colors hover:bg-black/5 dark:border-[#1E222D] dark:text-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#E5E7EB] dark:bg-[#090A0F]">
              <iframe
                src={RESUME_PDF_PATH}
                title="Arati Jadhavar Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
