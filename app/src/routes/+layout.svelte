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
		--body-light: #2866A4;
		--body-dark: #012B79;
		--text: #f5faff;
		--text-hover: #cce6ff;
		--background-light: #012979;
		--background-dark: #001d3d;

		--blue: #008064;
		--blue-hover: #009978;
		--blue-bg: #ccfff4;
		--blue-bg-hover: #e6fff9;

		--green: #428000;
		--green-hover: #4f9900;
		--green-bg: #e6ffcc;
		--green-bg-hover: #f3ffe6;

		--yellow: #808000;
		--yellow-hover: #999900;
		--yellow-bg: #ffffcc;
		--yellow-bg-hover: #ffffe6;

		--orange: #804200;
		--orange-hover: #994f00;
		--orange-bg: #ffe6cc;
		--orange-bg-hover: #fff3e6;

		--red: #800000;
		--red-hover: #990000;
		--red-bg: #fccfcf;
		--red-bg-hover: #fde7e7;

		--win: #00cc00;
		--win-hover: #00e600;
		--win-bg: #ccffcc;
		--win-bg-hover: #e6ffe6;

		--loss: #cc0000;
		--loss-hover: #e60000;
		--loss-bg: #ffcccc;
		--loss-bg-hover: #ffe6e6;

		--gold: #caa52b;
		--gold-bg: #f1e3bc;
		--gold-overlay: #55451199;
	}

	:global(*) {
		font-family: 'Lora', serif;
		box-sizing: border-box;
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

	:global(select) {
		background: url("data:image/svg+xml,<svg height='10px' width='10px' viewBox='0 0 16 16' fill='%23000000' xmlns='http://www.w3.org/2000/svg'><path d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/></svg>")
			no-repeat;
		background-position: calc(100% - 0.75rem) center !important;
		-moz-appearance: none !important;
		-webkit-appearance: none !important;
		appearance: none !important;
		padding-right: 2rem !important;
	}
</style>
