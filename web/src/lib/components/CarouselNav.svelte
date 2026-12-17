<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { locale } from '#lib/locale.svelte.js';

	/** The ‹ › buttons for a `Carousel`; hidden while every card already fits. */
	let {
		canPrev,
		canNext,
		onprev,
		onnext
	}: { canPrev: boolean; canNext: boolean; onprev: () => void; onnext: () => void } = $props();
	const { t } = $derived(locale());
</script>

{#if canPrev || canNext}
	<div class="nav">
		<button type="button" class="btn arrow" onclick={onprev} disabled={!canPrev} aria-label={t.scrollLeft}>
			<Icon name="chevronLeft" size={18} />
		</button>
		<button type="button" class="btn arrow" onclick={onnext} disabled={!canNext} aria-label={t.scrollRight}>
			<Icon name="chevronRight" size={18} />
		</button>
	</div>
{/if}

<style>
	.nav {
		display: inline-flex;
		gap: 8px;
	}
	.arrow {
		width: 46px;
		padding: 0;
	}
	.arrow:disabled {
		opacity: 0.35;
		cursor: default;
		transform: none;
		border-color: var(--border-strong);
	}
</style>
