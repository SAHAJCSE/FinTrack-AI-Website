/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import {
  ScrollProgress,
  ScrollProgressProvider,
} from '@animate-ui/react/primitives/scroll-progress';
import { DownloadModal } from './components/DownloadModal';
import { FaqPage } from './components/FaqPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { LanguageCode, PageView } from './data/fintrackData';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('landing');
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [downloadModal, setDownloadModal] = useState<{
    open: boolean;
    platform?: 'ios' | 'android';
  }>({ open: false });

  const handleNavigate = useCallback(
    (page: PageView, sectionId?: string) => {
      const switchingPages = activePage !== page;
      setActivePage(page);

      requestAnimationFrame(() => {
        if (sectionId) {
          const scrollTarget = () => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          };

          if (switchingPages) {
            setTimeout(scrollTarget, 50);
          } else {
            scrollTarget();
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    },
    [activePage],
  );

  const handleOpenDownload = useCallback((platform?: 'ios' | 'android') => {
    setDownloadModal({ open: true, platform });
  }, []);

  return (
    <AnimateUIProvider reducedMotion="user">
      <ScrollProgressProvider global>
        <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface overflow-x-clip">
          <div className="fixed top-0 left-0 right-0 z-50 h-0.5 pointer-events-none">
            <ScrollProgress
              mode="scaleX"
              className="h-full w-full bg-gradient-to-r from-light-secondary via-accent to-light-secondary"
            />
          </div>

          <Header
            activePage={activePage}
            language={language}
            onLanguageChange={setLanguage}
            onNavigate={handleNavigate}
            onOpenDownload={() => handleOpenDownload()}
          />

          {activePage === 'landing' ? (
            <LandingPage
              language={language}
              onNavigate={handleNavigate}
              onOpenDownload={handleOpenDownload}
            />
          ) : (
            <FaqPage language={language} onOpenDownload={handleOpenDownload} />
          )}

          <Footer
            language={language}
            onLanguageChange={setLanguage}
            onNavigate={handleNavigate}
            onOpenDownload={() => handleOpenDownload()}
          />

          <DownloadModal
            isOpen={downloadModal.open}
            initialPlatform={downloadModal.platform}
            onClose={() => setDownloadModal({ open: false })}
          />
        </div>
      </ScrollProgressProvider>
    </AnimateUIProvider>
  );
}
