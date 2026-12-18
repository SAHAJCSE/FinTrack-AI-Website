import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '@animate-ui/react/primitives/buttons/button';
import { Highlight, HighlightItem } from '@animate-ui/react/primitives/effects/highlight';
import { SlidingNumber } from '@animate-ui/react/primitives/texts/sliding-number';
import {
  blur,
  spring,
  transition as motionTransition,
  useMotionTokens,
  useTempoTransition,
} from '@animate-ui/react/utils/motion';
import { IMAGES, INITIAL_SPACES, SpaceItem } from '../data/fintrackData';
import { SafeImage } from './SafeImage';

export const PhoneMockup: React.FC = () => {
  const [mode, setMode] = useState<'split' | 'solo'>('split');
  const [hideBalances, setHideBalances] = useState(false);
  const [tab, setTab] = useState<'open' | 'archived'>('open');
  const [spaces, setSpaces] = useState<SpaceItem[]>(INITIAL_SPACES);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(null);
  const [addingExpense, setAddingExpense] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('Dining');

  const openSpaces = spaces.filter((s) => s.status === 'open');
  const archivedSpaces = spaces.filter((s) => s.status === 'archived');
  const displayedSpaces = tab === 'open' ? openSpaces : archivedSpaces;
  const selectedSpace = spaces.find((s) => s.id === selectedSpaceId) ?? null;

  const tokens = useMotionTokens();
  const selectionSpring = useTempoTransition(spring.selection);
  const panelIn = useTempoTransition(motionTransition.panelIn);
  const panelOut = useTempoTransition(motionTransition.panelOut);

  const totalOwedToYou = spaces.reduce((acc, s) => (s.balanceDelta > 0 ? acc + s.balanceDelta : acc), 435.9);
  const totalYouOwe = spaces.reduce((acc, s) => (s.balanceDelta < 0 ? acc + Math.abs(s.balanceDelta) : acc), 0) - 187.4;
  const displayedOwed = mode === 'split' ? totalOwedToYou : 1139.6;
  const displayedYouOwe = mode === 'split' ? Math.max(0, totalYouOwe) : 360.4;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(newAmount);
    if (!newTitle.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) return;

    const targetId = selectedSpaceId || 'europe-trip';
    const half = parsedAmount / 2;

    setSpaces((prev) =>
      prev.map((space) => {
        if (space.id !== targetId) return space;
        const nextDelta = space.balanceDelta + half;
        return {
          ...space,
          balanceDelta: nextDelta,
          updatedLabel: 'Just now',
          summaryText:
            nextDelta >= 0
              ? `Alex owes you $${nextDelta.toFixed(2)}`
              : `You owe $${Math.abs(nextDelta).toFixed(2)} to Alex Rivera.`,
          expenses: [
            {
              id: `exp-${Date.now()}`,
              title: newTitle.trim(),
              category: newCategory,
              amount: parsedAmount,
              paidBy: 'Maya',
              date: 'Just now',
            },
            ...space.expenses,
          ],
        };
      }),
    );

    setNewTitle('');
    setNewAmount('');
    setAddingExpense(false);
  };

  return (
    <div className="mx-auto relative w-full max-w-[434px] select-none">
      {/* MagicUI iPhone 15 Pro Hardware SVG Frame */}
      <svg
        viewBox="0 0 433 882"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block drop-shadow-2xl"
        aria-hidden="true"
      >
        {/* Side Hardware Buttons */}
        <path
          d="M0 171C0 169.895 0.895431 169 2 169H3V201H2C0.895431 201 0 200.105 0 199V171Z"
          fill="#2A2A2C"
        />
        <path
          d="M0 234C0 232.895 0.895431 232 2 232H3V296H2C0.895431 296 0 295.105 0 294V234Z"
          fill="#2A2A2C"
        />
        <path
          d="M0 315C0 313.895 0.895431 313 2 313H3V377H2C0.895431 377 0 376.105 0 375V315Z"
          fill="#2A2A2C"
        />
        <path
          d="M430 256H431C432.105 256 433 256.895 433 258V358C433 359.105 432.105 360 431 360H430V256Z"
          fill="#2A2A2C"
        />
        {/* Outer Titanium Bezel */}
        <rect
          x="3"
          y="1"
          width="427"
          height="880"
          rx="70"
          fill="#1C1B1B"
          stroke="#3A3939"
          strokeWidth="2"
        />
        {/* Inner Black Glass Bezel */}
        <rect x="11" y="9" width="411" height="864" rx="62" fill="#0E0E0E" />
        {/* Screen Background */}
        <rect x="21" y="19" width="391" height="844" rx="52" fill="#FFFFFF" />
      </svg>

      {/* Screen Content Overlay inside iPhone Screen */}
      <div className="absolute inset-0 px-6 sm:px-7 py-6 flex flex-col justify-between text-left">
        <div className="flex flex-col gap-3.5 sm:gap-4 min-h-0 flex-1 overflow-y-auto no-scrollbar">
          {/* iOS Status Bar + Dynamic Island */}
          <div className="flex items-center justify-between px-3 pt-1 shrink-0">
            <span className="font-mono text-label-md text-light-on-surface tabular-nums">
              19:12
            </span>
            <div className="w-24 sm:w-28 h-6 sm:h-7 rounded-full bg-dark-surface-container-lowest flex items-center justify-end pr-2.5 shadow-inner">
              <span className="w-3 h-3 rounded-full bg-dark-surface-container-high border border-dark-outline-variant/40" />
            </div>
            <div className="flex items-center gap-1 text-light-on-surface">
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                signal_cellular_alt
              </span>
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                wifi
              </span>
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                battery_full
              </span>
            </div>
          </div>

          {/* App Header */}
          <div className="flex items-center justify-between gap-2 px-1 pt-1 shrink-0">
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'split' ? 'solo' : 'split'))}
              title="Switch between Split and Solo mode"
              className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low hover:bg-light-surface-container px-3.5 py-1.5 font-body text-label-md text-light-on-surface transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                contrast
              </span>
              <span>{mode === 'split' ? 'Split' : 'Solo'}</span>
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                expand_more
              </span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setHideBalances((prev) => !prev)}
                aria-label={hideBalances ? 'Show balances' : 'Hide balances'}
                className="w-8 h-8 rounded-full bg-light-surface-container-low hover:bg-light-surface-container flex items-center justify-center transition-colors cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-label-lg text-light-on-surface"
                  aria-hidden="true"
                >
                  {hideBalances ? 'visibility_off' : 'visibility'}
                </span>
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low pr-3 pl-1 py-1">
                <SafeImage
                  src={IMAGES.heroCoupleTrip}
                  alt="Maya profile"
                  className="w-6 h-6 rounded-full object-cover"
                  fallbackIcon="person"
                />
                <span className="font-body text-label-md text-light-on-surface">Maya</span>
              </div>
            </div>
          </div>

          {/* Drilldown View vs Home View */}
          <AnimatePresence mode="popLayout" initial={false}>
          {addingExpense ? (
            <motion.form
              key="add-expense"
              initial={{ opacity: 0, filter: blur.icon }}
              animate={{ opacity: 1, filter: 'blur(0px)', transition: panelIn }}
              exit={{ opacity: 0, filter: blur.icon, transition: panelOut }}
              onSubmit={handleAddExpense}
              className="px-1 flex flex-col gap-3 pt-1"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Log expense
                </h2>
                <button
                  type="button"
                  onClick={() => setAddingExpense(false)}
                  className="w-7 h-7 rounded-full bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                  aria-label="Close expense form"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="rounded-lg bg-light-surface-container-low p-3.5 flex flex-col gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    Merchant or note
                  </span>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. City Coffee"
                    className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/60 px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      Amount (USD)
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      required
                      value={newAmount}
                      onChange={(e) => setNewAmount(e.target.value)}
                      placeholder="24.50"
                      className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/60 px-3 py-2 font-mono text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-label-sm text-light-on-surface-variant">
                      Category
                    </span>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/60 px-2.5 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value="Dining">Dining</option>
                      <option value="Groceries">Groceries</option>
                      <option value="Travel">Travel</option>
                      <option value="Stay">Stay</option>
                    </select>
                  </label>
                </div>
                <p className="font-body text-label-sm text-light-on-surface-variant">
                  Split 50/50 with Alex inside{' '}
                  <strong className="text-light-on-surface">
                    {selectedSpace?.name ?? 'Europe Trip 2026'}
                  </strong>
                </p>
              </div>

              <Button
                type="submit"
                hoverScale={1}
                tapScale={tokens.scale.press}
                className="w-full rounded-full bg-accent text-on-accent py-2.5 px-4 font-body text-label-lg font-medium shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
              >
                Save expense
              </Button>
            </motion.form>
          ) : selectedSpace ? (
            <motion.div
              key={`space-${selectedSpace.id}`}
              initial={{ opacity: 0, filter: blur.icon }}
              animate={{ opacity: 1, filter: 'blur(0px)', transition: panelIn }}
              exit={{ opacity: 0, filter: blur.icon, transition: panelOut }}
              className="px-1 flex flex-col gap-3"
            >
              <button
                type="button"
                onClick={() => setSelectedSpaceId(null)}
                className="inline-flex items-center gap-1 self-start font-body text-label-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_back
                </span>
                <span>All spaces</span>
              </button>

              <div className="rounded-lg bg-light-surface-container-low p-3.5 flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-headline text-title-md text-light-on-surface">
                    {selectedSpace.name}
                  </h2>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    {selectedSpace.members}
                  </p>
                </div>
                <span className="font-mono text-label-md text-light-on-surface tabular-nums">
                  {hideBalances ? '••••' : selectedSpace.summaryText.match(/\$[\d,.]+/)?.[0] ?? '$0.00'}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  Recent activity
                </span>
                {selectedSpace.expenses.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-lg bg-light-surface-container-low px-3.5 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-body text-label-lg text-light-on-surface truncate">
                        {exp.title}
                      </p>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        {exp.category} · Paid by {exp.paidBy}
                      </p>
                    </div>
                    <span className="font-mono text-label-lg text-light-on-surface tabular-nums shrink-0">
                      {hideBalances ? '••••' : `$${exp.amount.toFixed(2)}`}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, filter: blur.icon }}
              animate={{ opacity: 1, filter: 'blur(0px)', transition: panelIn }}
              exit={{ opacity: 0, filter: blur.icon, transition: panelOut }}
              className="flex flex-col gap-3.5 sm:gap-4"
            >
              {/* Greeting */}
              <div className="px-1 pt-1">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Hello, Maya.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  What do you want to track today?
                </p>
              </div>

              {/* Balance Summary Tiles */}
              <div className="grid grid-cols-2 gap-3 px-1">
                <div className="rounded-lg bg-light-surface-container-low p-3.5">
                  <div className="flex items-center justify-between text-label-md text-light-on-surface-variant pb-1.5">
                    <span>{mode === 'split' ? 'Owed to you' : 'Remaining'}</span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </div>
                  <p className="font-mono text-title-md text-light-on-surface tabular-nums">
                    {hideBalances ? (
                      'US$ ••••'
                    ) : (
                      <>
                        US${' '}
                        <SlidingNumber
                          number={displayedOwed}
                          decimalPlaces={2}
                          thousandSeparator=","
                          initiallyStable
                        />
                      </>
                    )}
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-variant pt-0.5">
                    {mode === 'split' ? '3 people' : 'Monthly budget'}
                  </p>
                </div>
                <div className="rounded-lg bg-light-surface-container-low p-3.5">
                  <div className="flex items-center justify-between text-label-md text-light-on-surface-variant pb-1.5">
                    <span>{mode === 'split' ? 'You owe' : 'Spent'}</span>
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </div>
                  <p className="font-mono text-title-md text-light-on-surface-variant tabular-nums">
                    {hideBalances ? (
                      'US$ ••••'
                    ) : (
                      <>
                        US${' '}
                        <SlidingNumber
                          number={displayedYouOwe}
                          decimalPlaces={2}
                          thousandSeparator=","
                          initiallyStable
                        />
                      </>
                    )}
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-variant pt-0.5">
                    {mode === 'split' ? '0 people' : '24% used'}
                  </p>
                </div>
              </div>

              {/* Groups Tabs & Active Cards */}
              <div className="flex flex-col gap-3 px-1 pt-1">
                <div className="flex items-center justify-between">
                  <span className="font-body text-label-lg text-light-on-surface">Spaces</span>
                </div>
                <Highlight
                  mode="parent"
                  value={tab}
                  transition={selectionSpring}
                  className="rounded-full bg-light-surface-container-lowest shadow-sm"
                  containerClassName="grid grid-cols-2 rounded-full bg-light-surface-container-low p-1"
                >
                  <HighlightItem value="open" asChild>
                    <button
                      type="button"
                      onClick={() => setTab('open')}
                      className={`relative z-10 rounded-full py-1.5 px-3 text-center font-body text-label-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        tab === 'open' ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                      }`}
                    >
                      <span>Open</span>
                      <span
                        className={`w-4 h-4 rounded-full text-label-sm inline-flex items-center justify-center ${
                          tab === 'open'
                            ? 'bg-accent text-on-accent'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {openSpaces.length}
                      </span>
                    </button>
                  </HighlightItem>
                  <HighlightItem value="archived" asChild>
                    <button
                      type="button"
                      onClick={() => setTab('archived')}
                      className={`relative z-10 rounded-full py-1.5 px-3 text-center font-body text-label-md inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        tab === 'archived'
                          ? 'text-light-on-surface'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      <span>Archived</span>
                      <span
                        className={`w-4 h-4 rounded-full text-label-sm inline-flex items-center justify-center ${
                          tab === 'archived'
                            ? 'bg-accent text-on-accent'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {archivedSpaces.length}
                      </span>
                    </button>
                  </HighlightItem>
                </Highlight>

                {displayedSpaces.map((space, idx) =>
                  idx === 0 && space.avatarImage ? (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => setSelectedSpaceId(space.id)}
                      className="w-full text-left rounded-lg bg-light-surface-container-low hover:bg-light-surface-container p-3.5 flex flex-col gap-2.5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <SafeImage
                          src={space.avatarImage}
                          alt={space.name}
                          className="w-11 h-11 rounded-md object-cover shrink-0"
                          fallbackIcon="flight"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-title-md text-light-on-surface truncate">
                            {space.name}
                          </p>
                          <p className="font-body text-label-md text-light-on-surface-variant truncate">
                            {space.members}
                          </p>
                        </div>
                        <span
                          className="material-symbols-outlined text-title-md text-light-on-surface-variant"
                          aria-hidden="true"
                        >
                          chevron_right
                        </span>
                      </div>
                      <p className="font-body text-label-md text-light-on-surface">
                        {hideBalances ? 'Balance hidden' : space.summaryText}
                      </p>
                      <div className="flex items-center gap-3 text-label-sm text-light-on-surface-variant">
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                            schedule
                          </span>
                          <span>{space.updatedLabel}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                            pie_chart
                          </span>
                          <span>{space.sharePercent}</span>
                        </span>
                      </div>
                    </button>
                  ) : (
                    <button
                      key={space.id}
                      type="button"
                      onClick={() => setSelectedSpaceId(space.id)}
                      className="w-full text-left rounded-lg bg-light-surface-container-low hover:bg-light-surface-container p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-md bg-light-surface-container-lowest flex items-center justify-center shrink-0">
                          <span
                            className="material-symbols-outlined text-title-md text-light-on-surface"
                            aria-hidden="true"
                          >
                            {space.iconName || 'home'}
                          </span>
                        </span>
                        <div className="min-w-0">
                          <p className="font-body text-label-lg text-light-on-surface truncate">
                            {space.name}
                          </p>
                          <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                            {hideBalances ? 'Balance hidden' : space.summaryText}
                          </p>
                        </div>
                      </div>
                      <span
                        className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                        aria-hidden="true"
                      >
                        chevron_right
                      </span>
                    </button>
                  ),
                )}
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        {/* Bottom Action Pill + iOS Home Indicator */}
        <div className="flex flex-col items-center gap-3.5 pb-1 pt-2 shrink-0">
          {!addingExpense && (
            <Button
              type="button"
              hoverScale={1}
              tapScale={tokens.scale.press}
              onClick={() => setAddingExpense(true)}
              className="inline-flex items-center gap-2 rounded-full bg-accent text-on-accent px-5 py-2.5 font-body text-label-lg shadow-md hover:brightness-95 transition-[filter] cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add
              </span>
              <span>New expense</span>
            </Button>
          )}
          <div className="w-32 h-1 rounded-full bg-light-on-surface/80" />
        </div>
      </div>
    </div>
  );
};
