<script lang="ts">
	import { fade, scale, slide } from 'svelte/transition';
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
		isHidden = $bindable<boolean>(true),
		hide = () => (isHidden = true)
	}: Props = $props();

	let isClickable = $state<boolean>(false);

	function handleMouseDown(e: MouseEvent) {
		if (isClickable && !isHidden && !(e.target as HTMLElement).closest('.modal')) {
			e.stopImmediatePropagation();
			hide();
		}
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (isClickable && !isHidden && e.key === 'Escape') {
			e.stopImmediatePropagation();
			hide();
		}
	}
</script>

<svelte:body onmousedown={handleMouseDown} onkeydown={handleKeyDown} />

{#if !isHidden}
	<section class="overlay" transition:fade={{ duration: 300 }}></section>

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
		background: var(--overlay-color-bg, rgba(0, 0, 0, 0.5));
		backdrop-filter: blur(4px);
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
		border: none;
		border-radius: 0.5rem;
		box-shadow: var(--modal-shadow, 0 0 40px 0 var(--text-hover));
		color: var(--text);
		background-color: var(--background-light);
		min-height: 30vh;
		max-height: 90vh;
		height: fit-content;
		min-width: 30vw;
		max-width: 90vw;
		width: fit-content;
		z-index: 100;
	}

	.modal div {
		display: flex;
	}

	.modal-icon {
		align-items: center;
		justify-content: center;
		text-align: center;
		font-weight: 700;
		color: var(--header-color, var(--text));
		transition: color 0.3s;
	}

	.modal-header {
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		background-color: var(--header-color-bg, var(--background-dark));
		border: none;
		border-radius: 0.5rem 0.5rem 0 0;
		padding: 1rem;
		overflow: hidden;
		overflow-wrap: anywhere;
	}

	.modal-caption {
		flex: 1;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-weight: 500;
		color: var(--header-color, var(--text));
		transition: color 0.3s;
	}

	.modal-content {
		flex-direction: column;
		align-items: center;
		justify-content: flex-start;
		text-align: center;
		height: 100%;
		padding: 1rem;
		gap: 1rem;
		color: var(--modal-text, --text);
		overflow: auto;
		overflow-wrap: anywhere;
		white-space: break-spaces;
	}

	.modal-footer {
		flex-direction: row;
		justify-content: center;
	}

	.modal-cancel {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		padding: 0.5rem;
		border: none;
		border-radius: 0.5rem;
		color: var(--header-color, var(--text));
		background-color: transparent;
		cursor: pointer;
		transition:
			color 0.3s,
			scale 0.3s;
	}

	.modal-cancel:hover {
		color: var(--background-dark, var(--text-hover));
		scale: 1.1;
	}
</style>
