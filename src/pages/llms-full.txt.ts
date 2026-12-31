import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LLMS_SUMMARY, SITE_TITLE } from '../consts';
import { byNewest, isoDate, postPath } from '../utils';

// Every note's Markdown source in one file, linked from /llms.txt (ADR-0015).
// Colocated images are hashed into /_astro/ at build time, so a `./` path in the
// source resolves nowhere; only the alt text is kept.
const localImages = /!\[([^\]]*)\]\(\.\/[^)]+\)/g;

export const GET: APIRoute = async ({ site }) => {
	const base = new URL(site!).origin;
	const posts = (await getCollection('notes')).sort(byNewest);

	const notes = posts.map((post) => {
		const { title, description, pubDate, updatedDate } = post.data;
		const dates = `Published: ${isoDate(pubDate)}${updatedDate ? `\nUpdated: ${isoDate(updatedDate)}` : ''}`;
		return `# ${title}

URL: ${base}${postPath(post)}
${dates}

> ${description}

${(post.body ?? '').replace(localImages, '[Image: $1]').trim()}
`;
	});

	const body = `# ${SITE_TITLE}: full text of all notes

> ${LLMS_SUMMARY}

${notes.join('\n---\n\n')}`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
