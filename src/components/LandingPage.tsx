import React, { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { Shine } from '@animate-ui/react/primitives/effects/shine';
import { Tilt, TiltContent } from '@animate-ui/react/primitives/effects/tilt';
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number';
import {
  spring as motionSpring,
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import {
  COMPARISON_ROWS,
  FEATURE_GRID,
  IMAGES,
  LANDING_FAQS,
  LanguageCode,
  LOCALIZED_HERO_COPY,
  PageView,
} from '../data/fintrackData';
import { PhoneMockup } from './PhoneMockup';
import { SafeImage } from './SafeImage';
import {
  CardReveal,
  EASE_OUT_EXPO,
  SubtextReveal,
  TextReveal,
} from './MotionPrimitives';

interface LandingPageProps {
  language: LanguageCode;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenDownload: (platform?: 'ios' | 'android') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  language,
  onNavigate,
  onOpenDownload,
}) => {
  const copy = LOCALIZED_HERO_COPY[language];
  const prefersReducedMotion = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const progressSpring = useTempoTransition(motionSpring.progress);
  const phoneStageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: phoneStageRef,
    offset: ['start end', 'end start'],
  });

  const springConfig = { stiffness: 120, damping: 24, mass: 0.5 };
  const phoneY = useSpring(
    useTransform(scrollYProgress, [0, 0.35, 1], [18, 0, -56]),
    springConfig,
  );
  const phoneScale = useSpring(
    useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.96, 1.01, 1.04, 0.96]),
    springConfig,
  );
  const phoneRotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [6, 0, -4, -9]),
    springConfig,
  );
  const leftCardX = useSpring(
    useTransform(scrollYProgress, [0, 0.4, 1], [-16, 0, -26]),
    springConfig,
  );
  const rightCardX = useSpring(
    useTransform(scrollYProgress, [0, 0.4, 1], [16, 0, 26]),
    springConfig,
  );
  const peekCardY = useSpring(
    useTransform(scrollYProgress, [0, 0.4, 1], [24, 0, -32]),
    springConfig,
  );

  // Interactive micro-demos inside Landing Page Bento cards
  const [monthlySpent, setMonthlySpent] = useState(360.4);
  const monthlyLimit = 1500;
  const usedPct = Math.min(100, Math.round((monthlySpent / monthlyLimit) * 100));

  const [voiceActive, setVoiceActive] = useState(false);
  const [receiptScanned, setReceiptScanned] = useState(false);
  const [widgetSpent, setWidgetSpent] = useState(2815.3);

  const handleVoiceSimulate = () => {
    setVoiceActive((prev) => !prev);
  };

  return (
    <main id="top" className="flex-1">
      {/* Band 1: Hero Section + Phone Mockup */}
      <section className="relative pt-12 sm:pt-16 pb-16 px-4 sm:px-page-margin overflow-hidden">
        {/* Top-left & bottom-right green gradient glow */}
        <div
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="absolute -top-36 -left-36 w-[560px] h-[560px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(181, 241, 57, 0.32) 0%, rgba(71, 161, 27, 0.16) 45%, transparent 72%)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="absolute -bottom-32 -right-36 w-[600px] h-[600px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(71, 161, 27, 0.24) 0%, rgba(181, 241, 57, 0.22) 45%, transparent 72%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1120px] mx-auto flex flex-col items-center text-center gap-6">
          <TextReveal
            as="h1"
            immediate
            text={copy.headline}
            className="font-headline text-display-lg-mobile sm:text-display-lg text-light-on-surface max-w-2xl text-balance"
          />
          <SubtextReveal
            immediate
            delay={0.22}
            className="font-body text-body-lg text-light-on-surface-variant max-w-xl text-pretty"
          >
            {copy.subhead}
          </SubtextReveal>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <Button
              type="button"
              hoverScale={1}
              tapScale={tokens.scale.press}
              onClick={() => onOpenDownload('ios')}
              className="inline-flex items-center gap-3 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg transition-colors duration-state-change hover:bg-light-primary-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                phone_iphone
              </span>
              <span className="text-left leading-tight">
                <span className="block text-label-sm text-dark-on-surface-variant">
                  Download on the
                </span>
                <span className="block text-label-lg text-light-on-primary">App Store</span>
              </span>
            </Button>
            <Button
              type="button"
              hoverScale={1}
              tapScale={tokens.scale.press}
              onClick={() => onOpenDownload('android')}
              className="inline-flex items-center gap-3 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body text-label-lg transition-colors duration-state-change hover:bg-light-primary-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                play_arrow
              </span>
              <span className="text-left leading-tight">
                <span className="block text-label-sm text-dark-on-surface-variant">Get it on</span>
                <span className="block text-label-lg text-light-on-primary">Google Play</span>
              </span>
            </Button>
          </motion.div>

          {/* Center Phone Mockup + Flanked Cards with Scroll-Based Depth & Parallax */}
          <div
            ref={phoneStageRef}
            className="w-full pt-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-6"
            style={{ perspective: '1200px' }}
          >
            {/* Left subtle peek card */}
            <motion.div
              initial={{ opacity: 0, x: -24, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: EASE_OUT_EXPO }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              style={prefersReducedMotion ? undefined : { x: leftCardX, y: peekCardY }}
              className="hidden lg:block lg:col-span-3 rounded-xl bg-light-surface-container-lowest/85 backdrop-blur-sm border border-light-outline-variant/40 p-5 text-left shadow-sm transition-shadow duration-300 hover:shadow-md will-change-transform"
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  Lisbon Weekend
                </span>
                <span className="material-symbols-outlined text-label-lg text-success" aria-hidden="true">
                  check_circle
                </span>
              </div>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                Settled · $142.80
              </p>
              <p className="font-body text-label-md text-light-on-surface-variant pt-2">
                Last updated · Yesterday
              </p>
            </motion.div>

            {/* Main Center iPhone Frame */}
            <motion.div
              initial={{ opacity: 0, y: 42, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_OUT_EXPO }}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: phoneY,
                      scale: phoneScale,
                      rotateX: phoneRotateX,
                      transformStyle: 'preserve-3d',
                    }
              }
              className="lg:col-span-6 w-full flex justify-center will-change-transform"
            >
              <PhoneMockup />
            </motion.div>

            {/* Right subtle peek card */}
            <motion.div
              initial={{ opacity: 0, x: 24, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: EASE_OUT_EXPO }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              style={prefersReducedMotion ? undefined : { x: rightCardX, y: peekCardY }}
              className="hidden lg:block lg:col-span-3 rounded-xl bg-light-surface-container-lowest/85 backdrop-blur-sm border border-light-outline-variant/40 p-5 text-left shadow-sm transition-shadow duration-300 hover:shadow-md will-change-transform"
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  Home Groceries
                </span>
                <span
                  className="material-symbols-outlined text-label-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </div>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                Alex owes you $64.20
              </p>
              <p className="font-body text-label-md text-light-on-surface-variant pt-2">
                Last updated · Friday
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Band 2: 3-Step Workflow + Budgets & Voice Entry */}
      <section id="steps" className="py-section px-4 sm:px-page-margin">
        <div className="max-w-[1120px] mx-auto flex flex-col gap-12">
          {/* 3-Step Card */}
          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 self-start rounded-full bg-light-surface-container-lowest border border-light-outline-variant/50 px-3.5 py-1.5"
            >
              <span className="w-4 h-4 rounded-sm bg-gradient-to-br from-accent to-light-secondary inline-flex items-center justify-center text-on-accent">
                <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                  auto_awesome
                </span>
              </span>
              <span className="font-body text-label-md text-light-on-surface">
                Everything organized in <strong className="font-semibold">3 steps</strong>:
              </span>
            </motion.div>

            <CardReveal
              as="div"
              hoverLift={false}
              className="grid grid-cols-1 md:grid-cols-3 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant/40 shadow-sm overflow-hidden"
            >
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
                className="p-7 sm:p-8 flex flex-col gap-5"
              >
                <span className="w-7 h-7 rounded-full bg-light-surface-container-low font-mono text-label-md text-light-on-surface flex items-center justify-center">
                  1
                </span>
                <div className="h-28 rounded-lg bg-light-surface-container-low p-4 flex items-center justify-center gap-3">
                  <div className="rounded-md bg-accent text-on-accent px-3 py-2 text-label-md font-medium shadow-sm">
                    Trip
                  </div>
                  <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/50 px-3 py-2 text-label-md font-medium text-light-on-surface shadow-sm">
                    Couple
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-title-md text-light-on-surface pb-1">
                    Create a space
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    For solo tracking, shared household bills, or your next group trip.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
                className="p-7 sm:p-8 flex flex-col gap-5"
              >
                <span className="w-7 h-7 rounded-full bg-light-surface-container-low font-mono text-label-md text-light-on-surface flex items-center justify-center">
                  2
                </span>
                <div className="h-28 rounded-lg bg-light-surface-container-low p-3 flex flex-col justify-center gap-2">
                  <div className="rounded-md bg-light-surface-container-lowest px-3 py-1.5 flex items-center justify-between text-label-md shadow-sm">
                    <span className="text-light-on-surface">Bob&apos;s Bistro</span>
                    <span className="font-mono text-light-on-surface tabular-nums">US$ 90.00</span>
                  </div>
                  <div className="rounded-md bg-light-surface-container-lowest px-3 py-1.5 flex items-center justify-between text-label-md shadow-sm">
                    <span className="text-light-on-surface">City Bakery</span>
                    <span className="font-mono text-light-on-surface tabular-nums">US$ 60.25</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-headline text-title-md text-light-on-surface pb-1">
                    Log each expense
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Type it, speak it to FinTrack AI, or scan the receipt in seconds.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.23, ease: EASE_OUT_EXPO }}
                className="p-7 sm:p-8 flex flex-col gap-5"
              >
                <span className="w-7 h-7 rounded-full bg-light-surface-container-low font-mono text-label-md text-light-on-surface flex items-center justify-center">
                  3
                </span>
                <div className="h-28 rounded-lg bg-light-surface-container-low p-4 flex items-center justify-center gap-3">
                  <SafeImage
                    src={IMAGES.heroCoupleTrip}
                    alt="Alex"
                    className="w-11 h-11 rounded-md object-cover"
                    fallbackIcon="person"
                  />
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-light-secondary text-on-accent flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      sync_alt
                    </span>
                  </span>
                  <SafeImage
                    src={IMAGES.voiceEntryWoman}
                    alt="Maya"
                    className="w-11 h-11 rounded-md object-cover"
                    fallbackIcon="person"
                  />
                </div>
                <div>
                  <h3 className="font-headline text-title-md text-light-on-surface pb-1">
                    Settle up
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    AI simplifies transfers and shows clear balances at a glance.
                  </p>
                </div>
              </motion.div>
            </CardReveal>

            {/* 3 Trust Items */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.15, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 pt-2 text-label-md text-light-on-surface-variant"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  payments
                </span>
                <span>75 currencies</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  wifi_off
                </span>
                <span>Works offline</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Free to get started</span>
              </span>
            </motion.div>
          </div>

          {/* Budgets & Voice Entry 2-Col Bento */}
          <div className="flex flex-col items-center text-center gap-4 pt-4">
            <TextReveal
              as="h2"
              text="More control every day and on every trip."
              className="font-headline text-display-md-mobile sm:text-display-md text-light-on-surface max-w-xl text-balance"
            />
            <SubtextReveal
              delay={0.14}
              className="font-body text-body-lg text-light-on-surface-variant max-w-lg"
            >
              Smart tools for organizing everyday spending and keeping travel budgets on track.
            </SubtextReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Card 1: Smart Budgets */}
            <CardReveal
              delay={0}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 flex flex-col justify-between gap-5"
            >
              <div className="rounded-lg bg-light-surface-container-low p-6 flex flex-col justify-center min-h-[240px]">
                <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 p-5 shadow-sm flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-label-lg text-light-on-surface">
                      Monthly Budget
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setMonthlySpent((prev) => (prev >= 1200 ? 360.4 : Number((prev + 95).toFixed(2))))
                      }
                      title="Simulate adding a $95 expense"
                      className="font-body text-label-sm text-light-on-surface-variant rounded-full bg-light-surface-container-low hover:bg-light-surface-container px-2.5 py-1 transition-colors cursor-pointer"
                    >
                      Dec 1–31 · +$95
                    </button>
                  </div>
                  <p className="font-mono text-headline-md text-light-on-surface tabular-nums flex items-baseline gap-1.5 flex-wrap">
                    <span>
                      $
                      <SlidingNumber
                        number={monthlySpent}
                        decimalPlaces={2}
                        thousandSeparator=","
                        initiallyStable
                        inView
                      />
                    </span>
                    <span className="text-light-on-surface-variant text-body-lg">/ $1,500.00</span>
                  </p>
                  <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                    <motion.div
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-light-secondary to-accent"
                      initial={{ transform: `scaleX(${usedPct / 100})` }}
                      animate={{ transform: `scaleX(${usedPct / 100})` }}
                      transition={progressSpring}
                    />
                  </div>
                  <p className="font-body text-label-md text-light-on-surface-variant tabular-nums">
                    You&apos;ve used {usedPct}% of the monthly budget, averaging $
                    {(monthlySpent / 3).toFixed(2)} per day.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-surface"
                    aria-hidden="true"
                  >
                    pie_chart
                  </span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Smart AI Budgets
                  </h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  <strong className="font-semibold text-light-on-surface">
                    Stay ahead of spending.
                  </strong>{' '}
                  Set daily, monthly, or total group limits with proactive AI pace alerts.
                </p>
              </div>
            </CardReveal>

            {/* Card 2: Voice Entry */}
            <CardReveal
              delay={0.1}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 flex flex-col justify-between gap-5"
            >
              <div className="relative rounded-lg overflow-hidden min-h-[240px]">
                <SafeImage
                  src={IMAGES.voiceEntryWoman}
                  alt="Woman recording voice expense with FinTrack AI"
                  className="w-full h-64 object-cover"
                  fallbackIcon="mic"
                  fallbackLabel="Voice Expense Entry"
                />
                <button
                  type="button"
                  onClick={handleVoiceSimulate}
                  className="absolute inset-x-6 bottom-6 rounded-full bg-dark-surface/90 hover:bg-dark-surface text-dark-on-surface px-4 py-2.5 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-accent"
                    aria-hidden="true"
                  >
                    graphic_eq
                  </span>
                  <span className="font-mono text-label-md tabular-nums">
                    {voiceActive
                      ? 'Parsed · Groceries $180.00 (50/50 Alex)'
                      : 'Listening · 00:04'}
                  </span>
                </button>
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-surface"
                    aria-hidden="true"
                  >
                    mic
                  </span>
                  <h3 className="font-headline text-title-md text-light-on-surface">Voice entry</h3>
                  <span className="px-2 py-0.5 rounded-sm bg-accent text-on-accent font-body text-label-sm">
                    PRO
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  <strong className="font-semibold text-light-on-surface">
                    &quot;I paid $180 at the grocery store. Split it with Alex.&quot;
                  </strong>{' '}
                  Done. Recorded and categorized without typing.
                </p>
              </div>
            </CardReveal>
          </div>
        </div>
      </section>

      {/* Band 3: 4 Core Bento Cards (Offline, Recurring, Transparency, Receipt Scanner) */}
      <section className="py-section px-4 sm:px-page-margin">
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Works offline */}
          <CardReveal
            delay={0}
            className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 flex flex-col justify-between gap-5"
          >
            <div className="relative rounded-lg overflow-hidden min-h-[240px]">
              <SafeImage
                src={IMAGES.offlineHikingMountain}
                alt="Travelers hiking on a mountain ridge"
                className="w-full h-64 object-cover"
                fallbackIcon="landscape"
                fallbackLabel="Offline Travel Sync"
              />
              <div className="absolute top-6 inset-x-4 sm:inset-x-8 rounded-lg bg-light-surface-container-lowest/95 px-4 py-3 shadow-md flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-light-secondary text-on-accent flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      restaurant
                    </span>
                  </span>
                  <div>
                    <p className="font-body text-label-lg text-light-on-surface">Food</p>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      You paid $200.50
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-body text-label-sm text-success">Lent</p>
                  <p className="font-mono text-title-md text-light-on-surface tabular-nums">
                    $100.25
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface"
                  aria-hidden="true"
                >
                  wifi_off
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Works offline
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                <strong className="font-semibold text-light-on-surface">
                  On the plane, on the road, or anywhere without signal.
                </strong>{' '}
                Log expenses as usual and FinTrack AI syncs automatically when you reconnect.
              </p>
            </div>
          </CardReveal>

          {/* Recurring & installments */}
          <CardReveal
            delay={0.09}
            className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 flex flex-col justify-between gap-5"
          >
            <div className="rounded-lg bg-light-surface-container-low p-6 flex flex-col justify-center gap-3 min-h-[240px]">
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 px-4 py-3 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-light-secondary text-on-accent flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      home
                    </span>
                  </span>
                  <div>
                    <p className="font-body text-label-lg text-light-on-surface">Airbnb Lisbon</p>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Installment · 1 of 4
                    </p>
                  </div>
                </div>
                <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">
                  Sat 2
                </span>
              </div>
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 px-4 py-3 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      apartment
                    </span>
                  </span>
                  <div>
                    <p className="font-body text-label-lg text-light-on-surface">Rent</p>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Monthly recurring
                    </p>
                  </div>
                </div>
                <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">
                  Tue 5
                </span>
              </div>
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 px-4 py-3 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      subscriptions
                    </span>
                  </span>
                  <div>
                    <p className="font-body text-label-lg text-light-on-surface">Cloud Workspace</p>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Monthly recurring
                    </p>
                  </div>
                </div>
                <span className="font-mono text-label-md text-light-on-surface-variant tabular-nums">
                  Mon 18
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface"
                  aria-hidden="true"
                >
                  autorenew
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Recurring &amp; installments
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                <strong className="font-semibold text-light-on-surface">
                  Rent, utilities, subscriptions, and installments.
                </strong>{' '}
                Set it up once and let FinTrack AI record it automatically every month.
              </p>
            </div>
          </CardReveal>

          {/* Full transparency */}
          <CardReveal
            delay={0.14}
            className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 flex flex-col justify-between gap-5"
          >
            <div className="rounded-lg bg-light-surface-container-low p-6 flex flex-col justify-center min-h-[240px]">
              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/40 p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="material-symbols-outlined text-title-md text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      edit
                    </span>
                    <div>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        Alex R. · Today, 10:01
                      </p>
                      <p className="font-body text-label-lg text-light-on-surface">
                        Edited the title: HBO → Netflix
                      </p>
                    </div>
                  </div>
                  <span
                    className="material-symbols-outlined text-label-lg text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    attach_money
                  </span>
                  <div>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Alex R. · Today, 10:00
                    </p>
                    <p className="font-body text-label-lg text-light-on-surface tabular-nums">
                      Edited the amount: $18 → $42
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-title-md text-light-secondary"
                    aria-hidden="true"
                  >
                    add_circle
                  </span>
                  <div>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      You · Today, 8:00
                    </p>
                    <p className="font-body text-label-lg text-light-on-surface">
                      Added the expense: HBO
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Full transparency
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                <strong className="font-semibold text-light-on-surface">
                  See who created, edited, or deleted an expense.
                </strong>{' '}
                Every change is logged with date and timestamp.
              </p>
            </div>
          </CardReveal>

          {/* Receipt scanner */}
          <CardReveal
            delay={0.22}
            className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-6 flex flex-col justify-between gap-5"
          >
            <div
              onClick={() => setReceiptScanned((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setReceiptScanned((prev) => !prev);
                }
              }}
              aria-label="Toggle receipt scan preview"
              className="relative rounded-lg overflow-hidden min-h-[240px] cursor-pointer group"
            >
              <SafeImage
                src={IMAGES.receiptScannerHands}
                alt="Hands scanning a cafe receipt with FinTrack AI"
                className="w-full h-64 object-cover"
                fallbackIcon="receipt_long"
                fallbackLabel="AI Receipt Scanner"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className={`w-36 h-44 border-2 rounded-md transition-colors ${
                    receiptScanned ? 'border-accent bg-dark-surface/75 p-3 flex flex-col justify-between' : 'border-dark-primary/80'
                  }`}
                >
                  {receiptScanned && (
                    <>
                      <span className="font-mono text-label-sm text-accent">Extracted</span>
                      <div className="text-dark-on-surface">
                        <p className="font-body text-label-md font-semibold">Cafe Lisboa</p>
                        <p className="font-mono text-title-md tabular-nums">$28.40</p>
                        <p className="font-body text-label-sm text-dark-on-surface-variant">
                          Tax $2.40 · Dining
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface"
                  aria-hidden="true"
                >
                  receipt_long
                </span>
                <h3 className="font-headline text-title-md text-light-on-surface">
                  AI Receipt scanner
                </h3>
                <span className="px-2 py-0.5 rounded-sm bg-accent text-on-accent font-body text-label-sm">
                  PRO
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                <strong className="font-semibold text-light-on-surface">
                  Photograph any receipt from groceries, cafes, or hotels.
                </strong>{' '}
                FinTrack AI extracts line items, tax, and date automatically.
              </p>
            </div>
          </CardReveal>
        </div>
      </section>

      {/* Band 4: 12-Feature Grid + Widgets Section */}
      <section id="features" className="py-section px-4 sm:px-page-margin">
        <div className="max-w-[1120px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col items-center text-center gap-3">
            <TextReveal
              as="h2"
              text="Features that simplify every expense."
              className="font-headline text-display-md-mobile sm:text-display-md text-light-on-surface max-w-lg text-balance"
            />
            <SubtextReveal
              delay={0.14}
              className="font-body text-body-lg text-light-on-surface-variant"
            >
              Get more control over personal, household, and travel finances.
            </SubtextReveal>
          </div>

          <CardReveal
            as="div"
            hoverLift={false}
            className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 overflow-hidden shadow-sm"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:grid-flow-row border-collapse">
              {FEATURE_GRID.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: (idx % 3) * 0.05 + Math.floor(idx / 3) * 0.04,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`p-7 flex flex-col gap-2.5 border-light-outline-variant/40 transition-colors duration-200 hover:bg-light-surface-container-low/45 ${
                    idx % 3 !== 2 ? 'lg:border-r' : ''
                  } ${idx < 9 ? 'lg:border-b' : ''} ${
                    idx % 2 === 0 ? 'sm:border-r lg:border-r-0' : ''
                  } ${idx < 10 ? 'sm:border-b lg:border-b-0' : ''}`}
                >
                  <span
                    className="material-symbols-outlined text-headline-md text-light-on-surface"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </span>
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      {feature.title}
                    </h3>
                    {feature.isPro && (
                      <span className="px-2 py-0.5 rounded-sm bg-accent text-on-accent font-body text-label-sm">
                        PRO
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Widgets Row inside same container */}
            <div
              id="widgets"
              className="border-t border-light-outline-variant/40 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-10 bg-light-surface-container-low/40"
            >
              <div className="lg:col-span-6 flex justify-center">
                <CardReveal
                  delay={0.08}
                  className="w-full max-w-[360px] rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-5 shadow-md flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <SafeImage
                        src={IMAGES.heroCoupleTrip}
                        alt="Rio de Janeiro"
                        className="w-9 h-9 rounded-md object-cover"
                        fallbackIcon="flight"
                      />
                      <div>
                        <p className="font-body text-label-sm text-light-on-surface-variant">
                          Space
                        </p>
                        <p className="font-headline text-title-md text-light-on-surface">
                          Rio de Janeiro
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setWidgetSpent((prev) => Number((prev + 45).toFixed(2)))}
                        aria-label="Quick voice log on widget"
                        className="w-8 h-8 rounded-full bg-light-surface-container-low hover:bg-light-surface-container flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          mic
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setWidgetSpent((prev) => Number((prev + 62.5).toFixed(2)))}
                        aria-label="Quick receipt scan on widget"
                        className="w-8 h-8 rounded-full bg-light-surface-container-low hover:bg-light-surface-container flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          document_scanner
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setWidgetSpent((prev) => Number((prev + 25).toFixed(2)))}
                        aria-label="Quick add expense on widget"
                        className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          add
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="rounded-lg bg-light-surface-container-low p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-label-sm text-light-on-surface-variant">
                      <span>Budget · Monthly</span>
                      <span>Dec 1–31</span>
                    </div>
                    <p className="font-mono text-headline-md text-light-on-surface tabular-nums flex items-baseline gap-1.5 flex-wrap">
                      <span>
                        $
                        <SlidingNumber
                          number={widgetSpent}
                          decimalPlaces={2}
                          thousandSeparator=","
                          initiallyStable
                          inView
                        />
                      </span>
                      <span className="text-body-md text-light-on-surface-variant">/ $7,500.00</span>
                    </p>
                    <div className="w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden">
                      <motion.div
                        className="h-full w-full origin-left rounded-full bg-gradient-to-r from-light-secondary to-accent"
                        initial={{ transform: `scaleX(${Math.min(1, widgetSpent / 7500)})` }}
                        animate={{ transform: `scaleX(${Math.min(1, widgetSpent / 7500)})` }}
                        transition={progressSpring}
                      />
                    </div>
                    <p className="font-body text-label-sm text-light-on-surface-variant tabular-nums">
                      Used {((widgetSpent / 7500) * 100).toFixed(2)}%, average of $
                      {(widgetSpent / 15).toFixed(2)} per day.
                    </p>
                  </div>
                </CardReveal>
              </div>
              <div className="lg:col-span-6 flex flex-col gap-3">
                <div className="inline-flex items-center gap-2">
                  <span className="w-6 h-6 rounded-sm bg-gradient-to-br from-accent to-light-secondary text-on-accent flex items-center justify-center">
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      widgets
                    </span>
                  </span>
                  <span className="font-body text-label-lg text-light-on-surface">Widgets</span>
                </div>
                <TextReveal
                  as="h3"
                  text="Full control right on your home screen."
                  className="font-headline text-headline-lg text-light-on-surface text-balance"
                />
                <SubtextReveal
                  delay={0.14}
                  className="font-body text-body-lg text-light-on-surface-variant"
                >
                  Track live group balances, recent expenses, and AI budget pace without even opening the app.
                </SubtextReveal>
              </div>
            </div>
          </CardReveal>
        </div>
      </section>

      {/* Band 5: Comparison Table */}
      <section id="comparison" className="py-section px-4 sm:px-page-margin">
        <div className="max-w-[1120px] mx-auto flex flex-col gap-8 items-center">
          <div className="text-center flex flex-col gap-3 max-w-2xl items-center">
            <TextReveal
              as="h2"
              text="Why people are switching to FinTrack AI."
              className="font-headline text-display-md-mobile sm:text-display-md text-light-on-surface text-balance"
            />
            <SubtextReveal
              delay={0.14}
              className="font-body text-body-lg text-light-on-surface-variant"
            >
              Import your history and unlock AI budgets, currency conversion, voice entry, and receipt scanning.
            </SubtextReveal>
          </div>

          <CardReveal
            as="div"
            hoverLift={false}
            delay={0.08}
            className="w-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 overflow-hidden shadow-sm"
          >
            {/* Mobile Responsive Stacked Row Cards (< md) */}
            <div className="md:hidden flex flex-col divide-y divide-light-outline-variant/40">
              <div className="p-4 bg-light-surface-container-low/60 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-md bg-dark-surface p-1 flex items-center justify-center shrink-0">
                    <img
                      src="/assets/aistudio/Futuristic_Fintech_Monojgram_Logo-Photoroom_89cb0c11.png"
                      alt="FinTrack AI logo"
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <div>
                    <span className="block font-headline text-title-md text-light-on-surface">
                      FinTrack AI vs Legacy
                    </span>
                    <span className="block font-mono text-label-sm text-light-on-surface-variant">
                      2026 Feature Comparison
                    </span>
                  </div>
                </div>
                <span className="rounded-full bg-accent text-on-accent px-2.5 py-1 font-body text-label-sm font-medium whitespace-nowrap">
                  More features
                </span>
              </div>

              {COMPARISON_ROWS.map((row) => (
                <div key={row.label} className="p-4 flex flex-col gap-3">
                  <div className="flex items-center gap-2 font-body text-title-md text-light-on-surface">
                    <span
                      className="material-symbols-outlined text-title-md text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      {row.icon}
                    </span>
                    <span>{row.label}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-lg bg-dark-surface text-dark-on-surface p-3 flex flex-col gap-1">
                      <span className="font-body text-label-sm text-accent">FinTrack AI</span>
                      <span
                        className={`inline-flex items-start gap-1.5 font-body text-body-md ${
                          row.isMono ? 'font-mono tabular-nums' : ''
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-label-lg text-accent shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check
                        </span>
                        <span>{row.fintrackValue}</span>
                      </span>
                    </div>
                    <div className="rounded-lg bg-light-surface-container-low text-light-on-surface-variant p-3 flex flex-col gap-1">
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        Legacy Apps
                      </span>
                      <span
                        className={`text-body-md ${
                          row.isMono ? 'font-mono tabular-nums' : 'font-body'
                        }`}
                      >
                        {row.legacyValue}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="p-4 flex flex-col gap-3 bg-light-surface-container-low/30">
                <div className="flex items-center gap-2 font-body text-title-md text-light-on-surface">
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-surface-variant"
                    aria-hidden="true"
                  >
                    widgets
                  </span>
                  <span>Home screen widgets</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg bg-dark-surface text-dark-on-surface p-3 flex flex-col gap-1">
                    <span className="font-body text-label-sm text-accent">FinTrack AI</span>
                    <span className="inline-flex items-center gap-1.5 font-body text-body-md">
                      <span className="material-symbols-outlined text-label-lg text-accent" aria-hidden="true">
                        check
                      </span>
                      <span>Yes</span>
                    </span>
                  </div>
                  <div className="rounded-lg bg-light-surface-container-low text-light-on-surface-variant p-3 flex flex-col gap-1">
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      Legacy Apps
                    </span>
                    <span className="font-body text-body-md">Unavailable</span>
                  </div>
                </div>
                <Button
                  type="button"
                  hoverScale={1}
                  tapScale={tokens.scale.press}
                  onClick={() => onOpenDownload()}
                  className="w-full rounded-full bg-light-primary text-light-on-primary py-3 px-6 font-body text-label-lg text-center hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Download free
                </Button>
              </div>
            </div>

            {/* Desktop & Tablet Responsive Comparison Table (md+) */}
            <table className="hidden md:table w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant/40">
                  <th
                    scope="col"
                    className="p-4 lg:p-6 font-body text-label-lg text-light-on-surface-variant w-[38%]"
                  >
                    Features
                  </th>
                  <th scope="col" className="p-4 lg:p-6 bg-dark-surface text-dark-on-surface w-[36%]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="/assets/aistudio/Futuristic_Fintech_Monojgram_Logo-Photoroom_89cb0c11.png"
                          alt="FinTrack AI logo"
                          className="w-8 h-8 object-contain shrink-0"
                        />
                        <div>
                          <span className="block font-headline text-title-md text-dark-on-surface">
                            FinTrack AI
                          </span>
                          <span className="block font-mono text-label-sm text-dark-on-surface-variant">
                            2026
                          </span>
                        </div>
                      </div>
                      <span className="rounded-full bg-dark-surface-container-high px-3 py-1 font-body text-label-sm text-dark-on-surface whitespace-nowrap">
                        More features
                      </span>
                    </div>
                  </th>
                  <th scope="col" className="p-4 lg:p-6 font-body text-title-md text-light-on-surface w-[26%]">
                    <span className="block">Legacy Apps</span>
                    <span className="block font-mono text-label-sm text-light-on-surface-variant">
                      2026
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.label}
                    className="transition-colors duration-200 hover:bg-light-surface-container-low/45"
                  >
                    <td className="p-4 lg:p-5 font-body text-body-md text-light-on-surface-variant">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                          {row.icon}
                        </span>
                        <span>{row.label}</span>
                      </span>
                    </td>
                    <td className="p-4 lg:p-5 bg-dark-surface text-dark-on-surface font-body text-body-md">
                      <span
                        className={`inline-flex items-center gap-2 ${
                          row.isMono ? 'font-mono tabular-nums' : ''
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-title-md text-accent shrink-0"
                          aria-hidden="true"
                        >
                          check
                        </span>
                        <span>{row.fintrackValue}</span>
                      </span>
                    </td>
                    <td
                      className={`p-4 lg:p-5 text-body-md text-light-on-surface-variant ${
                        row.isMono ? 'font-mono tabular-nums' : 'font-body'
                      }`}
                    >
                      {row.legacyValue}
                    </td>
                  </tr>
                ))}
                <tr className="transition-colors duration-200 hover:bg-light-surface-container-low/45">
                  <td className="p-4 lg:p-5 font-body text-body-md text-light-on-surface-variant align-top">
                    <span className="inline-flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                        widgets
                      </span>
                      <span>Home screen widgets</span>
                    </span>
                  </td>
                  <td className="p-4 lg:p-5 bg-dark-surface text-dark-on-surface">
                    <div className="flex flex-col gap-3">
                      <span className="inline-flex items-center gap-2 font-body text-body-md">
                        <span
                          className="material-symbols-outlined text-title-md text-accent shrink-0"
                          aria-hidden="true"
                        >
                          check
                        </span>
                        <span>Yes</span>
                      </span>
                      <Button
                        type="button"
                        hoverScale={1}
                        tapScale={tokens.scale.press}
                        onClick={() => onOpenDownload()}
                        className="mt-2 inline-flex items-center justify-center rounded-full bg-dark-primary text-dark-on-primary py-3 px-6 font-body text-label-lg text-center hover:bg-light-surface-container transition-colors cursor-pointer"
                      >
                        Download free
                      </Button>
                      <span className="text-center font-body text-label-sm text-dark-on-surface-variant">
                        Your space ready in 2 minutes
                      </span>
                    </div>
                  </td>
                  <td className="p-4 lg:p-5 font-body text-body-md text-light-on-surface-variant align-top">
                    Unavailable
                  </td>
                </tr>
              </tbody>
            </table>
          </CardReveal>
        </div>
      </section>

      {/* Band 6: Dark FAQ Section */}
      <section id="faq" className="bg-dark-surface text-dark-on-surface py-16 px-4 sm:px-page-margin">
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col gap-3 items-start">
            <span className="font-body text-label-md text-dark-on-surface-variant">FAQ</span>
            <TextReveal
              as="h2"
              text="Some frequently asked questions."
              className="font-headline text-display-md-mobile sm:text-display-md text-dark-on-surface text-balance"
            />
            <motion.button
              type="button"
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO }}
              onClick={() => onNavigate('faq')}
              className="mt-2 inline-flex items-center gap-2 rounded-full border border-dark-outline-variant px-4 py-2 font-body text-label-md text-dark-on-surface hover:bg-dark-surface-container transition-colors cursor-pointer"
            >
              <span>Browse all FAQs</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </motion.button>
          </div>

          <div className="lg:col-span-7 divide-y divide-dark-outline-variant/60 border-t border-b border-dark-outline-variant/60">
            {LANDING_FAQS.map((item, idx) => (
              <motion.details
                key={item.question}
                open={item.defaultOpen}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                className="group py-5"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-dark-on-surface">
                  <span>{item.question}</span>
                  <span
                    className="material-symbols-outlined text-title-md text-dark-on-surface-variant transition-transform duration-state-change group-open:rotate-45 shrink-0"
                    aria-hidden="true"
                  >
                    add
                  </span>
                </summary>
                <div className="pt-3 pr-8">
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {item.answer}
                  </p>
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Band 7: Bottom Download CTA Card */}
      <section id="download" className="bg-dark-surface py-16 px-4 sm:px-page-margin">
        <CardReveal
          as="div"
          hoverLift={false}
          className="max-w-[1120px] mx-auto rounded-xl bg-light-surface-container-lowest overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-lg"
        >
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between gap-8">
            <span className="w-12 h-12 rounded-md bg-dark-surface p-1.5 flex items-center justify-center shadow-sm">
              <img
                src="/assets/aistudio/Futuristic_Fintech_Monojgram_Logo-Photoroom_89cb0c11.png"
                alt="FinTrack AI logo"
                className="w-full h-full object-contain"
              />
            </span>
            <div className="flex flex-col gap-3">
              <TextReveal
                as="h2"
                text="Your next trip or month, without the mental math."
                className="font-headline text-display-md-mobile sm:text-display-md text-light-on-surface text-balance"
              />
              <SubtextReveal
                delay={0.16}
                className="font-body text-body-lg text-light-on-surface-variant"
              >
                Download for free and create your first FinTrack AI space in under 2 minutes.
              </SubtextReveal>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                hoverScale={1}
                tapScale={tokens.scale.press}
                onClick={() => onOpenDownload('ios')}
                className="inline-flex items-center gap-3 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  phone_iphone
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-label-sm text-dark-on-surface-variant">
                    Download on the
                  </span>
                  <span className="block text-label-lg">App Store</span>
                </span>
              </Button>
              <Button
                type="button"
                hoverScale={1}
                tapScale={tokens.scale.press}
                onClick={() => onOpenDownload('android')}
                className="inline-flex items-center gap-3 rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-body text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  play_arrow
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-label-sm text-dark-on-surface-variant">
                    Get it on
                  </span>
                  <span className="block text-label-lg">Google Play</span>
                </span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[380px] flex items-center justify-center p-8 overflow-hidden">
            <SafeImage
              src={IMAGES.ctaStoneTexture}
              alt="Dark slate stone backdrop"
              className="absolute inset-0 w-full h-full object-cover"
              fallbackIcon="layers"
            />
            <Tilt maxTilt={prefersReducedMotion ? 0 : 7} className="relative z-10">
              <TiltContent>
                <Shine enableOnHover={!prefersReducedMotion} color="#B5F139" opacity={0.18}>
                  <motion.div
                    initial={{ opacity: 0, y: 24, rotate: 2, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 6, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
                    className="w-64 rounded-xl bg-dark-surface p-2.5 shadow-2xl border border-dark-outline-variant will-change-transform"
                  >
                    <div className="rounded-lg bg-light-surface-container-lowest p-4 flex flex-col gap-3">
                      <div className="relative h-24 rounded-lg overflow-hidden">
                        <SafeImage
                          src={IMAGES.heroCoupleTrip}
                          alt="Home Group"
                          className="w-full h-full object-cover"
                          fallbackIcon="home"
                        />
                        <div className="absolute inset-0 bg-dark-surface/40 p-3 flex items-end">
                          <span className="font-headline text-title-md text-dark-primary">
                            Home Group
                          </span>
                        </div>
                      </div>
                      <div className="rounded-lg bg-dark-surface text-dark-on-surface p-3.5 flex flex-col gap-1">
                        <span className="font-body text-label-sm text-accent">AI Insights</span>
                        <span className="font-mono text-headline-md text-dark-on-surface tabular-nums">
                          $
                          <SlidingNumber
                            number={3250.05}
                            fromNumber={2400}
                            decimalPlaces={2}
                            thousandSeparator=","
                            initiallyStable
                            inView
                          />
                        </span>
                        <span className="font-body text-label-sm text-dark-on-surface-variant">
                          Dining &amp; travel were your top categories this month.
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Shine>
              </TiltContent>
            </Tilt>
          </div>
        </CardReveal>
      </section>
    </main>
  );
};
