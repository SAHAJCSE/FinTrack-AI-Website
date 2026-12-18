import React from 'react';
import { motion } from 'motion/react';
import {
  blur,
  spring,
  transition as motionTransition,
  useMotionTokens,
  useShouldReduceMotion,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';

export const EASE_OUT_EXPO = motionTransition.reveal.ease;

type TextTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';

interface TextRevealProps {
  text: string;
  as?: TextTag;
  className?: string;
  immediate?: boolean;
  delay?: number;
  stagger?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  delay = 0,
  stagger = 0.036,
}) => {
  const reduce = useShouldReduceMotion();
  const revealTiming = useTempoTransition(motionTransition.reveal);
  const Tag = as;

  const words = text.split(' ');

  return (
    <Tag className={className} key={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <React.Fragment key={`${word}-${index}`}>
            <span className="inline-block overflow-clip align-bottom pb-[0.06em] -mb-[0.06em]">
              <motion.span
                className="inline-block will-change-transform"
                initial={{
                  opacity: 0,
                  filter: blur.icon,
                  transform: reduce ? 'translateY(0px)' : 'translateY(105%)',
                }}
                {...(immediate
                  ? {
                      animate: {
                        opacity: 1,
                        filter: 'blur(0px)',
                        transform: 'translateY(0%)',
                      },
                    }
                  : {
                      whileInView: {
                        opacity: 1,
                        filter: 'blur(0px)',
                        transform: 'translateY(0%)',
                      },
                      viewport: { once: true, amount: 0.25 },
                    })}
                transition={{
                  duration: Math.max(revealTiming.duration, 0.45),
                  delay: delay + index * stagger,
                  ease: revealTiming.ease,
                }}
              >
                {word}
              </motion.span>
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
};

interface SubtextRevealProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export const SubtextReveal: React.FC<SubtextRevealProps> = ({
  children,
  className = '',
  immediate = false,
  delay = 0.12,
}) => {
  const reduce = useShouldReduceMotion();
  const revealTiming = useTempoTransition(motionTransition.reveal);

  return (
    <motion.p
      initial={{
        opacity: 0,
        filter: blur.icon,
        transform: reduce ? 'translateY(0px)' : 'translateY(12px)',
      }}
      {...(immediate
        ? {
            animate: {
              opacity: 1,
              filter: 'blur(0px)',
              transform: 'translateY(0px)',
            },
          }
        : {
            whileInView: {
              opacity: 1,
              filter: 'blur(0px)',
              transform: 'translateY(0px)',
            },
            viewport: { once: true, amount: 0.25 },
          })}
      transition={{
        duration: revealTiming.duration,
        delay,
        ease: revealTiming.ease,
      }}
      className={className}
    >
      {children}
    </motion.p>
  );
};

interface CardRevealProps {
  children: React.ReactNode;
  as?: 'article' | 'div' | 'section';
  className?: string;
  delay?: number;
  hoverLift?: boolean;
  pressable?: boolean;
  id?: string;
}

export const CardReveal: React.FC<CardRevealProps> = ({
  children,
  as = 'article',
  className = '',
  delay = 0,
  hoverLift = true,
  pressable = false,
  id,
}) => {
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();
  const entranceSpring = useTempoTransition(spring.entrance);
  const highlightSpring = useTempoTransition(spring.highlight);
  const pressSpring = useTempoTransition(spring.press);

  const MotionTag =
    as === 'article' ? motion.article : as === 'section' ? motion.section : motion.div;

  return (
    <MotionTag
      id={id}
      initial={{
        opacity: 0,
        filter: blur.surface,
        transform: reduce ? 'translateY(0px) scale(1)' : 'translateY(18px) scale(0.985)',
      }}
      whileInView={{
        opacity: 1,
        filter: 'blur(0px)',
        transform: 'translateY(0px) scale(1)',
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        ...entranceSpring,
        delay,
      }}
      whileHover={
        hoverLift && !reduce
          ? {
              transform: 'translateY(-3px) scale(1)',
              transition: highlightSpring,
            }
          : undefined
      }
      whileTap={
        pressable && !reduce
          ? {
              transform: `scale(${tokens.scale.choice})`,
              transition: pressSpring,
            }
          : undefined
      }
      className={`will-change-transform ${
        hoverLift ? 'transition-shadow duration-200 ease-out hover:shadow-md' : ''
      } ${className}`}
    >
      {children}
    </MotionTag>
  );
};
