<script lang="ts">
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

<style>
	:root {
		--body-light: #122ea1;
		--body-dark: #061347;
		--text: #f5faff;
		--text-hover: #cce6ff;
		--background-light: #0d1c59;
		--background-dark: #131b39;

		--blue: #008064;
		--blue-bg: #ccfff4;
		--green: #428000;
		--green-bg: #e6ffcc;
		--yellow: #808000;
		--yellow-bg: #ffffcc;
		--orange: #804200;
		--orange-bg: #ffe6cc;
		--red: #800000;
		--red-bg: #ffcccc;

		--win: #00cc00;
		--win-bg: #ccffcc;
		--lose: #cc0000;
		--lose-bg: #ffcccc;
	}

	:global(*) {
		font-family: 'Lora', serif;
	}

	:global(body) {
		margin: 0;
		padding: 0;
		font-optical-sizing: auto;
		font-weight: 400;
		font-style: normal;
		font-size: 24px;
		color: var(--text);
		background-image: radial-gradient(circle, var(--body-light), var(--body-dark));
	}

	:global(iconify-icon) {
		display: inline-block;
		width: 1.25rem;
		height: 1.25rem;
	}

	.layout {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		min-height: calc(100vh - 1rem);
		min-width: fit-content;
	}

	:global(::-webkit-scrollbar) {
		width: 0.5rem;
	}

	:global(::-webkit-scrollbar-track) {
		background-color: var(--background-light);
		border-radius: 0;
	}

	:global(::-webkit-scrollbar-corner) {
		background-color: var(--background-light);
		border-radius: 0;
	}

	:global(::-webkit-scrollbar-thumb) {
		background-color: var(--text);
		border-radius: 0;
	}

	:global(::-webkit-scrollbar-thumb:hover) {
		background-color: var(--text-hover);
	}
</style>
