export type PageView = 'landing' | 'faq';
export type LanguageCode = 'EN' | 'ES' | 'PT';

export const IMAGES = {
  heroCoupleTrip:
    'https://lh3.googleusercontent.com/aida/ALJJyrARWCewjRl5GX45tldDu8VpyUOX68eYzUo0Y_wQUgyWkpgJnmMzqYFU3gtPRE1fUmMUUAjkKpdZGt9BZ9wqJFlNB58OeDTIbmgT32hZ71xN1jmcUQF51AcTHOvZ8YHsRN69Wt_NUeAi8TEHugA_-n9yxRs52_bJWmgVDsrgsLOYIU5L4Df9WyJhSOVORVYNjLLeXrq9AHk6geTqiEROnsRBF6rW80hy3W6cB9qUoHPET_KrD9yWogj_F25E',
  voiceEntryWoman:
    'https://lh3.googleusercontent.com/aida/ALJJyrBDv2Wmw8RNWN8e82D8s41DNQZDcd-Ft5eEsHyjS-nKyrEpIuC91UnxWN_5Jbo5a-Mmi3Qq42bMDRJVMgrzXgRnjSi1UM2UV5ll-lbvaPNPPhHnK-QVaivi6h3_m6k_K-fusv_LuhLAF5KmAowuHnQH4-uirnSe77SQAA0kfweO7PgXRwqpLjeF7MCcer3BEEvAfBc8TiBONyHi7jzg7q-WENp5PpWOfxJXzyeTMJAZFQdSHCoKwsDSrUNiWQ',
  offlineHikingMountain:
    'https://lh3.googleusercontent.com/aida/ALJJyrBTsbWEXoKBN2aJ6iKh2ft0iL6kVAvEzYM4rioxCeuNm0mzsOWg-Z7QZVxt6sN6SA7woig3yWmCmOsac-wr-FYOdUuRnwaI6A1Sdt74UQTR3zYDJez0CCDt2tbc-8j8AyHMNzIj__X1JlijI8KNVgN--ihp7gCEtoKkc58fZmGfQlMzy37BVeo2mbO-to3I5N-RZpjl5uOSH9RGCQqAgWKThUUcaWNkTo7HOcBS6YiSrJIG6NZz6sfKVrtdJFAW9VRbuA',
  receiptScannerHands:
    'https://lh3.googleusercontent.com/aida/ALJJyrA66UiXn9sFjCTydu6zsDrwenOYSQmxfjHUv6afSv2irKXGa1WtYGONUMoa539ZigvqWAA88l316unxFfYVpVfYl3Hl7oUxAud21zndgjEu8hFxxotNTRhB73Zg3NKS7GivRZh0tzRJvQ0_WVBjoJMyUuGxushGkCEtNTs1sPRkQq6CMA4jQcnaFkYaWa4YRhRAkBELEhC3USfa8UA91J8UxJvxPLLqlsqHnrYUaG9ExxWIOKHuk3rxQiXAt_gNJw',
  ctaStoneTexture:
    'https://lh3.googleusercontent.com/aida/ALJJyrCHU7clH9YO-774f86CiYed8DqWicU9NqmqnNkHv10k_7eX3c_0Q0dcwiskevstxdph1r_gghdtqw_OEwT7617igzHeKEhoZKIKUWaniDSWPudKp7cRDySyhpgFNsjraqEgR62Tc6AUxODuL40rVozDndrTCNHz3HLSgQvEQC0rjEEKwwZQ6XyZyEnW7zuCw83dq7EtxLE5GGz3XVq0dgvKw_XgXLE1Zy_6emMl5gOOiEF43_W8Usy0vAgw',
} as const;

export interface SpaceItem {
  id: string;
  name: string;
  members: string;
  status: 'open' | 'archived';
  summaryText: string;
  updatedLabel: string;
  sharePercent: string;
  avatarImage?: string;
  iconName?: string;
  balanceDelta: number; // positive = owed to you, negative = you owe
  expenses: {
    id: string;
    title: string;
    category: string;
    amount: number;
    paidBy: string;
    date: string;
  }[];
}

