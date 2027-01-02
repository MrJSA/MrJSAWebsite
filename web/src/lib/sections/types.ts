import type { Link } from '#lib/types.js';

/**
 * Every homepage section is described by one of these. To add a new section type:
 *   1. add an interface here and include it in `HomeSection`,
 *   2. create the component in this folder,
 *   3. register it in `registry.ts`.
 */
interface SectionBase {
	/** Anchor id, so `/#<id>` scrolls to it. */
	id?: string;
	eyebrow?: string;
	title?: string;
}

export interface HeroSection extends SectionBase {
	type: 'hero';
	title: string;
	lead: string;
	/** Small announcement pill above the headline, e.g. pointing at the shop. */
	badge?: Link & { tag?: string };
	/** The first one is the primary button; `http…` links open in a new tab. */
	actions?: Link[];
	/** Right-hand visual. Defaults to 'chip'. */
	visual?: 'chip' | 'terminal' | 'none';
	terminal?: { prompt?: boolean; text: string }[];
}

export interface MarqueeSection extends SectionBase {
	type: 'marquee';
	items: string[];
	/** Seconds for one full loop. */
	speed?: number;
	/** 2 (default) adds a second, reversed row in outline type. */
	rows?: 1 | 2;
}

export interface ShopSection extends SectionBase {
	type: 'shop';
	lead?: string;
	/** Short selling points, shown as a checklist. */
	features?: string[];
	/** Button label; the link is always `site.shop.href`. */
	cta?: string;
}

export interface ServicesSection extends SectionBase {
	type: 'services';
}

export interface ProjectsSection extends SectionBase {
	type: 'projects';
	limit?: number;
	onlyFeatured?: boolean;
}

export interface AppsSection extends SectionBase {
	type: 'apps';
	limit?: number;
}

export interface ProgramsSection extends SectionBase {
	type: 'programs';
	limit?: number;
}

export interface SkillsSection extends SectionBase {
	type: 'skills';
	groups: { label: string; items: string[] }[];
}

export interface AboutSection extends SectionBase {
	type: 'about';
	paragraphs: string[];
	facts?: { label: string; value: string }[];
	/** Rendered as an interactive glitch portrait. `src` needs a transparent background. */
	portrait?: { src: string; alt: string; label?: string };
}

export interface ContactSection extends SectionBase {
	type: 'contact';
	lead?: string;
}

export interface MarkdownSection extends SectionBase {
	type: 'markdown';
	/** Slug of a file in `content/pages/` whose body is rendered inline. */
	page: string;
}

export type HomeSection =
	| HeroSection
	| MarqueeSection
	| ShopSection
	| ServicesSection
	| ProjectsSection
	| AppsSection
	| ProgramsSection
	| SkillsSection
	| AboutSection
	| ContactSection
	| MarkdownSection;
