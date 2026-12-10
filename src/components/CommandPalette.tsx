import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  HelpCircle,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { scrollToTarget } from '../lib/smoothScroll';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenGuide: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: 'nav' | 'action' | 'project' | 'theme' | 'copy' | 'guide';
  run: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenGuide,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const commands = useMemo<PaletteCommand[]>(() => {
    const jump = (hash: string) => {
      onClose();
      scrollToTarget(hash);
    };

    const base: PaletteCommand[] = [
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'Jump to About & Education',
        hint: '#about',
        icon: 'nav',
        run: () => jump('#about'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Jump to Engineering Projects',
        hint: '#projects',
        icon: 'nav',
        run: () => jump('#projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Jump to Technical Skills',
        hint: '#skills',
        icon: 'nav',
        run: () => jump('#skills'),
      },
      {
        id: 'nav-education',
        group: 'Navigation',
        label: 'Jump to Education & Certifications',
        hint: '#education',
        icon: 'nav',
        run: () => jump('#education'),
      },

      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Jump to Contact',
        hint: '#contact',
        icon: 'nav',
        run: () => jump('#contact'),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Formatted Resume & Save PDF',
        hint: 'Resume',
        icon: 'action',
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Theme',
        icon: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-guide',
        group: 'Actions',
        label: 'Open Portfolio FAQ Guide',
        hint: 'FAQ',
        icon: 'guide',
        run: () => {
          onClose();
          onOpenGuide();
        },
      },
    ];

    const projectCommands: PaletteCommand[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: project.title,
      hint: project.category,
      icon: 'project',
      run: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    return [...base, ...projectCommands];
  }, [onClose, onCopyEmail, onOpenGuide, onOpenResume, onSelectProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1320] text-slate-900 dark:text-[#EAF2FF] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/10">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a project, section, or command..."
            aria-label="Command palette search"
            className="w-full bg-transparent text-sm text-slate-900 dark:text-[#EAF2FF] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div data-lenis-prevent className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching commands or projects.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={cmd.run}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-100 dark:bg-[#162136] text-slate-900 dark:text-[#EAF2FF]'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {cmd.icon === 'project' && (
                      <FolderGit2 className="w-4 h-4 text-cyan-700 dark:text-[#00E5FF] shrink-0" />
                    )}
                    {cmd.icon === 'nav' && (
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    {cmd.icon === 'action' && (
                      <FileText className="w-4 h-4 text-violet-700 dark:text-[#8B5CF6] shrink-0" />
                    )}
                    {cmd.icon === 'theme' &&
                      (theme === 'dark' ? (
                        <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                      ) : (
                        <Moon className="w-4 h-4 text-slate-600 shrink-0" />
                      ))}
                    {cmd.icon === 'copy' && (
                      <Copy className="w-4 h-4 text-cyan-700 dark:text-[#00E5FF] shrink-0" />
                    )}
                    {cmd.icon === 'guide' && (
                      <HelpCircle className="w-4 h-4 text-violet-700 dark:text-[#8B5CF6] shrink-0" />
                    )}
                    <span className="truncate">{cmd.label}</span>
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 shrink-0">
                    {cmd.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>↑↓ Navigate · Enter Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
