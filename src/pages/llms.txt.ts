import { getCollection } from 'astro:content';
import { BIO, SITE_DESCRIPTION, SITE_TITLE } from '../consts';

// The starting point for agents: https://llmstxt.org
export async function GET({ site }) {
	const url = (path: string) => new URL(path, site).href;
	const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

	const lines = [
		`# ${SITE_TITLE}`,
		'',
		`> ${BIO}`,
		'',
		`${SITE_DESCRIPTION}.`,
		'',
		'## About',
		'',
		`- [Who I am](${url('/about/')})`,
		`- [Resume](${url('/resume/')})`,
		`- [Talks](${url('/videos/')}): recordings, newest first`,
		`- [Publications](${url('/publications/')})`,
		'',
		'## Posts',
		'',
		...posts.map(({ id, data }) => {
			const day = data.pubDate.toISOString().slice(0, 10);
			return `- [${data.title}](${url(`/blog/${id}.txt`)}): ${data.description} (${day})`;
		}),
		'',
	];

	return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