export const INITIAL_SPACES: SpaceItem[] = [
  {
    id: 'europe-trip',
    name: 'Europe Trip 2026',
    members: 'Alex & Maya',
    status: 'open',
    summaryText: 'You owe $187.40 to Alex Rivera.',
    updatedLabel: 'Today',
    sharePercent: '20.8%',
    avatarImage: IMAGES.heroCoupleTrip,
    balanceDelta: -187.4,
    expenses: [
      { id: 'e1', title: 'Airbnb Lisbon', category: 'Stay', amount: 420.0, paidBy: 'Alex', date: 'Today' },
      { id: 'e2', title: "Bob's Bistro", category: 'Dining', amount: 90.0, paidBy: 'Maya', date: 'Yesterday' },
      { id: 'e3', title: 'Train Porto–Lisbon', category: 'Travel', amount: 65.2, paidBy: 'Alex', date: '2d ago' },
    ],
  },
  {
    id: 'home-expenses',
    name: 'Home Expenses',
    members: 'Alex & Maya',
    status: 'open',
    summaryText: 'Alex owes you $64.20',
    updatedLabel: 'Friday',
    sharePercent: '50.0%',
    iconName: 'home',
    balanceDelta: 64.2,
    expenses: [
      { id: 'h1', title: 'Organic Market', category: 'Groceries', amount: 128.4, paidBy: 'Maya', date: 'Friday' },
      { id: 'h2', title: 'Fiber Internet', category: 'Utilities', amount: 64.0, paidBy: 'Maya', date: 'Mon' },
    ],
  },
  {
    id: 'lisbon-weekend',
    name: 'Lisbon Weekend',
    members: 'Alex, Maya & Sam',
    status: 'archived',
    summaryText: 'Settled · $142.80',
    updatedLabel: 'Last month',
    sharePercent: '100%',
    iconName: 'check_circle',
    balanceDelta: 0,
    expenses: [
      { id: 'l1', title: 'Fado Dinner', category: 'Dining', amount: 142.8, paidBy: 'Maya', date: 'Nov 14' },
    ],
  },
];

export interface FeatureTile {
  icon: string;
  title: string;
  description: string;
  isPro?: boolean;
}

export const FEATURE_GRID: FeatureTile[] = [
  {
    icon: 'upload',
    title: 'Import from Splitwise',
    description: 'Bring over your groups and full history. Pick up right where you left off.',
  },
  {
    icon: 'percent',
    title: 'Split your way',
    description: 'Split equally, by income percentage, or fixed amount. Let FinTrack AI do the math.',
  },
  {
    icon: 'currency_exchange',
    title: 'Convert currencies',
    description: 'Automatically convert travel expenses and track balances in your home currency.',
    isPro: true,
  },
  {
    icon: 'shield',
    title: 'Encrypted data',
    description: 'End-to-end encryption and restricted access. Only you see what is yours.',
  },
  {
    icon: 'fingerprint',
    title: 'Biometric lock',
    description: 'Face ID or fingerprint to open the app for extra privacy on shared devices.',
  },
  {
    icon: 'notifications',
    title: 'Smart notifications',
    description: 'Send friendly reminders and skip awkward payment requests in group chats.',
  },
  {
    icon: 'note_alt',
    title: 'Group notes',
    description: 'Attach notes and agreements to each expense so context never gets lost.',
  },
  {
    icon: 'call_split',
    title: 'Simplify settlements',
    description: 'Make fewer transfers at the end of the trip. AI finds the simplest settlement path.',
  },
  {
    icon: 'sell',
    title: 'Automatic categories',
    description: 'Groceries, rent, dining, and flights automatically sort into the right category.',
  },
  {
    icon: 'calculate',
    title: 'Built-in calculator',
    description: 'Do all quick math right inside the entry sheet without switching apps.',
  },
  {
    icon: 'download',
    title: 'Export to CSV',
    description: 'Download your full transaction history anytime in spreadsheet-ready CSV.',
  },
  {
    icon: 'insights',
    title: 'AI Insights',
    description: 'See group and personal overviews with monthly trends and anomaly alerts.',
  },
];

