<script lang="ts">
	import AppCard from '#lib/components/AppCard.svelte';
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { locale } from '#lib/locale.svelte.js';

	let { data } = $props();
	const { t } = $derived(locale());
</script>

<Seo title={t.programs} description={t.programsDescription} />

<section class="section">
	<div class="container">
		<SectionHeader eyebrow={t.download} title={t.programs} level={1} />
		{#if data.programs.length}
			<div class="grid">
				{#each data.programs as app, i (app.slug)}
					<AppCard {app} base="/programs/" delay={(i % 3) * 80} />
				{/each}
			</div>
		{:else}
			<p class="muted">{t.noPrograms}</p>
		{/if}
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
		gap: 20px;
	}
</style>
