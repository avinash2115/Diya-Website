import { siteConfig } from "@/lib/site-config";

export type LegalDocId = "privacy" | "terms" | "cookies";

export type LegalDocument = {
  id: LegalDocId;
  title: string;
  description: string;
  lastUpdated: string;
  path: string;
  metaDescription: string;
  sections: { heading: string; body: string }[];
};

export const legalDocuments: Record<LegalDocId, LegalDocument> = {
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    path: "/privacy-policy",
    lastUpdated: "15 December 2026",
    description:
      "How we handle personal data submitted through this website and related business contact channels.",
    metaDescription: `How ${siteConfig.legalName} collects, uses, and protects personal data submitted through this website.`,
    sections: [
      {
        heading: "Who we are",
        body: `${siteConfig.legalName} ("Diya Softac", "we", "us") operates this website. For privacy requests, write to ${siteConfig.email}. Office: ${siteConfig.address}.`,
      },
      {
        heading: "Law that applies",
        body: "We process personal data in line with the Digital Personal Data Protection Act, 2023 (DPDP Act), the Information Technology Act, 2000, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, as applicable to our business use of digital personal data.",
      },
      {
        heading: "Information we collect",
        body: "When you use our inquiry or consultation forms, we collect the details you provide — typically name, work email, organisation, phone (if given), project notes, and related message content. Our servers may also record technical logs such as IP address, browser type, and pages visited, needed to run and secure the site. We do not knowingly collect data from children.",
      },
      {
        heading: "Purpose and lawful use",
        body: "We use this information to respond to business inquiries, schedule discussions, prepare proposals, improve the website, and meet legal or compliance duties. Under the DPDP Act, we process data for these stated purposes with your consent where required, or as otherwise permitted for legitimate uses connected to our services. We do not sell personal data.",
      },
      {
        heading: "Sharing and processors",
        body: "We may share data with trusted service providers who host our site, deliver email, or support CRM and operations, only as needed to perform those tasks under confidentiality and security obligations. We may also disclose information if required by Indian law, regulation, court order, or a lawful government request.",
      },
      {
        heading: "Retention and security",
        body: "We keep inquiry and related records only as long as needed for the purpose collected, follow-up, and legal retention needs, then delete or anonymise them. We apply reasonable security practices and procedures appropriate to the nature of the data, consistent with applicable Indian IT and data-protection rules.",
      },
      {
        heading: "Your rights",
        body: "Subject to the DPDP Act and other applicable law, you may request access to your personal data, correction of inaccurate data, withdrawal of consent (where processing is consent-based), and erasure where the purpose is complete or consent is withdrawn and no other lawful ground applies. Contact us at the email above. We will respond within the timelines required by law.",
      },
      {
        heading: "Cross-border transfers",
        body: "If we store or process data using cloud or tooling outside India, we do so only in a manner consistent with the DPDP Act and any transfer rules notified by the Government of India.",
      },
      {
        heading: "Updates",
        body: "We may revise this policy when our practices or the law change. The updated version will be posted here with a new Last updated date.",
      },
    ],
  },
  terms: {
    id: "terms",
    title: "Terms of Use",
    path: "/terms-of-use",
    lastUpdated: "15 December 2026",
    description:
      "Rules for using this website. They do not replace a signed services agreement for project work.",
    metaDescription: `Terms governing use of the ${siteConfig.name} website under Indian law.`,
    sections: [
      {
        heading: "Agreement to these terms",
        body: `By accessing ${siteConfig.url} or related pages operated by ${siteConfig.legalName} ("Diya Softac"), you agree to these Terms of Use. If you do not agree, do not use the site. These terms are a contract under the Indian Contract Act, 1872, for use of this public website only.`,
      },
      {
        heading: "Using this website",
        body: "You may browse the site for lawful business information about our services. You must not misuse the site — including attempting unauthorised access, disrupting servers, scraping at a volume that harms availability, submitting false inquiry data, or using the site for unlawful, defamatory, or infringing activity. We may suspend or block access where we reasonably believe these terms are breached.",
      },
      {
        heading: "No engagement by browsing",
        body: "Content on this site is informational. Viewing pages, downloading materials, or submitting an inquiry does not create a client-service relationship, partnership, or employment. Project work begins only under a separate written agreement — such as a statement of work, MSA, or letter of engagement — signed by authorised representatives.",
      },
      {
        heading: "Intellectual property",
        body: "The Diya Softac name, logos, website design, text, graphics, and other content are owned by Diya Softac or its licensors and are protected under the Copyright Act, 1957, the Trade Marks Act, 1999, and related Indian IP law. You may not copy, modify, distribute, or commercially reuse site content without our prior written consent, except for fair dealing or other limited uses allowed by law.",
      },
      {
        heading: "No professional advice",
        body: "Service descriptions, articles, and case narratives are general information. They are not legal, financial, tax, or implementation advice for your organisation. Decisions based on site content are at your own risk.",
      },
      {
        heading: "Third-party links",
        body: "The site may link to third-party sites or tools. We are not responsible for their content, policies, or availability. Use of third-party services is governed by their own terms.",
      },
      {
        heading: "Disclaimer and liability",
        body: "The website is provided on an as is and as available basis. To the fullest extent permitted under Indian law, Diya Softac disclaims warranties of uninterrupted access, error-free content, or fitness for a particular purpose. We are not liable for indirect, incidental, special, or consequential loss arising from use of the site. Nothing in these terms excludes liability that cannot be limited under applicable law, including for fraud or wilful misconduct.",
      },
      {
        heading: "Indemnity",
        body: "You agree to indemnify Diya Softac and its directors, officers, and employees against claims, losses, and expenses arising from your misuse of the site or breach of these terms, to the extent permitted by law.",
      },
      {
        heading: "Governing law and disputes",
        body: "These terms are governed by applicable law at our Austin, Texas office. Disputes arising from use of this website are subject to that jurisdiction, except where mandatory consumer or other protections apply.",
      },
      {
        heading: "Contact",
        body: `Questions about these terms: ${siteConfig.email}. Office: ${siteConfig.address}.`,
      },
    ],
  },
  cookies: {
    id: "cookies",
    title: "Cookie Policy",
    path: "/cookie-policy",
    lastUpdated: "15 December 2026",
    description: "What cookies and similar technologies this site uses, and how you can control them.",
    metaDescription: `How ${siteConfig.name} uses cookies and similar technologies on this website.`,
    sections: [
      {
        heading: "What this covers",
        body: `This policy explains how ${siteConfig.legalName} ("Diya Softac") uses cookies and similar technologies on this website. It should be read with our Privacy Policy. Use of cookies for personal data is aligned with the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000, and related rules on electronic records and reasonable security practices.`,
      },
      {
        heading: "What cookies are",
        body: "Cookies are small text files stored on your device when you visit a site. Similar tools include local storage and pixels. They help pages work, remember preferences, or measure traffic when enabled.",
      },
      {
        heading: "Essential cookies",
        body: "We may use strictly necessary cookies or storage to operate the site securely — to keep a session, protect forms from abuse, or remember a basic preference you set. These are required for core function and are not used for advertising.",
      },
      {
        heading: "Analytics and marketing",
        body: "Optional analytics or advertising tags (such as Google Analytics, Google Tag Manager, or LinkedIn Insight Tag) load only when we configure measurement IDs. Until then, those tags are not active. When enabled, they help us understand site usage or campaign performance. Where required under the DPDP Act, we will obtain consent before using non-essential cookies that process personal data.",
      },
      {
        heading: "Your choices",
        body: "You can block or delete cookies in your browser settings. Blocking essential cookies may affect forms or page behaviour. If we add a cookie preference control on the site, you can use it to accept or reject optional cookies. For privacy requests related to cookie data, contact us at the address in our Privacy Policy.",
      },
      {
        heading: "Updates",
        body: "We will update this notice when our cookie use changes. The Last updated date at the top will reflect the current version.",
      },
    ],
  },
};

export function getLegalDocument(id: LegalDocId) {
  return legalDocuments[id];
}
