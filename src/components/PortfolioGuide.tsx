import { useState } from 'react';
import { HelpCircle, Send, X, ArrowRight } from 'lucide-react';
import { PORTFOLIO_FAQ, type FaqEntry } from '../data/portfolioData';

interface PortfolioGuideProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

interface GuideMessage {
  role: 'guide' | 'visitor';
  text: string;
  sectionHref?: string;
}

export function PortfolioGuide({ isOpen, onToggle }: PortfolioGuideProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<GuideMessage[]>([
    {
      role: 'guide',
      text: 'Welcome to the Jayanieca.exe Portfolio Guide. Select a predefined question below or type a topic (education, hardware, quantum, Android, certifications, or contact).',
    },
  ]);

  const answerFaq = (entry: FaqEntry) => {
    setMessages((prev) => [
      ...prev,
      { role: 'visitor', text: entry.question },
      { role: 'guide', text: entry.answer, sectionHref: entry.relatedSection },
    ]);
  };

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim().toLowerCase();
    if (!q) return;

    const match = PORTFOLIO_FAQ.find((item) => {
      const haystack = `${item.question} ${item.answer}`.toLowerCase();
      return q.split(/\s+/).some((word) => word.length > 2 && haystack.includes(word));
    });

    const reply: GuideMessage = match
      ? { role: 'guide', text: match.answer, sectionHref: match.relatedSection }
      : {
          role: 'guide',
          text: 'I only answer predefined questions grounded in M Jayanieca’s portfolio records. Try asking about education, hardware projects, AI/quantum work, Android apps, certifications, or contact details.',
        };

    setMessages((prev) => [...prev, { role: 'visitor', text: input.trim() }, reply]);
    setInput('');
  };

  const jumpTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Portfolio Guide FAQ"
          className="w-[calc(100vw-2.5rem)] sm:w-[370px] rounded-2xl border border-slate-200 dark:border-white/14 bg-white dark:bg-[#0D1320] text-slate-900 dark:text-[#EAF2FF] shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
        >
          {/* Header */}
          <div className="px-4 py-3.5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 bg-slate-50 dark:bg-[#131B29]">
            <div>
              <div className="text-xs font-semibold text-slate-900 dark:text-[#EAF2FF]">
                Portfolio Guide
              </div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Predefined FAQ · Not a generative AI chatbot
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Close Portfolio Guide"
              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-200/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Conversation Log */}
          <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs leading-relaxed">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  msg.role === 'visitor' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 ${
                    msg.role === 'visitor'
                      ? 'bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12]'
                      : 'bg-slate-100 dark:bg-[#131B29] text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-white/8'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.sectionHref && (
                    <button
                      type="button"
                      onClick={() => jumpTo(msg.sectionHref!)}
                      className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-cyan-700 dark:text-[#00E5FF] hover:underline cursor-pointer"
                    >
                      <span>Jump to section</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Predefined Quick Questions */}
          <div className="px-4 py-2.5 border-t border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#131B29]/50">
            <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-2">
              Quick Questions
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {PORTFOLIO_FAQ.slice(0, 4).map((faq) => (
                <button
                  key={faq.id}
                  type="button"
                  onClick={() => answerFaq(faq)}
                  className="px-2.5 py-1.5 rounded-lg text-[11px] whitespace-nowrap shrink-0 border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0D1320] text-slate-700 dark:text-slate-200 hover:border-cyan-500/60 transition-colors cursor-pointer"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleQuerySubmit}
            className="p-3 border-t border-slate-200 dark:border-white/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about education, projects, skills..."
              aria-label="Ask portfolio FAQ guide"
              className="flex-1 h-9 px-3 rounded-lg border border-slate-200 dark:border-white/12 bg-slate-50 dark:bg-[#131B29] text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
            <button
              type="submit"
              aria-label="Submit FAQ question"
              className="h-9 px-3 rounded-lg bg-slate-900 text-white dark:bg-[#00E5FF] dark:text-[#080B12] flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onToggle(true)}
          aria-label="Open Portfolio Guide FAQ"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#131B29]/95 backdrop-blur-md text-xs font-medium text-slate-900 dark:text-[#EAF2FF] shadow-lg hover:border-cyan-500/50 transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 text-cyan-700 dark:text-[#00E5FF]" />
          <span>Portfolio Guide</span>
        </button>
      )}
    </div>
  );
}