export interface ComparisonRow {
  icon: string;
  label: string;
  fintrackValue: string;
  legacyValue: string;
  isMono?: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    icon: 'receipt',
    label: 'Expenses per day',
    fintrackValue: 'Unlimited (8 AI free)',
    legacyValue: '4',
    isMono: true,
  },
  {
    icon: 'calculate',
    label: 'Built-in calculator',
    fintrackValue: 'Yes',
    legacyValue: 'Unavailable',
  },
  {
    icon: 'percent',
    label: 'Default group split',
    fintrackValue: 'Free',
    legacyValue: 'Pro plan',
  },
  {
    icon: 'receipt_long',
    label: 'AI Receipt scanning',
    fintrackValue: 'PRO plan (4 free)',
    legacyValue: 'Pro plan',
  },
  {
    icon: 'mic',
    label: 'Voice entry',
    fintrackValue: 'PRO plan (4 free)',
    legacyValue: 'Unavailable',
  },
  {
    icon: 'pie_chart',
    label: 'Smart AI budgets',
    fintrackValue: 'Total, monthly & daily',
    legacyValue: 'Unavailable',
  },
];

export const LANDING_FAQS = [
  {
    question: 'What is the FinTrack AI app?',
    answer:
      'FinTrack AI is an intelligent app for recording, categorizing, and splitting expenses for individuals, couples, trips, and groups. Log via text, voice, or receipt scan while AI keeps every budget and balance up to date.',
    defaultOpen: true,
  },
  {
    question: 'Is the app free?',
    answer:
      'Yes! Core tracking, unlimited spaces, and 4 free AI receipt/voice logs are included for free on iOS and Android.',
  },
  {
    question: 'Can I log expenses without internet while traveling?',
    answer:
      'Yes. Everything works offline and syncs automatically as soon as your device reconnects.',
  },
  {
    question: 'Does everyone in the group need to download the app?',
    answer:
      'No. You can add members by name and share a clean read-only summary link anytime.',
  },
];

export type FaqCategoryKey = 'all' | 'about' | 'getting-started' | 'splitting' | 'currencies';

export interface FaqGroup {
  category: Exclude<FaqCategoryKey, 'all'>;
  title: string;
  subtitle: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export const FAQ_CATEGORIES: { key: FaqCategoryKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'about', label: 'About FinTrack AI' },
  { key: 'getting-started', label: 'Getting started' },
  { key: 'splitting', label: 'Splitting & AI' },
  { key: 'currencies', label: 'Currencies & security' },
];

