import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  scale,
  transition as motionTransition,
  useShouldReduceMotion,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import { LanguageCode, PageView, SUPPORTED_LANGUAGES } from '../data/fintrackData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenDownload: () => void;
}

const LANGUAGE_NAMES: Record<LanguageCode, string> = Object.fromEntries(
  SUPPORTED_LANGUAGES.map(({ code, label }) => [code, label]),
) as Record<LanguageCode, string>;

export const Footer: React.FC<FooterProps> = ({
  language,
  onLanguageChange,
  onNavigate,
  onOpenDownload,
}) => {
  const [langOpen, setLangOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const reduce = useShouldReduceMotion();
  const menuTiming = useTempoTransition(motionTransition.menu);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('hello@fintrack.ai').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleShareLink = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator
        .share({ title: 'FinTrack AI', url })
        .catch(() => {
          navigator.clipboard?.writeText(url).catch(() => {});
          setCopiedLink(true);
          setTimeout(() => setCopiedLink(false), 2000);
        });
      return;
    }
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant/40 pt-14 pb-10 px-4 sm:px-page-margin">
      <div className="max-w-[1120px] mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onNavigate('landing', 'top')}
              className="flex items-center gap-2.5 self-start cursor-pointer"
            >
              <BrandLogo
                surface="dark"
                className="w-8 h-8 rounded-lg"
              />
              <span className="font-headline text-title-md text-dark-on-surface">
                FinTrack AI
              </span>
            </button>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-xs">
              The simplest way to track personal budgets, scan receipts with AI, and settle shared travel expenses.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2.5 items-start">
            <h3 className="font-body text-label-lg text-dark-on-surface">FinTrack AI</h3>
            <button
              type="button"
              onClick={() => onNavigate('landing', 'features')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={onOpenDownload}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              Download
            </button>
            <button
              type="button"
              onClick={() => onNavigate('landing', 'comparison')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>FinTrack AI</span>
              <span className="px-1.5 py-0.5 rounded-sm bg-accent text-on-accent text-label-sm">
                PRO
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              FAQs
            </button>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2.5 items-start">
            <h3 className="font-body text-label-lg text-dark-on-surface">Use cases</h3>
            <button
              type="button"
              onClick={() => onNavigate('landing', 'steps')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              For couples
            </button>
            <button
              type="button"
              onClick={() => onNavigate('landing', 'steps')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              For travel &amp; trips
            </button>
            <button
              type="button"
              onClick={() => onNavigate('landing', 'steps')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              For solo budgets
            </button>
            <button
              type="button"
              onClick={() => onNavigate('landing', 'steps')}
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              For events
            </button>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3 items-start">
            <h3 className="font-body text-label-lg text-dark-on-surface">Contact</h3>
            <button
              type="button"
              onClick={handleCopyEmail}
              title="Copy email address"
              className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
            >
              {copiedEmail ? 'Copied hello@fintrack.ai' : 'hello@fintrack.ai'}
            </button>
            <h3 className="font-body text-label-lg text-dark-on-surface pt-2">Share</h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShareLink}
                title={copiedLink ? 'Link copied' : 'Share or copy link'}
                aria-label="Share FinTrack AI link"
                className="w-9 h-9 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:text-dark-on-surface hover:border-dark-outline transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copiedLink ? 'check' : 'share'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Email contact"
                className="w-9 h-9 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:text-dark-on-surface hover:border-dark-outline transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  alternate_email
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 flex lg:justify-end items-start" ref={langRef}>
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-dark-outline-variant px-4 py-2 font-body text-label-md text-dark-on-surface hover:bg-dark-surface-container transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  language
                </span>
                <span>{LANGUAGE_NAMES[language]}</span>
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                  expand_more
                </span>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      transform: reduce ? 'scale(1)' : `scale(${scale.menu})`,
                    }}
                    animate={{
                      opacity: 1,
                      transform: 'scale(1)',
                      transition: menuTiming,
                    }}
                    exit={{
                      opacity: 0,
                      transform: reduce ? 'scale(1)' : `scale(${scale.menu})`,
                      transition: menuTiming,
                    }}
                    style={{ transformOrigin: 'bottom right' }}
                    className="absolute left-0 lg:left-auto lg:right-0 bottom-11 w-44 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant shadow-xl py-1 z-30"
                  >
                    {SUPPORTED_LANGUAGES.map(({ code, label }) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          onLanguageChange(code);
                          setLangOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left font-body text-label-md flex items-center justify-between hover:bg-dark-surface-container transition-colors cursor-pointer ${
                          language === code ? 'text-accent font-semibold' : 'text-dark-on-surface'
                        }`}
                      >
                        <span>{label}</span>
                        <span className="font-mono text-label-sm opacity-70">{code}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-outline-variant/40 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-label-md text-dark-on-surface-variant">
          <span>Ask your AI about FinTrack AI</span>
          <span>© 2026 FinTrack AI. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};
