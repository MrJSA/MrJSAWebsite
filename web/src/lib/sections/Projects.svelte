<script lang="ts">
	import Carousel from '#lib/components/Carousel.svelte';
	import CarouselNav from '#lib/components/CarouselNav.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import { locale } from '#lib/locale.svelte.js';
	import type { SectionProps } from './registry';
	import type { ProjectsSection } from './types';

	let { section, data }: SectionProps<ProjectsSection> = $props();
	const { t, href } = $derived(locale());

	const all = $derived(
		section.onlyFeatured ? data.projects.filter((p) => p.featured) : data.projects
	);
	const shown = $derived(all.slice(0, section.limit ?? 6));

	let carousel = $state<Carousel>();
	let canPrev = $state(false);
	let canNext = $state(false);
</script>

{#if shown.length}
	<section class="section" id={section.id}>
		<div class="container">
			<SectionHeader eyebrow={section.eyebrow} title={section.title}>
				<CarouselNav {canPrev} {canNext} onprev={() => carousel?.prev()} onnext={() => carousel?.next()} />
				<a class="btn" href={href('/projects/')}>{t.allProjects} <Icon name="arrow" size={16} /></a>
			</SectionHeader>
			<Carousel bind:this={carousel} bind:canPrev bind:canNext label={section.title ?? t.allProjects}>
				{#each shown as project, i (project.slug)}
					<ProjectCard {project} delay={(i % 3) * 80} />
				{/each}
			</Carousel>
		</div>
	</section>
{/if}
