// Site-wide constants. Content lives in Markdown (ADR-0003); this is only the
// handful of strings that appear in <head>, the chrome, and structured data.

export const SITE_TITLE = 'unhappy path';

export const SITE_TAGLINE = 'Software engineering hijinks';

export const SITE_DESCRIPTION =
	'Notes on engineering, systems, leadership, and the unhappy paths - by Oded Messer.';

export const AUTHOR = {
	name: 'Oded Messer',
	github: 'https://github.com/omesser',
	linkedin: 'https://www.linkedin.com/in/odedmesser/',
};

// The llms.txt summary and bio (ADR-0015). The bio restates the one on /contact;
// change both together.
export const LLMS_SUMMARY =
	'Personal site of Oded Messer, a software engineer, architect, and engineering manager. He writes notes on software systems, architecture, processes, engineering leadership, and the paths that do not go as planned, including where AI helps engineering work and where it does not.';

export const AUTHOR_BIO =
	'Oded has over 13 years of experience. Most recently he led cloud and data at Prisma Photonics, which uses fiber sensing to monitor critical infrastructure. Before that he led engineering at Iterative (now DataChain), working on MLOps tools including DVC, CML, and DataChain. Earlier he worked on data science platform-as-a-service at Iguazio (now part of QuantumBlack, AI by McKinsey) and at Intel. He also does occasional consulting.';

// Rendered only on /contact.
export const CONTACT_EMAIL = 'odedmesser@gmail.com';

// GoatCounter site code (ADR-0008). Beacon is prod-only.
export const GOATCOUNTER_CODE = 'unhappypath';

// About/Projects/Notes/Links are homepage sections; Contact is a page (spec §3).
export const NAV = [
	{ href: '/#about', label: 'About' },
	{ href: '/#notes', label: 'Notes' },
	{ href: '/#projects', label: 'Projects' },
	{ href: '/#links', label: 'Links' },
	{ href: '/contact', label: 'Contact' },
];
