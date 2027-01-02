<script lang="ts">
	import AppDetail from '#lib/components/AppDetail.svelte';

	let { data } = $props();
</script>

<AppDetail {data} kind="programs" />
