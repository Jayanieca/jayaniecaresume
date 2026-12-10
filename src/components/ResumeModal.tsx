import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Printer, X, Mail, Github, Linkedin } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onAfterPrint = () => {
      document.body.classList.remove('printing-resume');
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('afterprint', onAfterPrint);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('printing-resume');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    document.body.classList.add('printing-resume');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('printing-resume');
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="resume-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            id="resume-printable-sheet"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0D1320] text-slate-900 dark:text-[#EAF2FF] shadow-2xl"
          >
        {/* Action Bar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-white/95 dark:bg-[#0D1320]/95 backdrop-blur-md">
          <div>
            <h2 id="resume-modal-title" className="text-base font-semibold">
              {PROFILE.name} — Resume
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 md:p-10 space-y-8">
          {/* Header */}
          <header className="pb-6 border-b border-slate-200 dark:border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">{PROFILE.name}</h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {PROFILE.role} · {PROFILE.institution} (Class of {PROFILE.graduationYear})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-slate-600 dark:text-slate-300">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 dark:hover:text-[#00E5FF]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 dark:hover:text-[#00E5FF]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>github.com/jayanieca</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 dark:hover:text-[#00E5FF]"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </header>

          {/* Summary */}
          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Profile
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {PROFILE.intro}
            </p>
          </section>

          {/* Education */}
          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Education
            </h3>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <div className="text-base font-semibold">{PROFILE.institution}</div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  {PROFILE.role} · {PROFILE.year}
                </div>
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                Expected Graduation: {PROFILE.graduationYear}
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <span className="font-semibold text-slate-900 dark:text-[#EAF2FF]">
                    {group.title}:{' '}
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {group.items.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Engineering Projects
            </h3>
            <div className="space-y-3.5">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="pb-3 border-b border-slate-200/70 dark:border-white/8 last:border-b-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold">{project.title}</span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {project.category} · {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.shortSummary}
                  </p>
                  <p className="mt-1 text-[11px] font-mono text-cyan-700 dark:text-[#00E5FF]">
                    {project.techStack.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Certifications
            </h3>
            <div className="space-y-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm"
                >
                  <div>
                    <span className="font-semibold">{cert.title}</span>
                    <span className="text-slate-600 dark:text-slate-300"> — {cert.issuer}</span>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
