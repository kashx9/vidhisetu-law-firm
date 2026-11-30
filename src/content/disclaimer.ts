/**
 * Bar Council of India disclaimer shown as a popup on a visitor's first visit.
 * Acceptance is remembered in localStorage under `storageKey`; bump the key to
 * show it again to everyone after the wording changes.
 */
export const disclaimer = {
  storageKey: "vidhisetu-disclaimer-accepte-v1",
  title: "Disclaimer",
  paragraphs: [
    "The Bar Council of India does not permit advocates to advertise or solicit work in any form or manner.",
    "By accessing this website, www.vidhisetu.co.in, you acknowledge and confirm that you are seeking information about Vidhi Setu, operated by SSR Synergy LLP, of your own accord and that there has been no form of solicitation, advertisement, invitation or inducement by Vidhi Setu, SSR Synergy LLP, its advocates, associates or representatives.",
    "The content of this website, including information relating to our areas of practice, professional services, legal developments, publications and other materials, is provided solely for informational purposes. Nothing contained herein should be construed as an advertisement, solicitation, invitation to engage legal services or a representation intended to solicit professional work.",
    "No material or information provided on this website constitutes legal advice, a legal opinion or a substitute for professional consultation. Any information shared is general in nature and should not be relied upon as a basis for taking or refraining from taking any action without obtaining appropriate professional advice.",
    "Accessing this website, submitting an enquiry or communicating with Vidhi Setu does not, by itself, establish an advocate–client relationship or create any professional engagement. Any such engagement shall be subject to appropriate acceptance and completion of the necessary formalities.",
    "Vidhi Setu, SSR Synergy LLP and its representatives shall not be responsible for any consequence arising from any action taken or omitted to be taken in reliance upon the information or material available on this website.",
    "The contents of this website, including its text, graphics, design, branding and other materials, are the intellectual property of SSR Synergy LLP or their respective lawful owners and may not be reproduced or used without prior permission, except as permitted under applicable law.",
    "By proceeding to access this website, you confirm that you have read, understood and agreed to the above disclaimer.",
  ],
  links: [
    /** `slug` matches an entry in src/content/legal.ts; it opens inside the popup. */
    { label: "Privacy Policy", slug: "privacy-policy" },
    { label: "Terms & Conditions", slug: "terms" },
  ],
  acceptLabel: "I accept the above",
  proceedLabel: "Proceed to website",
};
