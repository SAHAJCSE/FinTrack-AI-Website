import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight';
import {
  spring,
  useMotionTokens,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import {
  FAQ_CATEGORIES,
  FAQ_GROUPS,
  FaqCategoryKey,
  LanguageCode,
  LOCALIZED_HERO_COPY,
} from '../data/fintrackData';
import { CardReveal, EASE_OUT_EXPO, TextReveal } from './MotionPrimitives';

interface FaqPageProps {
  language: LanguageCode;
  onOpenDownload: (platform?: 'ios' | 'android') => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ language, onOpenDownload }) => {
  const [activeFilter, setActiveFilter] = useState<FaqCategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const copy = LOCALIZED_HERO_COPY[language];
  const tokens = useMotionTokens();
  const selectionSpring = useTempoTransition(spring.selection);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_GROUPS.filter((group) => activeFilter === 'all' || group.category === activeFilter)
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            !q ||
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q) ||
            group.title.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeFilter, searchQuery]);

  return (
    <main id="faq-top" className="flex-1 py-10 sm:py-16 px-4 sm:px-page-margin">
      <div className="max-w-[1120px] mx-auto flex flex-col gap-8 sm:gap-12">
        {/* FAQ Hero Title */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-center text-center gap-4"
        >
          <span className="font-body text-label-lg text-light-on-surface-variant">FAQ</span>
          <TextReveal
            as="h1"
            immediate
            text={copy.faqHeading}
            className="font-headline text-display-md-mobile sm:text-display-md text-light-on-surface max-w-2xl text-balance"
          />
          <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant/40 px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
            <span className="font-body text-label-md text-light-on-surface-variant">
              Last updated — December 18, 2026
            </span>
          </div>
        </motion.div>

        {/* Responsive Category Filter Tabs (with gliding Animate UI Highlight) + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-light-outline-variant/40 pb-5 sm:pb-6">
          <div id="faq-tabs" className="overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <Highlight
              mode="parent"
              value={activeFilter}
              transition={selectionSpring}
              className="rounded-full bg-light-primary shadow-sm"
              containerClassName="flex items-center gap-1.5 flex-nowrap sm:flex-wrap w-max sm:w-auto"
            >
              {FAQ_CATEGORIES.map((category) => {
                const isActive = activeFilter === category.key;
                return (
                  <HighlightItem key={category.key} value={category.key} asChild>
                    <button
                      type="button"
                      onClick={() => setActiveFilter(category.key)}
                      className={`relative z-10 rounded-full px-4 py-2 font-body text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {category.label}
                    </button>
                  </HighlightItem>
                );
              })}
            </Highlight>
          </div>

          <label className="relative flex items-center w-full md:w-56 shrink-0">
            <span
              className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="faq-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search FAQs"
              className="w-full rounded-full bg-light-surface-container-low border border-light-outline-variant/60 pl-10 pr-4 py-2 font-body text-label-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary"
            />
          </label>
        </div>

        {/* 2-Column Content + Responsive Sidebar Download Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Categorized Accordions */}
          <div className="lg:col-span-8 flex flex-col gap-10 sm:gap-12" id="faq-sections">
            {filteredGroups.length === 0 ? (
              <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-8 sm:p-10 text-center flex flex-col items-center gap-3">
                <span
                  className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  search_off
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  No matching questions
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
                  Try clearing your search term or switching back to all FAQ categories.
                </p>
                <Button
                  type="button"
                  hoverScale={1}
                  tapScale={tokens.scale.press}
                  onClick={() => {
                    setActiveFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-1 rounded-full bg-light-primary text-light-on-primary px-5 py-2 font-body text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Reset filters
                </Button>
              </div>
            ) : (
              filteredGroups.map((group, idx) => (
                <CardReveal
                  as="section"
                  key={`${activeFilter}-${group.category}`}
                  hoverLift={false}
                  delay={idx * 0.06}
                  className="faq-group flex flex-col gap-4"
                >
                  <div>
                    <TextReveal
                      as="h2"
                      text={group.title}
                      className="font-headline text-headline-md text-light-on-surface"
                    />
                    <p className="font-body text-body-md text-light-on-surface-variant pt-1">
                      {group.subtitle}
                    </p>
                  </div>
                  <div className="divide-y divide-light-outline-variant/50 border-t border-b border-light-outline-variant/50">
                    {group.items.map((item) => (
                      <details key={item.question} className="group py-4 faq-item">
                        <summary className="flex items-center gap-3 cursor-pointer list-none font-body text-title-md text-light-on-surface">
                          <span
                            className="material-symbols-outlined text-title-md text-light-on-surface-variant transition-transform duration-350 ease-[cubic-bezier(0.215,0.61,0.355,1)] group-open:rotate-45 shrink-0"
                            aria-hidden="true"
                          >
                            add
                          </span>
                          <span>{item.question}</span>
                        </summary>
                        <div className="pt-3 pl-8">
                          <p className="font-body text-body-md text-light-on-surface-variant">
                            {item.answer}
                          </p>
                        </div>
                      </details>
                    ))}
                  </div>
                </CardReveal>
              ))
            )}
          </div>

          {/* Right Column: Responsive Sticky Sidebar CTA */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 w-full">
            <CardReveal
              delay={0.12}
              className="rounded-xl bg-dark-surface text-dark-on-surface p-6 sm:p-8 flex flex-col sm:flex-row lg:flex-col items-center sm:items-center lg:items-center text-center sm:text-left lg:text-center justify-between gap-5 sm:gap-6 shadow-lg"
            >
              <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-4">
                <span className="w-14 h-14 rounded-md bg-dark-surface-container border border-dark-outline-variant/50 p-2 flex items-center justify-center shadow-sm shrink-0">
                  <img
                    src="/assets/aistudio/Futuristic_Fintech_Monojgram_Logo-Photoroom_89cb0c11.png"
                    alt="FinTrack AI logo"
                    className="w-full h-full object-contain"
                  />
                </span>
                <header className="flex flex-col items-center sm:items-start lg:items-center gap-1.5">
                  <h3 className="font-headline text-headline-md text-dark-on-surface text-balance">
                    Have total control over your finances
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Perfect for solo budgets, couples, trips, or any group.
                  </p>
                </header>
              </div>
              <footer className="w-full sm:w-auto lg:w-full flex flex-col items-center gap-3 pt-1 sm:pt-0 lg:pt-2 shrink-0">
                <Button
                  type="button"
                  hoverScale={1}
                  tapScale={tokens.scale.press}
                  onClick={() => onOpenDownload()}
                  className="w-full sm:w-44 lg:w-full rounded-full bg-dark-primary text-dark-on-primary py-3 px-6 font-body text-label-lg text-center transition-colors duration-state-change hover:bg-light-surface-container cursor-pointer"
                >
                  Download
                </Button>
                <div className="flex items-center justify-center gap-2 text-dark-on-surface-variant">
                  <span className="inline-flex items-center gap-1 rounded-full bg-dark-surface-container px-2.5 py-1">
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      phone_iphone
                    </span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      android
                    </span>
                  </span>
                  <span className="font-body text-label-sm text-dark-on-surface-variant text-left whitespace-nowrap">
                    Free for iOS and Android.
                  </span>
                </div>
              </footer>
            </CardReveal>
          </aside>
        </div>
      </div>
    </main>
  );
};
