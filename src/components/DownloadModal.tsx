import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import {
  blur,
  scale,
  spring,
  transition as motionTransition,
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import { BrandLogo } from './BrandLogo';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const dialogSpring = useTempoTransition(spring.dialog);
  const dialogFade = useTempoTransition(motionTransition.dialogFade);
  const overlayTiming = useTempoTransition(motionTransition.overlay);
  const dismissTiming = useTempoTransition(motionTransition.dismiss);

  useEffect(() => {
    if (isOpen) {
      setSent(false);
      setCopied(false);
    }
  }, [isOpen]);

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

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const upright = 'perspective(500px) rotateX(0deg) scale(1)';
  const tipped = `perspective(500px) rotateX(-20deg) scale(${scale.dialog})`;
  const hiddenDialog = {
    opacity: 0,
    filter: reduce ? 'blur(0px)' : blur.icon,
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: overlayTiming }}
            exit={{ opacity: 0, transition: dismissTiming }}
            onClick={onClose}
            className="absolute inset-0 bg-dark-surface/70 backdrop-blur-sm"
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
                <BrandLogo surface="light" className="w-10 h-10 rounded-xl" />
                <div>
                  <h2
                    id="download-modal-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    Download FinTrack AI
                  </h2>
                  <p className="font-body text-label-md text-light-on-surface-variant">
                    Free to get started · Works offline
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

            <div className="rounded-lg bg-light-surface-container-low p-4 flex flex-col gap-3">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Copy the FinTrack AI link directly or send yourself a download link by email to start tracking expenses right away.
              </p>
              <Button
                type="button"
                hoverScale={1}
                tapScale={tokens.scale.press}
                onClick={handleCopyLink}
                className="w-full rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-body text-label-lg font-medium inline-flex items-center justify-center gap-2 hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'Link copied' : 'Copy download link'}</span>
              </Button>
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
                  Download link requested for{' '}
                  <span className="font-mono text-label-md">{email}</span>.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSendLink} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="font-body text-label-md text-light-on-surface-variant">
                    Or send download link by email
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
