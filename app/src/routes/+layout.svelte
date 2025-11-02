<script lang="ts">
	import '../app.css';
	import playSound from '$lib/utils/playSound';

	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	const clickSFX = '/audio/click.wav';

	function handleButtonClick(e: MouseEvent) {
		const target = (e.target as HTMLElement).closest('button, a');
		if (target && !target.classList.contains('correct') && !target.classList.contains('wrong')) {
			playSound(clickSFX);
		}
	}
</script>

<svelte:body
	onclick={(e) => {
		handleButtonClick(e);
	}}
/>

<div class="layout">
	{@render children?.()}
</div>

<style lang="scss">
	.layout {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		min-height: calc(100vh - 1rem);
	}
</style>
