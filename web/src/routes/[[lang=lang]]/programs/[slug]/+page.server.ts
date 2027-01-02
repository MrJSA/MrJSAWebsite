import { langEntry, langParam, langs } from '#lib/i18n.js';
import { findOr404, getCollections } from '#lib/server/content.js';

export function entries() {
	return langs.flatMap((lang) =>
		getCollections(lang).programs.map((a) => ({ ...langEntry(lang), slug: a.slug }))
	);
}

export function load({ params }) {
	const { programs } = getCollections(langParam(params.lang));
	const app = findOr404(programs, params.slug);
	const index = programs.indexOf(app);
	const neighbour = (i: number) => (programs[i] ? { slug: programs[i].slug, title: programs[i].title } : undefined);
	return {
		app: { ...app, privacyHtml: undefined },
		hasPrivacy: !!app.privacyHtml,
		prev: neighbour(index - 1),
		next: neighbour(index + 1)
	};
}
