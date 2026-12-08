import type { APIRoute } from 'astro';
import { me, story, projects, sides, SITE, tenTors, beest } from '../data/content';

export const GET: APIRoute = () => {
	const body = [
		`# ${me.name}`,
		'',
		'> Maker from rural England studying Mechatronics and Robotics at Loughborough. Former Hack Club fellow, currently building a strandbeest.',
		'',
		...story,
		'',
		'## Projects',
		...projects.map((p) => `- ${p.name}${p.status ? ` (${p.status})` : ''}: ${p.blurb}`),
		'',
		'## On the side',
		...sides.map((p) => `- ${p.name}: ${p.blurb}${p.href ? ` (${new URL(p.href, SITE).href})` : ''}`),
		'',
		'## Contact',
		`- Email: ${me.email}`,
		...me.socials.map((s) => `- ${s.name}: ${s.url}`),
		`- CV: ${SITE}/cv.pdf`,
		'',
		`## Writing`,
		`- [${tenTors.title}](${SITE}/blog/${tenTors.slug})`,
		`- [${beest.title}](${SITE}/blog/${beest.slug})`
	].join('\n');
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