export const FAQ_GROUPS: FaqGroup[] = [
  {
    category: 'about',
    title: 'About FinTrack AI',
    subtitle: "The basics about the app and who it's for.",
    items: [
      {
        question: 'What is FinTrack AI?',
        answer:
          'FinTrack AI is a personal and shared finance tracker powered by AI voice logging, receipt scanning, and automated budget forecasting.',
      },
      {
        question: 'Is FinTrack AI free?',
        answer:
          'Yes. Core expense tracking, group splitting, and 4 free AI voice or receipt scans are included at no cost.',
      },
      {
        question: 'Is FinTrack AI an alternative to Splitwise?',
        answer:
          'Yes—with no 4-expense daily cap, built-in AI receipt scanning, voice entry, offline mode, and one-tap Splitwise history import.',
      },
      {
        question: 'Does the app work on iPhone and Android?',
        answer:
          'Yes. FinTrack AI is available natively on both iOS (App Store) and Android (Google Play) with real-time cloud sync.',
      },
      {
        question: 'What languages is FinTrack AI available in?',
        answer:
          'FinTrack AI supports English, Spanish, Portuguese, French, German, Italian, and Japanese—including voice entry.',
      },
    ],
  },
  {
    category: 'getting-started',
    title: 'Getting started',
    subtitle: 'How to start using the app in a few minutes.',
    items: [
      {
        question: 'How do I create a FinTrack AI account?',
        answer:
          'Download the app and sign in with Apple, Google, or email—your first budget space takes under 2 minutes.',
      },
      {
        question: 'Do I need a credit card to start?',
        answer:
          'No credit card is required to start tracking expenses or try AI receipt and voice logging.',
      },
      {
        question: 'How do I import my expenses from Splitwise?',
        answer:
          'Export your Splitwise CSV or connect via Settings → Import History, and FinTrack AI maps your groups and balances automatically.',
      },
      {
        question: 'How do I add people to a space?',
        answer:
          'Tap "Invite" inside any space to share a join link, or add participants by name even before they install the app.',
      },
    ],
  },
  {
    category: 'splitting',
    title: 'Splitting & AI logging',
    subtitle: 'How AI categorization, receipt scanning, and splitting work in practice.',
    items: [
      {
        question: 'Can I log expenses by voice or by photo of the receipt?',
        answer:
          'Yes. Speak naturally ("Dinner at Luca\'s $84 split equally") or snap a receipt—FinTrack AI extracts the merchant, amount, currency, and category automatically.',
      },
      {
        question: 'Can I split a bill into unequal parts?',
        answer:
          'Yes. Choose equal split, exact dollar amounts, percentages, or shares for every expense.',
      },
      {
        question: 'Can I add recurring and installment expenses?',
        answer:
          'Yes. Set monthly bills like rent and subscriptions, or multi-month installments (e.g., 1 of 4), and FinTrack AI schedules them automatically.',
      },
    ],
  },
  {
    category: 'currencies',
    title: 'Currencies & security',
    subtitle: 'Multi-currency travel rates, encryption, and offline sync.',
    items: [
      {
        question: 'How many currencies does FinTrack AI support?',
        answer:
          '75 currencies with automatic exchange-rate conversion into your preferred home currency.',
      },
      {
        question: 'Is my financial data encrypted?',
        answer:
          'Yes. All records are encrypted in transit and at rest, and you can enable Face ID or biometric app lock.',
      },
    ],
  },
];

export const LOCALIZED_HERO_COPY: Record<
  LanguageCode,
  {
    headline: string;
    subhead: string;
    downloadBtn: string;
    faqNav: string;
    featuresNav: string;
    toolsNav: string;
    howItWorksNav: string;
    faqHeading: string;
  }
> = {
  EN: {
    headline: 'Smart AI finance for solo budgets or trips, all in one place.',
    subhead:
      'Type an expense, say it aloud, or photograph the receipt. FinTrack AI categorizes, splits, and forecasts your balance across 75 currencies—even offline.',
    downloadBtn: 'Download',
    faqNav: 'FAQs',
    featuresNav: 'Features',
    toolsNav: 'Tools',
    howItWorksNav: 'How it works',
    faqHeading: 'Frequently asked questions about FinTrack AI',
  },
  ES: {
    headline: 'Finanzas con IA para presupuestos personales o viajes, en un solo lugar.',
    subhead:
      'Escribe un gasto, dilo en voz alta o fotografía el recibo. FinTrack AI categoriza, divide y proyecta tu saldo en 75 monedas—incluso sin conexión.',
    downloadBtn: 'Descargar',
    faqNav: 'Preguntas',
    featuresNav: 'Funciones',
    toolsNav: 'Herramientas',
    howItWorksNav: 'Cómo funciona',
    faqHeading: 'Preguntas frecuentes sobre FinTrack AI',
  },
  PT: {
    headline: 'Finanças com IA para orçamentos individuais ou viagens, tudo em um só lugar.',
    subhead:
      'Digite uma despesa, fale em voz alta ou fotografe o recibo. O FinTrack AI categoriza, divide e prevê seu saldo em 75 moedas—mesmo offline.',
    downloadBtn: 'Baixar',
    faqNav: 'FAQs',
    featuresNav: 'Recursos',
    toolsNav: 'Ferramentas',
    howItWorksNav: 'Como funciona',
    faqHeading: 'Perguntas frequentes sobre o FinTrack AI',
  },
};
