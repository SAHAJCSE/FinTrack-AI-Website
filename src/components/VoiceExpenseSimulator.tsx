import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight';
import {
  blur,
  spring,
  transition as motionTransition,
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export interface VoicePromptScenario {
  id: 'groceries' | 'transport' | 'dining';
  label: string;
  transcript: string;
  durationSec: number;
  merchant: string;
  category: string;
  categoryIcon: string;
  amountDisplay: string;
  usdEquivalent: number;
  splitSummary: string;
  spaceName: string;
  tokensDetected: string[];
}

const VOICE_SCENARIOS: VoicePromptScenario[] = [
  {
    id: 'groceries',
    label: 'Groceries',
    transcript: 'I paid $180 at the grocery store. Split it with Alex.',
    durationSec: 4,
    merchant: 'Grocery Store',
    category: 'Groceries',
    categoryIcon: 'shopping_cart',
    amountDisplay: '$180.00',
    usdEquivalent: 180,
    splitSummary: '50/50 · Alex owes $90.00',
    spaceName: 'Home Group',
    tokensDetected: ['$180.00', 'Groceries', 'Split 50/50'],
  },
  {
    id: 'transport',
    label: 'Travel',
    transcript: 'Spent 42 euros on Uber from Lisbon airport to the hotel.',
    durationSec: 4,
    merchant: 'Uber · Airport Ride',
    category: 'Transport',
    categoryIcon: 'directions_car',
    amountDisplay: '€42.00',
    usdEquivalent: 45.6,
    splitSummary: 'Personal · Auto-converted $45.60',
    spaceName: 'Lisbon Trip',
    tokensDetected: ['€42.00', 'Transport', 'Auto-FX'],
  },
  {
    id: 'dining',
    label: 'Dining',
    transcript: "Dinner at Bob's Bistro was $90, split equally three ways.",
    durationSec: 4,
    merchant: "Bob's Bistro",
    category: 'Dining',
    categoryIcon: 'restaurant',
    amountDisplay: '$90.00',
    usdEquivalent: 90,
    splitSummary: '3-way split · $30.00 each',
    spaceName: 'Weekend Trip',
    tokensDetected: ['$90.00', 'Dining', '3-way split'],
  },
];

type SimStage = 'idle' | 'speaking' | 'parsing' | 'parsed';

interface VoiceExpenseSimulatorProps {
  onApplyToBudget?: (usdAmount: number, label: string) => void;
}

const WAVE_HEIGHTS = [0.35, 0.72, 0.5, 0.95, 0.62, 1, 0.48, 0.85, 0.55, 0.9, 0.65, 0.4];

export const VoiceExpenseSimulator: React.FC<VoiceExpenseSimulatorProps> = ({
  onApplyToBudget,
}) => {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stage, setStage] = useState<SimStage>('idle');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [spokenWordsCount, setSpokenWordsCount] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [appliedScenarioId, setAppliedScenarioId] = useState<string | null>(null);

  const reduceMotion = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const selectionSpring = useTempoTransition(spring.selection);
  const overlayTiming = useTempoTransition(motionTransition.overlay);

  const timersRef = useRef<number[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const scenario = VOICE_SCENARIOS[scenarioIndex];
  const words = scenario.transcript.split(' ');

  const clearSimulationTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore environments where speechSynthesis cancel throws
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      clearSimulationTimers();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [clearSimulationTimers]);

  const playCueTone = useCallback(
    (kind: 'start' | 'parsed') => {
      if (!soundEnabled || typeof window === 'undefined') return;
      try {
        const AudioCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
          audioCtxRef.current = new AudioCtor();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }

        const now = ctx.currentTime;
        const notes = kind === 'start' ? [523.25, 659.25] : [659.25, 880];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.08 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.16);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.18);
        });
      } catch {
        // Ignore audio errors if blocked by browser policy
      }
    },
    [soundEnabled],
  );

  const speakPrompt = useCallback(
    (text: string) => {
      if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.04;
        utterance.pitch = 1;
        utterance.lang = 'en-US';
        const voices = window.speechSynthesis.getVoices();
        const preferred = voices.find(
          (v) => v.lang.startsWith('en') && (v.localService || v.default),
        );
        if (preferred) {
          utterance.voice = preferred;
        }
        window.speechSynthesis.speak(utterance);
      } catch {
        // Deterministic timer handles visual simulation if speech API fails
      }
    },
    [soundEnabled],
  );

  const startSimulation = useCallback(
    (targetIdx = scenarioIndex) => {
      clearSimulationTimers();
      const target = VOICE_SCENARIOS[targetIdx];
      const targetWords = target.transcript.split(' ');

      setAppliedScenarioId(null);
      setStage('speaking');
      setSpokenWordsCount(1);
      setElapsedSec(1);

      playCueTone('start');
      speakPrompt(target.transcript);

      const wordIntervalMs = reduceMotion ? 60 : 185;
      targetWords.forEach((_, idx) => {
        if (idx === 0) return;
        const id = window.setTimeout(() => {
          setSpokenWordsCount(idx + 1);
          const progressSec = Math.min(
            target.durationSec,
            Math.max(1, Math.ceil(((idx + 1) / targetWords.length) * target.durationSec)),
          );
          setElapsedSec(progressSec);
        }, idx * wordIntervalMs);
        timersRef.current.push(id);
      });

      const speakDoneMs = targetWords.length * wordIntervalMs + 160;
      const parseId = window.setTimeout(() => {
        setStage('parsing');
      }, speakDoneMs);
      timersRef.current.push(parseId);

      const parsedId = window.setTimeout(() => {
        setStage('parsed');
        playCueTone('parsed');
      }, speakDoneMs + (reduceMotion ? 160 : 520));
      timersRef.current.push(parsedId);
    },
    [clearSimulationTimers, playCueTone, reduceMotion, scenarioIndex, speakPrompt],
  );

  const handleSelectScenario = (idx: number) => {
    setScenarioIndex(idx);
    startSimulation(idx);
  };

  const handlePrimaryTrigger = () => {
    if (stage === 'speaking' || stage === 'parsing') {
      clearSimulationTimers();
      setSpokenWordsCount(words.length);
      setStage('parsed');
      playCueTone('parsed');
      return;
    }
    startSimulation(scenarioIndex);
  };

  const visibleTranscript =
    stage === 'idle'
      ? scenario.transcript
      : words.slice(0, spokenWordsCount).join(' ');

  const isApplied = appliedScenarioId === scenario.id;

  return (
    <div className="rounded-lg bg-dark-surface text-dark-on-surface p-4 sm:p-5 flex flex-col justify-between gap-4 min-h-[268px] border border-dark-outline-variant/40 relative overflow-hidden">
      {/* Top Bar: Scenario Tabs + Sound Toggle */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <Highlight
          mode="parent"
          value={scenario.id}
          transition={selectionSpring}
          className="rounded-full bg-accent shadow-sm"
          containerClassName="inline-flex items-center p-0.5 rounded-full bg-dark-surface-container border border-dark-outline-variant/40"
        >
          {VOICE_SCENARIOS.map((item, idx) => {
            const active = idx === scenarioIndex;
            return (
              <HighlightItem key={item.id} value={item.id} asChild>
                <button
                  type="button"
                  onClick={() => handleSelectScenario(idx)}
                  className={`relative z-10 px-2.5 py-1 rounded-full font-body text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-on-accent font-medium'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              </HighlightItem>
            );
          })}
        </Highlight>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-dark-on-surface-variant tabular-nums">
            <span
              className={`w-2 h-2 rounded-full ${
                stage === 'speaking'
                  ? 'bg-accent animate-pulse'
                  : stage === 'parsing'
                    ? 'bg-accent'
                    : stage === 'parsed'
                      ? 'bg-accent'
                      : 'bg-dark-outline'
              }`}
              aria-hidden="true"
            />
            {stage === 'idle' && 'Ready'}
            {stage === 'speaking' && `00:0${elapsedSec}`}
            {stage === 'parsing' && 'AI parsing'}
            {stage === 'parsed' && 'Categorized'}
          </span>

          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                try {
                  window.speechSynthesis.cancel();
                } catch {
                  // Ignore
                }
              }
            }}
            aria-label={soundEnabled ? 'Mute voice simulation audio' : 'Enable voice simulation audio'}
            title={soundEnabled ? 'Voice audio on' : 'Voice audio muted'}
            className="w-7 h-7 rounded-full bg-dark-surface-container hover:bg-dark-surface-container-high border border-dark-outline-variant/40 flex items-center justify-center text-dark-on-surface-variant hover:text-dark-on-surface transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              {soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>
        </div>
      </div>

      {/* Live Voice Waveform & Transcript Prompt */}
      <div className="flex items-center gap-3.5">
        <Button
          type="button"
          hoverScale={1}
          tapScale={tokens.scale.press}
          onClick={handlePrimaryTrigger}
          aria-label={
            stage === 'speaking'
              ? 'Complete simulated voice prompt'
              : stage === 'parsed'
                ? 'Replay simulated voice prompt'
                : 'Play simulated voice prompt'
          }
          className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-md ${
            stage === 'speaking' || stage === 'parsing'
              ? 'bg-accent text-on-accent'
              : 'bg-dark-surface-container-high text-dark-on-surface hover:bg-accent hover:text-on-accent border border-dark-outline-variant/50'
          }`}
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {stage === 'speaking'
              ? 'graphic_eq'
              : stage === 'parsing'
                ? 'auto_awesome'
                : stage === 'parsed'
                  ? 'replay'
                  : 'play_arrow'}
          </span>
        </Button>

        <div className="flex-1 min-w-0 flex flex-col gap-2">
          {/* Animated Equalizer Bars */}
          <div className="flex items-center gap-1 h-5" aria-hidden="true">
            {WAVE_HEIGHTS.map((height, idx) => (
              <motion.span
                key={idx}
                className="w-1 rounded-full bg-accent origin-center"
                animate={
                  stage === 'speaking' && !reduceMotion
                    ? {
                        scaleY: [0.3, height, 0.35, Math.max(0.45, height * 0.85), 0.3],
                        opacity: [0.6, 1, 0.75, 1, 0.6],
                      }
                    : {
                        scaleY: stage === 'parsed' ? height * 0.45 : 0.25,
                        opacity: stage === 'idle' ? 0.35 : 0.75,
                      }
                }
                transition={
                  stage === 'speaking' && !reduceMotion
                    ? {
                        duration: 0.75,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        delay: idx * 0.05,
                        ease: 'easeInOut',
                      }
                    : { duration: 0.25 }
                }
                style={{ height: '18px' }}
              />
            ))}
            <span className="ml-2 font-body text-label-sm text-dark-on-surface-variant truncate">
              {stage === 'idle'
                ? 'Click play to hear voice prompt'
                : stage === 'speaking'
                  ? 'Listening to voice prompt…'
                  : stage === 'parsing'
                    ? 'Extracting amount & split…'
                    : 'Voice logged & categorized'}
            </span>
          </div>

          <p className="font-body text-body-md text-dark-on-surface leading-snug min-h-[2.5rem]">
            &ldquo;{visibleTranscript}
            {stage === 'speaking' && (
              <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-accent animate-pulse" />
            )}
            &rdquo;
          </p>
        </div>
      </div>

      {/* Bottom AI Extraction Output Area */}
      <div className="min-h-[88px] flex items-end">
        <AnimatePresence mode="wait">
          {stage === 'parsed' ? (
            <motion.div
              key={`parsed-${scenario.id}`}
              initial={{ opacity: 0, y: 10, filter: reduceMotion ? 'blur(0px)' : blur.icon }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration: 0.35, ease: EASE_OUT_EXPO },
              }}
              exit={{ opacity: 0, transition: overlayTiming }}
              className="w-full rounded-lg bg-light-surface-container-lowest text-light-on-surface p-3.5 shadow-md flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-accent to-light-secondary text-on-accent flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {scenario.categoryIcon}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="font-body text-label-lg font-semibold text-light-on-surface truncate">
                        {scenario.merchant}
                      </p>
                      <span className="px-2 py-0.5 rounded-sm bg-accent text-on-accent font-body text-label-sm">
                        {scenario.category}
                      </span>
                    </div>
                    <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                      {scenario.spaceName} · {scenario.splitSummary}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-mono text-title-md text-light-on-surface tabular-nums">
                    {scenario.amountDisplay}
                  </p>
                  {onApplyToBudget && (
                    <button
                      type="button"
                      disabled={isApplied}
                      onClick={() => {
                        setAppliedScenarioId(scenario.id);
                        onApplyToBudget(scenario.usdEquivalent, scenario.category);
                      }}
                      className={`font-body text-label-sm transition-colors cursor-pointer ${
                        isApplied
                          ? 'text-success font-medium cursor-default'
                          : 'text-light-secondary hover:underline'
                      }`}
                    >
                      {isApplied ? 'Added to budget ✓' : '+ Add to budget'}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ) : stage === 'parsing' ? (
            <motion.div
              key="parsing-state"
              initial={{ opacity: 0, filter: reduceMotion ? 'blur(0px)' : blur.icon }}
              animate={{ opacity: 1, filter: 'blur(0px)', transition: overlayTiming }}
              exit={{ opacity: 0, transition: overlayTiming }}
              className="w-full rounded-lg bg-dark-surface-container border border-accent/40 px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-title-md text-accent animate-spin" aria-hidden="true">
                  progress_activity
                </span>
                <span className="font-body text-label-md text-dark-on-surface">
                  AI categorizing merchant, currency &amp; split…
                </span>
              </div>
              <span className="font-mono text-label-sm text-accent">NLP v2</span>
            </motion.div>
          ) : (
            <motion.div
              key="idle-or-speaking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: overlayTiming }}
              exit={{ opacity: 0, transition: overlayTiming }}
              className="w-full rounded-lg bg-dark-surface-container/80 border border-dark-outline-variant/40 px-4 py-3 flex items-center justify-between gap-2 flex-wrap"
            >
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-body text-label-sm text-dark-on-surface-variant mr-1">
                  AI detects:
                </span>
                {scenario.tokensDetected.map((token) => (
                  <span
                    key={token}
                    className={`px-2 py-0.5 rounded-sm font-mono text-label-sm transition-colors ${
                      stage === 'speaking'
                        ? 'bg-accent/20 text-dark-on-surface border border-accent/40'
                        : 'bg-dark-surface-container-high text-dark-on-surface-variant'
                    }`}
                  >
                    {token}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={handlePrimaryTrigger}
                className="font-body text-label-md text-accent hover:underline cursor-pointer"
              >
                {stage === 'speaking' ? 'Parse now' : 'Simulate voice'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
