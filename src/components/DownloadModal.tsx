import React, { useEffect, useState } from 'react';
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

interface DownloadModalProps {
  isOpen: boolean;
  initialPlatform?: 'ios' | 'android';
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  initialPlatform,
  onClose,
}) => {
  const [selectedPlatform, setSelectedPlatform] = useState<'ios' | 'android'>(
    initialPlatform ?? 'ios',
  );
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const dialogSpring = useTempoTransition(spring.dialog);
  const dialogFade = useTempoTransition(motionTransition.dialogFade);
  const overlayTiming = useTempoTransition(motionTransition.overlay);
  const dismissTiming = useTempoTransition(motionTransition.dismiss);
  const selectionSpring = useTempoTransition(spring.selection);

  useEffect(() => {
    if (isOpen) {
      setSelectedPlatform(initialPlatform ?? 'ios');
      setSent(false);
    }
  }, [isOpen, initialPlatform]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  const upright = 'perspective(500px) rotateX(0deg) scale(1)';
  const tipped = `perspective(500px) rotateX(-20deg) scale(${scale.dialog})`;
  const hiddenDialog = {
    opacity: 0,
    filter: blur.surface,
    transform: reduce ? upright : tipped,
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ backgroundColor: 'rgba(20, 19, 19, 0)', backdropFilter: 'blur(0px)' }}
            animate={{
              backgroundColor: 'rgba(20, 19, 19, 0.58)',
              backdropFilter: 'blur(4px)',
              transition: overlayTiming,
            }}
            exit={{
              backgroundColor: 'rgba(20, 19, 19, 0)',
              backdropFilter: 'blur(0px)',
              transition: overlayTiming,
            }}
            onClick={onClose}
            className="fixed inset-0"
          />

          <motion.div
            initial={hiddenDialog}
            animate={{
              opacity: 1,
              filter: 'blur(0px)',
              transform: upright,
              transition: { ...dialogSpring, opacity: dialogFade },
            }}
            exit={{ ...hiddenDialog, transition: dismissTiming }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-5 sm:p-8 shadow-2xl flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-dark-surface p-1 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/aistudio/Futuristic_Fintech_Monojgram_Logo-Photoroom_89cb0c11.png"
                    alt="FinTrack AI logo"
                    className="w-full h-full object-contain"
                  />
                </span>
                <div>
                  <h2
                    id="download-modal-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    Get FinTrack AI
                  </h2>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    Free for iOS and Android · 4 AI scans included
                  </p>
                </div>
              </div>
              <Button
                type="button"
                hoverScale={1}
                tapScale={tokens.scale.press}
                onClick={onClose}
                aria-label="Close download modal"
                className="w-8 h-8 rounded-full bg-light-surface-container-low hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </Button>
            </div>

            <Highlight
              mode="parent"
              value={selectedPlatform}
              transition={selectionSpring}
              className="rounded-full bg-light-primary shadow-sm"
              containerClassName="grid grid-cols-2 p-1 rounded-full bg-light-surface-container-low"
            >
              <HighlightItem value="ios" asChild>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlatform('ios');
                    setSent(false);
                  }}
                  className={`relative z-10 rounded-full py-2 px-3 font-body text-label-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    selectedPlatform === 'ios'
                      ? 'text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    phone_iphone
                  </span>
                  <span>iOS App Store</span>
                </button>
              </HighlightItem>
              <HighlightItem value="android" asChild>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlatform('android');
                    setSent(false);
                  }}
                  className={`relative z-10 rounded-full py-2 px-3 font-body text-label-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    selectedPlatform === 'android'
                      ? 'text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    android
                  </span>
                  <span>Google Play</span>
                </button>
              </HighlightItem>
            </Highlight>

            <div className="rounded-lg bg-light-surface-container-low p-4 flex items-center gap-4">
              <div className="w-20 h-20 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 p-2 grid grid-cols-5 grid-rows-5 gap-0.5 shrink-0">
                {Array.from({ length: 25 }).map((_, i) => {
                  const filled =
                    [0, 1, 2, 4, 5, 7, 10, 12, 13, 15, 17, 19, 20, 22, 23, 24].includes(i) ||
                    (selectedPlatform === 'android' && i % 4 === 0);
                  return (
                    <span
                      key={i}
                      className={`rounded-[1px] transition-colors duration-200 ${
                        filled ? 'bg-light-primary' : 'bg-transparent'
                      }`}
                    />
                  );
                })}
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-body text-title-md text-light-on-surface">
                  {selectedPlatform === 'ios' ? 'FinTrack AI for iPhone' : 'FinTrack AI for Android'}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Scan with your phone camera or send a direct install link to your inbox.
                </p>
              </div>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, filter: blur.icon }}
                animate={{ opacity: 1, filter: 'blur(0px)', transition: overlayTiming }}
                className="rounded-lg bg-light-surface-container-low border border-success/30 p-4 flex items-center gap-3"
              >
                <span className="material-symbols-outlined text-title-md text-success" aria-hidden="true">
                  check_circle
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  Install link for{' '}
                  <strong className="font-semibold">
                    {selectedPlatform === 'ios' ? 'App Store' : 'Google Play'}
                  </strong>{' '}
                  sent to <span className="font-mono text-label-md">{email}</span>.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSendLink} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-md text-light-on-surface-variant">
                    Send download link by email
                  </span>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="flex-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 px-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
                    />
                    <Button
                      type="submit"
                      hoverScale={1}
                      tapScale={tokens.scale.press}
                      className="rounded-full bg-accent text-on-accent px-5 py-2 font-body text-label-lg font-medium hover:brightness-95 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Send link
                    </Button>
                  </div>
                </label>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
