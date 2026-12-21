// Single source of truth for identity, links and page-wide copy.
// Edit here; pages, structured data and the .docx resume all read from this file.

export const site = {
  name: 'Jeremy Cook',
  url: 'https://jeremycook.dev',
  role: 'Software developer: dashboards, workflow automation and application migration',
  tagline: 'I build dashboards, automate workflows and migrate applications, from the front end to the database.',
  description:
    'Jeremy Cook is a software developer who builds front ends, back ends and dashboards, including enterprise dashboards over 150+ applications at work and a game backend on Cloudflare Workers as a personal project. 20+ years in IT, CSSLP, U.S. Navy veteran.',
  // Shown in the header and on the resume. Keep it general for a public page.
  location: 'United States · open to remote',
  email: 'jeremy@jeremycook.dev',
  // Leave a link empty to hide it everywhere.
  links: {
    linkedin: '',
    github: '',
    gitlab: '',
  },
  clearance: 'Active Secret clearance',
  availability: 'Open to software development roles: front ends, dashboards and moving applications onto new platforms.',
  // Footer clock. A general time zone only, never a city.
  timeZone: 'America/New_York',
  timeZoneLabel: 'Eastern Time',
  // Cloudflare Turnstile site key (public). Leave empty in local preview: the form then shows the email fallback.
  turnstileSiteKey: '',
  // Cloudflare Web Analytics token (public, cookieless). Leave empty to load no analytics.
  webAnalyticsToken: '',
};

export const highlights = [
  { value: '20+', label: 'years in IT, from helpdesk to program owner' },
  { value: '150+', label: 'applications feeding the observability platform I own' },
  { value: '5 yrs', label: 'keeping that platform accredited under the Risk Management Framework' },
  { value: 'CSSLP', label: 'Certified Secure Software Lifecycle Professional' },
];

export const focusAreas = [
  {
    title: 'Enterprise observability',
    body: 'Architecture, standards and policy for an Elastic Stack platform that collects logs, metrics and events from every production application, with machine-learning anomaly detection feeding alerting and incident tickets.',
  },
  {
    title: 'Disaster recovery and continuity',
    body: 'Own a disaster recovery program end to end: contingency plan templates, yearly recovery exercises, and Oracle Data Guard replication strategy for 99.9% availability systems.',
  },
  {
    title: 'Secure software and compliance',
    body: 'Risk Management Framework accreditation, security configuration checklists, vulnerability remediation and secure development practice, backed by the CSSLP.',
  },
  {
    title: 'AI agents and automation',
    body: 'Building agent runtimes, local LLM tooling and AI reviewers that take the first pass at disaster recovery and continuity plans.',
  },
];

// Home page sections, in page order. The left column links to each one.
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'now', label: 'Personal project' },
  { id: 'network', label: 'Test network' },
  { id: 'networking', label: 'Networking' },
  { id: 'observability', label: 'Observability' },
  { id: 'projects', label: 'Side projects' },
  { id: 'experience', label: 'Experience' },
];

export const observabilityIntro =
  'Observability is my day job. I own an Elastic platform that collects logs, metrics and events from more than 150 applications, set its standards across 210 production applications, and run machine-learning anomaly detection that automatically opens ServiceNow incident tickets. The panel here watches this site the same way, on a much smaller scale.';
