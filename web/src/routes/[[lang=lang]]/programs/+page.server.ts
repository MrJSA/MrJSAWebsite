import { langParam } from '#lib/i18n.js';
import { getCollections } from '#lib/server/content.js';

export function load({ params }) {
	return {
		programs: getCollections(langParam(params.lang)).programs.map((p) => ({ ...p, html: '' }))
	};
}
