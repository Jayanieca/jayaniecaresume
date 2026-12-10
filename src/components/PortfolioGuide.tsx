import { useEffect, useRef, useState } from 'react';
import {
  HelpCircle,
  Search,
  X,
  ArrowRight,
} from 'lucide-react';

import {
  PORTFOLIO_FAQ,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type FaqEntry,
} from '../data/portfolioData';

import { CREDENTIALS } from './EducationTimeline';
import { scrollToTarget } from '../lib/smoothScroll';

interface PortfolioGuideProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

interface GuideMessage {
  role: 'guide' | 'visitor';
  text: string;
  sectionHref?: string;
}

const QUESTIONS: FaqEntry[] = [
  ...PORTFOLIO_FAQ.map((entry) => {
    if (entry.id === 'who') {
      return {
        ...entry,
        answer:
          `${PROFILE.intro}\n\n` +
          `${PROFILE.role} at ${PROFILE.institution}. ` +
          `Expected graduation: ${PROFILE.graduationYear}.`,
      };
    }

    if (entry.id === 'certifications') {
      return {
        ...entry,
        answer:
          `The portfolio lists ${CREDENTIALS.length} credentials:\n\n` +
          CREDENTIALS.map(
            (item) => `• ${item.title} — ${item.issuer}`,
          ).join('\n') +
          '\n\nThe Ethnus Azure course is a course-completion certificate; it is not an independently earned Microsoft certification.',
      };
    }

    if (entry.id === 'media-status') {
      return {
        ...entry,
        answer:
          'The project wheel uses labelled concept visuals or schematics. Uploaded project images are shown inside the case studies. The quantum phishing dashboard previews are conceptual mockups; their displayed scores are not measured model predictions.',
      };
    }

    if (entry.id === 'contact') {
      return {
        ...entry,
        answer:
          `Email: ${PROFILE.email}\n` +
          `GitHub: ${PROFILE.github}\n` +
          `LinkedIn: ${PROFILE.linkedin}\n\n` +
          'Use View Resume on the home section to open the résumé.',
      };
    }

    return entry;
  }),

  {
    id: 'education-details',
    question: 'Where and what does Jayanieca study?',
    answer:
      `${PROFILE.role} at ${PROFILE.institution}.\n` +
      `Current year: ${PROFILE.year}.\n` +
      `Expected graduation: ${PROFILE.graduationYear}.`,
    relatedSection: '#education',
  },

  {
    id: 'skills-details',
    question:
      'What programming languages, skills and tools does Jayanieca use?',
    answer: SKILL_GROUPS.map(
      (group) => `${group.title}: ${group.items.join(', ')}`,
    ).join('\n\n'),
    relatedSection: '#skills',
  },

  ...PROJECTS.map(
    (project): FaqEntry => ({
      id: `project-${project.id}`,
      question: `Tell me about ${project.title}.`,
      answer:
        `${project.overview}\n\n` +
        `Status: ${project.status}.\n` +
        `Technologies: ${project.techStack.join(', ')}.\n\n` +
        `Current progress: ${project.currentProgress}` +
        (project.id === 'quantum-kernel-phishing'
          ? '\n\nThe displayed dashboard mockups are conceptual previews, not measured model predictions.'
          : ''),
      relatedSection: '#projects',
    }),
  ),
];

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'what',
  'who',
  'where',
  'which',
  'how',
  'does',
  'do',
  'can',
  'could',
  'you',
  'me',
  'tell',
  'about',
  'please',
  'show',
  'of',
  'in',
  'at',
  'to',
  'and',
]);

const words = (value: string) =>
  value.toLowerCase().match(/[a-z0-9]+/g) ?? [];

