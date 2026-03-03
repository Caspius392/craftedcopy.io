import type { FaqCategory } from '../types';

export const faqCategories: FaqCategory[] = [
  {
    category: 'General',
    items: [
      {
        question: 'How does CraftedCopy work?',
        answer:
          'Choose a service, share your details through our Telegram bot, pay securely via Stripe or crypto, and receive your deliverable as a polished PDF or EPUB \u2014 usually within 2 hours.',
      },
      {
        question: 'How fast is delivery?',
        answer:
          'Most services deliver within 1-3 hours. Complex services like business plans and ebooks may take 24-72 hours.',
      },
      {
        question: "What if I'm not satisfied?",
        answer:
          "We offer revisions. If the output doesn't meet the brief you provided, we'll revise it at no extra charge.",
      },
      {
        question: 'Is this written by AI?',
        answer:
          'We use advanced AI for generation, combined with automated quality review. Every deliverable is checked against quality standards before delivery.',
      },
    ],
  },
  {
    category: 'Payment',
    items: [
      {
        question: 'What payment methods do you accept?',
        answer: 'Stripe (all major credit/debit cards) and USDT (TRC20).',
      },
      {
        question: 'Is my payment secure?',
        answer:
          'Yes. Card payments are processed through Stripe, a PCI-certified payment processor. We never see or store your card details.',
      },
      {
        question: 'Do you offer refunds?',
        answer:
          "If we can't deliver what was promised, yes. Contact us within 24 hours of delivery.",
      },
    ],
  },
  {
    category: 'Privacy',
    items: [
      {
        question: 'What happens to my data?',
        answer:
          "Your input is used solely to generate your deliverable. We don't share, sell, or reuse your content. Order data is automatically deleted after 90 days.",
      },
      {
        question: 'Is my content confidential?',
        answer: 'Yes. We treat all submissions as confidential.',
      },
    ],
  },
];
