import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight';
import {
  blur,
  scale,
  spring,
  transition as motionTransition,
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import { LanguageCode, LOCALIZED_HERO_COPY, PageView } from '../data/fintrackData';

interface HeaderProps {
  activePage: PageView;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenDownload: () => void;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'ES', label: 'Español' },
  { code: 'PT', label: 'Português' },
];

export const Header: React.FC<HeaderProps> = ({
  activePage,
  language,
  onLanguageChange,
  onNavigate,
  onOpenDownload,
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const copy = LOCALIZED_HERO_COPY[language];

  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const menuTiming = useTempoTransition(motionTransition.menu);
  const sheetTiming = useTempoTransition(motionTransition.sheet);
  const dismissTiming = useTempoTransition(motionTransition.dismiss);
  const overlayTiming = useTempoTransition(motionTransition.overlay);
  const highlightSpring = useTempoTransition(spring.highlight);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setSidebarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [sidebarOpen]);

  const handleNavClick = (page: PageView, sectionId?: string) => {
    setSidebarOpen(false);
    setLangMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const navItems: {
    id: string;
    label: string;
    icon: string;
    page: PageView;
    sectionId?: string;
    isProBadge?: boolean;
  }[] = [
    { id: 'features', label: copy.featuresNav, icon: 'auto_awesome', page: 'landing', sectionId: 'features' },
    { id: 'pro', label: 'PRO', icon: 'workspace_premium', page: 'landing', sectionId: 'comparison', isProBadge: true },
    { id: 'tools', label: copy.toolsNav, icon: 'widgets', page: 'landing', sectionId: 'widgets' },
    { id: 'steps', label: copy.howItWorksNav, icon: 'route', page: 'landing', sectionId: 'steps' },
    { id: 'faq', label: copy.faqNav, icon: 'help', page: 'faq' },
  ];

  const menuHidden = {
    opacity: 0,
    transform: reduce ? 'scale(1)' : `scale(${scale.menu})`,
  };

  const sidebarShown = 'translateX(0%)';
  const sidebarHidden = {
    opacity: 0,
    transform: reduce ? sidebarShown : 'translateX(100%)',
  };

  return (
    <>
      <header className="sticky top-3 sm:top-4 z-40 px-3 sm:px-page-margin">
        <div className="max-w-[1120px] mx-auto rounded-full bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant/50 shadow-sm px-3 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <Button
            type="button"
            hoverScale={1}
            tapScale={tokens.scale.press}
            onClick={() => handleNavClick('landing', 'top')}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-full pr-1 cursor-pointer"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-dark-surface p-1 flex items-center justify-center shrink-0">
              <img
                src="/assets/aistudio/Futuristic_Fintech_Monojgram_Logo-Photoroom_89cb0c11.png"
                alt="FinTrack AI logo"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="font-headline text-label-lg sm:text-title-md text-light-on-surface whitespace-nowrap">
              FinTrack AI
            </span>
          </Button>

          {/* Desktop Navigation with gliding Animate UI Highlight */}
          <nav className="hidden lg:flex items-center" aria-label="Primary navigation">
            <Highlight
              hover
              click={false}
              mode="parent"
              transition={highlightSpring}
              className="rounded-full bg-light-surface-container-low"
              containerClassName="flex items-center gap-1"
            >
              {navItems.map((item) => {
                const isActive = item.id === 'faq' && activePage === 'faq';
                return (
                  <HighlightItem key={item.id} value={item.id} asChild>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.page, item.sectionId)}
                      className={`relative z-10 px-3.5 py-1.5 rounded-full font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'text-light-on-surface font-semibold underline decoration-light-secondary decoration-2 underline-offset-4'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {item.label}
                    </button>
                  </HighlightItem>
                );
              })}
            </Highlight>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Language Switcher (shown inline on sm+, moved inside sidebar on xs) */}
            <div className="relative hidden sm:block" ref={langRef}>
              <Button
                type="button"
                hoverScale={1}
                tapScale={tokens.scale.press}
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-label="Select language"
                className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 px-3 sm:px-3.5 py-2 font-body text-label-md text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  language
                </span>
                <span>{language}</span>
              </Button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={menuHidden}
                    animate={{
                      opacity: 1,
                      transform: 'scale(1)',
                      transition: menuTiming,
                    }}
                    exit={{ ...menuHidden, transition: menuTiming }}
                    style={{ transformOrigin: 'top right' }}
                    className="absolute right-0 mt-2 w-40 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-lg py-1.5 z-50"
                  >
                    {LANGUAGES.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          onLanguageChange(item.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left font-body text-label-md flex items-center justify-between hover:bg-light-surface-container-low transition-colors cursor-pointer ${
                          language === item.code
                            ? 'text-light-secondary font-semibold'
                            : 'text-light-on-surface'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-label-sm opacity-70">{item.code}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button
              type="button"
              hoverScale={1}
              tapScale={tokens.scale.press}
              onClick={onOpenDownload}
              className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-3.5 py-1.5 sm:px-5 sm:py-2 font-body text-label-md sm:text-label-lg transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.downloadBtn}
            </Button>

            <Button
              type="button"
              hoverScale={1}
              tapScale={tokens.scale.press}
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Open navigation sidebar"
              aria-expanded={sidebarOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {sidebarOpen ? 'close' : 'menu'}
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile & Tablet Navigation Sidebar Sheet */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation sidebar">
            <motion.div
              initial={{ backgroundColor: 'rgba(20, 19, 19, 0)', backdropFilter: 'blur(0px)' }}
              animate={{
                backgroundColor: 'rgba(20, 19, 19, 0.48)',
                backdropFilter: 'blur(4px)',
                transition: overlayTiming,
              }}
              exit={{
                backgroundColor: 'rgba(20, 19, 19, 0)',
                backdropFilter: 'blur(0px)',
                transition: overlayTiming,
              }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0"
            />

            <motion.aside
              initial={sidebarHidden}
              animate={{ opacity: 1, transform: sidebarShown, transition: sheetTiming }}
              exit={{ ...sidebarHidden, transition: dismissTiming }}
              className="fixed top-0 right-0 bottom-0 w-[min(86vw,340px)] bg-light-surface-container-lowest border-l border-light-outline-variant/50 shadow-2xl flex flex-col justify-between p-5 overflow-y-auto"
            >
              <div className="flex flex-col gap-6">
                {/* Sidebar Header */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-light-outline-variant/40">
                  <button
                    type="button"
                    onClick={() => handleNavClick('landing', 'top')}
                    className="flex items-center gap-2.5 text-left cursor-pointer"
                  >
                    <span className="w-8 h-8 rounded-md bg-dark-surface p-1 flex items-center justify-center shrink-0">
                      <img
                        src="/assets/aistudio/Futuristic_Fintech_Monojgram_Logo-Photoroom_89cb0c11.png"
                        alt="FinTrack AI logo"
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span className="font-headline text-title-md text-light-on-surface">
                      FinTrack AI
                    </span>
                  </button>
                  <Button
                    type="button"
                    hoverScale={1}
                    tapScale={tokens.scale.press}
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Close navigation sidebar"
                    className="w-9 h-9 rounded-full bg-light-surface-container-low hover:bg-light-surface-container flex items-center justify-center text-light-on-surface transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      close
                    </span>
                  </Button>
                </div>

                {/* Sidebar Navigation Links */}
                <nav className="flex flex-col gap-1.5" aria-label="Sidebar navigation">
                  <span className="px-3 pb-1 font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                    Menu
                  </span>
                  {navItems.map((item, idx) => {
                    const isActive = item.id === 'faq' && activePage === 'faq';
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{
                          opacity: 0,
                          filter: blur.icon,
                          transform: reduce ? 'translateX(0px)' : 'translateX(10px)',
                        }}
                        animate={{
                          opacity: 1,
                          filter: 'blur(0px)',
                          transform: 'translateX(0px)',
                          transition: {
                            ...menuTiming,
                            delay: reduce ? 0 : 0.04 * idx,
                          },
                        }}
                        whileTap={{ transform: reduce ? 'scale(1)' : `scale(${scale.choice})` }}
                        onClick={() => handleNavClick(item.page, item.sectionId)}
                        className={`w-full px-3.5 py-3 rounded-xl font-body text-title-md flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-light-surface-container-low text-light-secondary font-semibold'
                            : 'text-light-on-surface hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span className="inline-flex items-center gap-3">
                          <span
                            className={`material-symbols-outlined text-title-md ${
                              isActive ? 'text-light-secondary' : 'text-light-on-surface-variant'
                            }`}
                            aria-hidden="true"
                          >
                            {item.icon}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {item.isProBadge ? (
                          <span className="px-2 py-0.5 rounded-sm bg-accent text-on-accent font-body text-label-sm">
                            2026
                          </span>
                        ) : (
                          <span
                            className="material-symbols-outlined text-label-lg text-light-on-surface-variant"
                            aria-hidden="true"
                          >
                            chevron_right
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </nav>

                {/* Language Picker inside Sidebar */}
                <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant/40">
                  <span className="px-3 font-body text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                    Language
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-light-surface-container-low p-1">
                    {LANGUAGES.map((item) => {
                      const active = language === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => onLanguageChange(item.code)}
                          className={`rounded-lg py-2 px-2 text-center font-body text-label-md transition-colors cursor-pointer ${
                            active
                              ? 'bg-light-surface-container-lowest text-light-on-surface font-semibold shadow-sm'
                              : 'text-light-on-surface-variant hover:text-light-on-surface'
                          }`}
                        >
                          {item.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sidebar Footer CTA */}
              <div className="pt-6 border-t border-light-outline-variant/40 flex flex-col gap-2.5">
                <Button
                  type="button"
                  hoverScale={1}
                  tapScale={tokens.scale.press}
                  onClick={() => {
                    setSidebarOpen(false);
                    onOpenDownload();
                  }}
                  className="w-full rounded-full bg-light-primary text-light-on-primary py-3 px-5 font-body text-label-lg flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>{copy.downloadBtn}</span>
                </Button>
                <p className="text-center font-body text-label-sm text-light-on-surface-variant">
                  Free for iOS and Android · Offline ready
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
