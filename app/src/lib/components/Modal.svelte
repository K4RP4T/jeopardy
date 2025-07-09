<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import { type Snippet } from 'svelte';

	interface Props {
		icon: Snippet;
		header: Snippet;
		content: Snippet;
		footer: Snippet;
		isHidden: boolean;
		hide?: () => void;
	}

	let {
		icon,
		header,
		content,
		footer,
		isHidden = $bindable(true),
		hide = () => (isHidden = true)
	}: Props = $props();

	let isClickable: boolean = $state(false);

	function handleClick(e: MouseEvent) {
		if (isClickable && !isHidden && !(e.target as HTMLElement).closest('.modal')) {
			e.stopImmediatePropagation();
			hide();
		}
	}
</script>

<svelte:body onmousedown={handleClick} />

{#if !isHidden}
	<section class="overlay" transition:fade={{ duration: 300 }}>
		<div
			class="modal"
			transition:scale={{ duration: 300 }}
			onintroend={() => (isClickable = true)}
			onoutroend={() => (isClickable = false)}
		>
			<div class="modal-header">
				<div class="modal-icon">{@render icon()}</div>
				<div class="modal-caption">{@render header()}</div>
				<button class="modal-cancel" title="Cancel" aria-label="Cancel" onclick={() => hide()}
					><iconify-icon icon="material-symbols:close-rounded" width="2rem"></iconify-icon></button
				>
			</div>
			<div class="modal-content">
				{@render content()}
			</div>
			<div class="modal-footer">
				{@render footer()}
			</div>
		</div>
	</section>
{/if}

<style>
	iconify-icon {
		height: 2rem;
		width: 2rem;
	}

	.overlay {
		display: flex;
		justify-content: center;
		position: fixed;
		top: 0;
		bottom: 0;
		left: 0;
		right: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.6);
		backdrop-filter: blur(2px);
		z-index: 99;
	}

	.modal {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		border-width: 0.2rem;
		border-style: solid;
		border-radius: 1rem;
		border-color: var(--color, var(--text));
		color: var(--text);
		background-color: var(--background-hover);
		min-height: 30vh;
		max-height: 90vh;
		height: fit-content;
		min-width: 30vw;
		max-width: 90vw;
		width: fit-content;
		z-index: 100;
		transition:
			border-color 0.3s,
			color 0.3s,
			background-color 0.3s;
	}

	.modal div {
		display: flex;
	}

	.modal-icon {
		align-items: center;
		justify-content: center;
		text-align: center;
		font-weight: 700;
		color: var(--color, var(--text));
		transition: color 0.3s;
	}

	.modal-header {
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		background-color: var(--color-bg, var(--background));
		border-bottom-width: 0.2rem;
		border-bottom-style: solid;
		border-bottom-color: var(--color, var(--text));
		border-top-left-radius: 0.8rem;
		border-top-right-radius: 0.8rem;
		padding: 1rem;
		overflow: hidden;
		overflow-wrap: anywhere;
		transition:
			border-color 0.3s,
			background-color 0.3s;
	}

	.modal-caption {
		flex: 1;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-weight: 500;
		color: var(--color, var(--text));
		transition: color 0.3s;
	}

	.modal-content {
		flex-direction: column;
		align-items: center;
		justify-content: flex-start;
		text-align: center;
		height: 100%;
		padding: 1rem 1rem 0;
		gap: 1rem;
		color: var(--text);
		overflow: auto;
		overflow-wrap: anywhere;
	}

	.modal-footer {
		flex-direction: row;
		justify-content: space-evenly;
		padding: 1rem;
	}

	.modal-cancel {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		border: none;
		border-radius: 1rem;
		color: var(--color, var(--text));
		background-color: transparent;
		cursor: pointer;
		transition:
			color 0.3s,
			scale 0.3s;
	}

	.modal-cancel:hover {
		color: var(--background-hover, var(--text-hover));
		scale: 1.1;
	}
</style>
