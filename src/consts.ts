// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'jerpint';
export const SITE_DESCRIPTION = 'Technical writing on ML, AI, and software engineering';
export const BIO =
	'Member of technical staff at Onix, leading Tiny Labs and overseeing the entire AI stack. Previously Senior Applied Research Scientist at Mila. Park ranger for life of woltspace.';

// Who wrote this site, as schema.org data for search and answer engines.
export const PERSON = {
	'@type': 'Person',
	'@id': 'https://www.jerpint.io/#person',
	name: SITE_TITLE,
	url: 'https://www.jerpint.io/',
	description: BIO,
	jobTitle: 'Member of Technical Staff',
	worksFor: { '@type': 'Organization', name: 'Onix', url: 'https://onix.life' },
	sameAs: [
		'https://github.com/jerpint',
		'https://www.linkedin.com/in/jeremy-pinto',
		'https://twitter.com/jerpint',
		'https://huggingface.co/jerpint',
		'https://www.youtube.com/@jerpint',
		'https://scholar.google.com/citations?user=e-N_8owAAAAJ',
	],
};
