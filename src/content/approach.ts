/**
 * OUR APPROACH — the six-step method.
 * Used by the homepage approach section, practice area pages and the /approach page.
 */

export const approachIntro = {
  eyebrow: "Our Approach",
  headline: "Understand. Strategise. Implement. Protect.",
  lead: "At Vidhi Setu, we follow a structured and business-oriented approach to legal advisory. We look beyond individual legal issues to understand the larger business context and develop solutions that are practical, relevant and sustainable.",
};

export type ApproachStep = {
  /** Rendered as the large numeral. */
  number: string;
  title: string;
  summary: string;
};

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    summary:
      "We begin by understanding your business, its operations, objectives and specific legal requirements.",
  },
  {
    number: "02",
    title: "Strategise",
    summary:
      "We identify legal gaps, assess potential risks and develop a suitable legal strategy aligned with your business goals.",
  },
  {
    number: "03",
    title: "Draft",
    summary:
      "We prepare and review contracts, policies, legal documents and frameworks with a focus on clarity, enforceability and commercial relevance.",
  },
  {
    number: "04",
    title: "Implement",
    summary:
      "We help translate legal recommendations into practical processes, documentation, compliance systems and governance structures.",
  },
  {
    number: "05",
    title: "Monitor",
    summary:
      "We support ongoing legal and regulatory requirements to help businesses remain organised and responsive to changing obligations.",
  },
  {
    number: "06",
    title: "Protect",
    summary:
      "Through preventive advisory, risk management and dispute resolution support, we help businesses safeguard their interests and maintain legal readiness.",
  },
];

/** Closing statement shown on the /approach page beneath the six steps. */
export const approachClosing = {
  headline: "More Than Legal Advice. A Structured Approach to Business Protection.",
  body: [
    "Our objective is to make legal management a continuous part of business operations rather than a response to unexpected problems.",
    "At Vidhi Setu, we help businesses build legal clarity today so they can move forward with confidence tomorrow.",
  ],
  tagline: "Ask. Understand. Act. – The Vidhi Setu Way.",
};
