import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AUTHOR, AUTHOR_BIO, LLMS_SUMMARY, SITE_TITLE } from '../consts';
import { byNewest, isoDate, postPath } from '../utils';

// https://llmstxt.org/ index (ADR-0015). Generated from the collections so a new
// note or project card shows up without touching this file.
const plain = (md: string) =>
	md
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/\*\*/g, '')
		.replace(/\s+/g, ' ')
		.trim();

export const GET: APIRoute = async ({ site }) => {
	const base = new URL(site!).origin;
	const posts = (await getCollection('notes')).sort(byNewest);
	const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

	const body = `# ${SITE_TITLE}

> ${LLMS_SUMMARY}

${AUTHOR_BIO}

## About

- [Home](${base}/): Site intro, recent notes, project cards, and recommended links.
- [Contact](${base}/contact): Oded's background and how to reach him.
- [GitHub](${AUTHOR.github}): Oded's GitHub profile.
- [LinkedIn](${AUTHOR.linkedin}): Oded's LinkedIn profile.

## Notes

${posts
	.map(
		(post) =>
			`- [${post.data.title}](${base}${postPath(post)}): ${post.data.description} (${isoDate(post.data.pubDate)})`,
	)
	.join('\n')}
- [All notes](${base}/notes): Every note, newest first.

## Projects

${projects
	.map(({ data, body }) => {
		const site = data.website ?? data.live;
		return `- [${data.title}](${data.github}): ${plain(body ?? '')}${site ? ` Site: ${site}` : ''}`;
	})
	.join('\n')}

## Optional

- [Full text of all notes](${base}/llms-full.txt): Every note as Markdown in one file.
- [RSS feed](${base}/rss.xml): Full text of every note as HTML.
- [Links](${base}/#links): Recommended reads, newsletters, and tools.
`;

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
