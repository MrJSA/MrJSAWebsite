<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';

	/**
	 * A row of cards: 3 side by side on wide screens (2 on tablets, 1 on phones). The rest is reached only with
	 * `prev()` / `next()` (the arrow buttons the section renders), one card per step; there is no scrollbar and
	 * no drag. `canPrev` / `canNext` say whether there is anything left to show in each direction, so the
	 * section can hide or disable its arrows.
	 */
	let {
		label,
		canPrev = $bindable(false),
		canNext = $bindable(false),
		children
	}: { label: string; canPrev?: boolean; canNext?: boolean; children: Snippet } = $props();

	let track = $state<HTMLDivElement>();

	function step(): number {
		const first = track?.firstElementChild as HTMLElement | null;
		if (!track || !first) return 0;
		const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
		return first.offsetWidth + gap;
	}

	function update() {
		if (!track) return;
		const max = track.scrollWidth - track.clientWidth;
		canPrev = track.scrollLeft > 2;
		canNext = track.scrollLeft < max - 2;
	}

	function go(dir: -1 | 1) {
		if (!track) return;
		const s = step();
		if (!s) return;
		// Land on a card boundary, so a card is never left half visible.
		const index = Math.round(track.scrollLeft / s) + dir;
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		track.scrollTo({ left: index * s, behavior: reduce ? 'auto' : 'smooth' });
	}

	export const prev = () => go(-1);
	export const next = () => go(1);

	onMount(() => {
		update();
		// Re-check when the layout changes (window resize: 3 → 2 → 1 cards per view).
		const observer = new ResizeObserver(() => {
			const s = step();
			// Keep the view on a card boundary after the card width changed.
			if (track && s) track.scrollLeft = Math.round(track.scrollLeft / s) * s;
			update();
		});
		if (track) observer.observe(track);
		return () => observer.disconnect();
	});
</script>

<div class="track" bind:this={track} onscroll={update} role="region" aria-label={label}>
	{@render children()}
</div>

<style>
	.track {
		--gap: 20px;
		--per-view: 3;
		display: flex;
		gap: var(--gap);
		overflow-x: hidden;
		/* Room for the cards' hover lift and shadow, which overflow: hidden would otherwise cut off. */
		padding: 12px 6px 28px;
		margin: -12px -6px -28px;
	}
	.track > :global(*) {
		flex: 0 0 calc((100% - (var(--per-view) - 1) * var(--gap)) / var(--per-view));
		min-width: 0;
	}
	@media (max-width: 1020px) {
		.track {
			--per-view: 2;
		}
	}
	@media (max-width: 680px) {
		.track {
			--per-view: 1;
		}
	}
</style>
