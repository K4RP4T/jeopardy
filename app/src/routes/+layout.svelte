<script lang="ts">
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="layout">
	{@render children?.()}
</div>

<style>
	:root {
		--body: #3a3a6a;
		--text: #ffffe0;
		--text-hover: #ffffa0;
		--background: #2a2a4a;
		--background-hover: #1a1a2a;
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
		background-color: var(--body);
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
</style>
