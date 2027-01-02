<script lang="ts">
	import AppCard from '#lib/components/AppCard.svelte';
	import Carousel from '#lib/components/Carousel.svelte';
	import CarouselNav from '#lib/components/CarouselNav.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import { locale } from '#lib/locale.svelte.js';
	import type { SectionProps } from './registry';
	import type { AppsSection, ProgramsSection } from './types';

	// Shows either collection: apps or desktop programs (same card, different path).
	let { section, data }: SectionProps<AppsSection | ProgramsSection> = $props();
	const { t, href } = $derived(locale());
	const kind = $derived(section.type);
	const base = $derived(`/${kind}/`);
	const allLabel = $derived(kind === 'programs' ? t.allPrograms : t.allApps);
	const shown = $derived(data[kind].slice(0, section.limit ?? 6));

	let carousel = $state<Carousel>();
	let canPrev = $state(false);
	let canNext = $state(false);
</script>

{#if shown.length}
	<section class="section" id={section.id}>
		<div class="container">
			<SectionHeader eyebrow={section.eyebrow} title={section.title}>
				<CarouselNav {canPrev} {canNext} onprev={() => carousel?.prev()} onnext={() => carousel?.next()} />
				<a class="btn" href={href(base)}>{allLabel} <Icon name="arrow" size={16} /></a>
			</SectionHeader>
			<Carousel bind:this={carousel} bind:canPrev bind:canNext label={section.title ?? allLabel}>
				{#each shown as app, i (app.slug)}
					<AppCard {app} {base} delay={(i % 3) * 80} />
				{/each}
			</Carousel>
		</div>
	</section>
{/if}
