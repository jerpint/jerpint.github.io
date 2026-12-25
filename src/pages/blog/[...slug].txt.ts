import { getCollection } from 'astro:content';
import { SITE_TITLE } from '../../consts';

// Each post as plain text, next to its page: /blog/<post>.txt
export async function getStaticPaths() {
	const posts = await getCollection('blog');
	return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export function GET({ props: { post }, site }) {
	const { title, description, pubDate } = post.data;
	const head = [
		`# ${title}`,
		'',
		`> ${description}`,
		'',
		`By ${SITE_TITLE}, ${pubDate.toISOString().slice(0, 10)}. ${new URL(`/blog/${post.id}/`, site).href}`,
	];
	return new Response(`${head.join('\n')}\n\n${post.body?.trim() ?? ''}\n`, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
}
