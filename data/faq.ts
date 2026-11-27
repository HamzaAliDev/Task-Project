const PRODUCT = "Aurora" // change to your product name

export const FAQ_SECTION = {
  eyebrow: "FAQ",
  title: "Questions, answered.",
  description: `Everything you need to know about ${PRODUCT}. Can't find it? Our team replies in minutes.`,
} as const

export const FAQ_ITEMS = [
  {
    id: "free-trial",
    question: "Is there a free plan or trial?",
    answer: `Yes. The Hobby plan is free forever, and paid plans start with a 14-day trial. No credit card is needed to begin.`,
  },
  {
    id: "switch-plans",
    question: "Can I switch or cancel my plan at any time?",
    answer: `Absolutely. Upgrade, downgrade, or cancel whenever you want from your billing settings. Changes are prorated, so you only pay for what you use.`,
  },
  {
    id: "security",
    question: "How is my data secured?",
    answer: `${PRODUCT} is SOC 2 Type II compliant. Data is encrypted in transit and at rest, access is protected by SSO and audit logs, and Enterprise plans support customer-managed keys.`,
  },
  {
    id: "integrations",
    question: "Does it integrate with the tools my team already uses?",
    answer: `Yes. ${PRODUCT} connects with popular tools for auth, payments, chat, and CI/CD, and a public API and webhooks cover everything else.`,
  },
  {
    id: "export",
    question: "Can I export my data?",
    answer: `Your data is always yours. Export everything in standard formats at any time, with no lock-in and no fees.`,
  },
  {
    id: "support",
    question: "What kind of support do you offer?",
    answer: `Every plan includes community support and documentation. Paid plans get priority email support, and Enterprise includes a dedicated technical account manager.`,
  },
  {
    id: "teams",
    question: "How does pricing work for teams?",
    answer: `Team plans are billed per seat each month. Add or remove seats at any time, and volume discounts are available for larger teams.`,
  },
] as const