import { site } from '#lib/config/site.js';
import { defaultLang, langs, localize } from '#lib/i18n.js';
import { getCollections } from '#lib/server/content.js';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
	if (site.url.includes('example.com') || site.email.includes('example.com')) {
		console.warn('\n⚠  site.url / site.email in src/lib/config/site.ts are still placeholders.\n');
	}
	const { projects, apps, programs, pages } = getCollections(defaultLang);
	// `lastmod` only where the content has a date — search engines ignore it once it proves unreliable.
	const entries: { path: string; date?: string }[] = [
		{ path: '/' },
		{ path: '/projects/' },
		...projects.map((p) => ({ path: `/projects/${p.slug}/`, date: p.date })),
		{ path: '/apps/' },
		...apps.flatMap((a) => [
			{ path: `/apps/${a.slug}/`, date: a.date },
			...(a.privacyHtml ? [{ path: `/apps/${a.slug}/privacy/` }] : [])
		]),
		{ path: '/programs/' },
		...programs.map((p) => ({ path: `/programs/${p.slug}/`, date: p.date })),
		...pages.map((p) => ({ path: `/${p.slug}/` }))
	];
	// Every page exists in every language; each URL lists all its language versions.
	const urls = entries
		.flatMap((e) =>
			langs.map((lang) => {
				const alternates = [...langs, 'x-default' as const]
					.map((l) => {
						const href = site.url + localize(e.path, l === 'x-default' ? defaultLang : l);
						return `<xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`;
					})
					.join('');
				const lastmod = e.date ? `<lastmod>${e.date}</lastmod>` : '';
				return `  <url><loc>${site.url}${localize(e.path, lang)}</loc>${lastmod}${alternates}</url>`;
			})
		)
		.join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