export function PortfolioGuide({
  isOpen,
  onToggle,
}: PortfolioGuideProps) {
  const [search, setSearch] = useState('');

  const [messages, setMessages] = useState<GuideMessage[]>([
    {
      role: 'guide',
      text:
        'Hi! Choose a question below to learn about Jayanieca. You can search for a topic, skill or project name.',
    },
  ]);

  const conversationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = conversationRef.current;

    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onToggle(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onToggle]);

  const terms = words(search).filter(
    (word) => !STOP_WORDS.has(word),
  );

  const matchingQuestions = QUESTIONS.filter((entry) => {
    const searchableWords = words(
      `${entry.question} ${entry.answer}`,
    );

    return terms.every((term) =>
      searchableWords.some((word) => word.startsWith(term)),
    );
  });

  const answerQuestion = (entry: FaqEntry) => {
    setMessages((previous) => [
      ...previous,
      {
        role: 'visitor',
        text: entry.question,
      },
      {
        role: 'guide',
        text: entry.answer,
        sectionHref: entry.relatedSection,
      },
    ]);

    setSearch('');
  };

  const jumpTo = (href: string) => {
    onToggle(false);
    scrollToTarget(href);
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Portfolio Guide FAQ"
          className="w-[calc(100vw-2.5rem)] sm:w-[390px] rounded-2xl border border-slate-200 dark:border-white/14 bg-white dark:bg-[#0D1320] text-slate-900 dark:text-[#EAF2FF] shadow-2xl overflow-hidden flex flex-col max-h-[80dvh]"
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 bg-slate-50 dark:bg-[#131B29]">
            <div>
              <div className="text-sm font-semibold">
                Portfolio Guide
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Choose a question · Answers from portfolio details
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Close Portfolio Guide"
              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-200/60 dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation */}
          <div
            ref={conversationRef}
            data-lenis-prevent
            role="log"
            aria-label="Portfolio conversation"
            aria-live="polite"
            className="min-h-0 max-h-[35dvh] overflow-y-auto p-4 space-y-3 text-xs leading-relaxed"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  message.role === 'visitor'
                    ? 'items-end'
                    : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[94%] rounded-xl px-3.5 py-2.5 ${
                    message.role === 'visitor'
                      ? 'bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12]'
                      : 'bg-slate-100 dark:bg-[#131B29] text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-white/8'
                  }`}
                >
                  <p className="whitespace-pre-line break-words">
                    {message.text}
                  </p>

                  {message.sectionHref && (
                    <button
                      type="button"
                      onClick={() =>
                        jumpTo(message.sectionHref!)
                      }
                      className="mt-2 inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-[#00E5FF] hover:underline cursor-pointer"
                    >
                      Jump to section
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Search and question menu */}
          <div className="border-t border-slate-200 dark:border-white/10 px-4 py-3">
            <label
              htmlFor="portfolio-question-search"
              className="mb-2 block text-xs font-semibold"
            >
              Choose a question
            </label>

            <div className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#131B29] px-3">
              <Search className="w-4 h-4 shrink-0 text-slate-400" />

              <input
                id="portfolio-question-search"
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search: skills, education, ShareFlow…"
                className="min-w-0 flex-1 h-9 bg-transparent text-xs outline-none"
              />
            </div>

            <div
              data-lenis-prevent
              className="mt-2 max-h-[24dvh] overflow-y-auto space-y-1.5"
              aria-label="Available portfolio questions"
            >
              {matchingQuestions.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => answerQuestion(entry)}
                  className="block w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131B29] px-3 py-2 text-left text-xs hover:border-cyan-500/60 cursor-pointer"
                >
                  {entry.question}
                </button>
              ))}

              {matchingQuestions.length === 0 && (
                <div className="py-3 text-xs text-slate-500 dark:text-slate-400">
                  <p>
                    No saved question matches this search.
                    Try a project name or contact Jayanieca
                    for other details.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="mt-2 text-cyan-700 dark:text-[#00E5FF] underline cursor-pointer"
                  >
                    Show all questions
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label="Open Portfolio Guide FAQ"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#131B29]/95 backdrop-blur-md text-xs font-medium text-slate-900 dark:text-[#EAF2FF] shadow-lg hover:border-cyan-500/50 cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-cyan-700 dark:text-[#00E5FF]" />
          Portfolio Guide
        </button>
      )}
    </div>
  );
}