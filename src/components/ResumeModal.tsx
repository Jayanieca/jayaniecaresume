import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Printer, X, Mail, Github, Linkedin } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [printError, setPrintError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setPrintError('');
    const previousOverflow = document.body.style.overflow;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handlePrint = async () => {
    setPrintError('');
    const sheet = document.getElementById('resume-printable-sheet');
    if (!sheet) {
      setPrintError('The résumé is not ready. Close it and open it again.');
      return;
    }

    // Open synchronously from the click so popup blockers can recognize it.
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      setPrintError('The browser blocked the print tab. Allow popups for this site, then try again. In an embedded preview, open the website in its own tab first.');
      return;
    }

    try {
      const printDocument = printWindow.document;
      printDocument.open();
      printDocument.write('<!doctype html><html lang="en"><head></head><body></body></html>');
      printDocument.close();
      printDocument.documentElement.lang = 'en';
      printDocument.title = PROFILE.name + ' — Resume';
      const base = printDocument.createElement('base');
      base.href = document.baseURI;
      printDocument.head.appendChild(base);

      const styleLoads: Promise<void>[] = [];
      Array.from(document.styleSheets).forEach((sheet) => {
        try {
          const style = printDocument.createElement('style');
          style.textContent = Array.from(sheet.cssRules)
            .map((rule) => rule.cssText)
            .join('\n');
          printDocument.head.appendChild(style);
        } catch {
          if (!sheet.href) return;
          const link = printDocument.createElement('link');
          link.rel = 'stylesheet';
          link.href = sheet.href;
          styleLoads.push(new Promise<void>((resolve) => {
            const timer = printWindow.setTimeout(resolve, 5000);
            const finish = () => {
              printWindow.clearTimeout(timer);
              resolve();
            };
            link.addEventListener('load', finish, { once: true });
            link.addEventListener('error', finish, { once: true });
          }));
          printDocument.head.appendChild(link);
        }
      });

      const printStyle = printDocument.createElement('style');
      printStyle.textContent = `
        @page { size: A4; margin: 12mm; }
        html, body { margin: 0 !important; height: auto !important; overflow: visible !important; background: white !important; color: #0f172a !important; color-scheme: light; }
        body { font-family: Arial, sans-serif; }
        #resume-printable-sheet { display: block !important; position: static !important; inset: auto !important; width: 100% !important; max-width: 210mm !important; height: auto !important; max-height: none !important; overflow: visible !important; transform: none !important; opacity: 1 !important; margin: 0 auto !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: white !important; color: #0f172a !important; }
        #resume-printable-sheet * { animation: none !important; transition: none !important; }
        #resume-printable-sheet header { break-inside: avoid; }
        #resume-printable-sheet h1, #resume-printable-sheet h2, #resume-printable-sheet h3 { break-after: avoid; }
        #resume-printable-sheet section > div > div { break-inside: avoid; }
        .print-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; max-width: 210mm; margin: 16px auto; padding: 0 16px; font: 14px Arial, sans-serif; }
        .print-controls button { cursor: pointer; border: 0; border-radius: 8px; padding: 10px 16px; background: #0f172a; color: white; font: inherit; }
        @media print {
          .print-controls, .no-print { display: none !important; }
          #resume-printable-sheet { max-width: none !important; }
          #resume-printable-sheet > div { padding: 0 !important; }
          #resume-printable-sheet * { color: #0f172a !important; text-shadow: none !important; }
        }
      `;
      printDocument.head.appendChild(printStyle);

      const controls = printDocument.createElement('div');
      controls.className = 'print-controls';
      const button = printDocument.createElement('button');
      button.type = 'button';
      button.textContent = 'Print / Save PDF';
      button.addEventListener('click', () => {
        printWindow.focus();
        printWindow.print();
      });
      const hint = printDocument.createElement('span');
      hint.textContent = 'If no dialog appears, use the browser menu → Print (Ctrl+P / Cmd+P).';
      controls.append(button, hint);

      const copy = printDocument.importNode(sheet, true);
      copy.querySelectorAll('.no-print').forEach((node) => node.remove());
      printDocument.body.replaceChildren(controls, copy);

      await Promise.all(styleLoads);
      await Promise.race([
        printDocument.fonts.ready,
        new Promise<void>((resolve) => printWindow.setTimeout(resolve, 5000)),
      ]);
      if (printWindow.closed) return;
      await new Promise<void>((resolve) => {
        printWindow.requestAnimationFrame(() => {
          printWindow.requestAnimationFrame(() => resolve());
        });
      });
      if (printWindow.closed) return;
      printWindow.focus();
      printWindow.print();
    } catch {
      setPrintError('Printing is restricted in this preview. Open the website in its own tab, open the résumé and try again.');
    }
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

        {printError && (
          <p role="alert" className="no-print mx-6 mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-200">
            {printError}
          </p>
        )}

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
                  className="space-y-0.5 text-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <span className="font-semibold">{cert.title}</span>
                      <span className="text-slate-600 dark:text-slate-300"> — {cert.issuer}</span>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {cert.date}
                    </span>
                  </div>
                  {cert.note && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {cert.note}
                    </p>
                  )}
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
