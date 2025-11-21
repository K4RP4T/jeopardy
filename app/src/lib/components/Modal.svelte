<script lang="ts">
	import { blur } from 'svelte/transition';
	import { type Snippet } from 'svelte';
	import Button from './Button.svelte';

	interface Props {
		icon: Snippet;
		header: Snippet;
		content: Snippet;
		footer: Snippet;
		isHidden: boolean;
		className?: string;
		hide?: () => void;
	}

	let {
		icon,
		header,
		content,
		footer,
		isHidden = $bindable<boolean>(true),
		className,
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
	<section class="overlay" transition:blur={{ duration: 300 }}></section>

	<div
		class={'modal ' + (className ?? '')}
		transition:blur={{ duration: 300 }}
		onintroend={() => (isClickable = true)}
		onoutroend={() => (isClickable = false)}
	>
		<div class="modal__header">
			<div class="modal__icon">{@render icon()}</div>
			<div class="modal__caption">{@render header()}</div>
			<Button type="button" className="modal__cancel" title="Cancel" onclick={hide}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:close-rounded" width="2rem"></iconify-icon>
				{/snippet}
			</Button>
		</div>
		<div class="modal__content">
			{@render content()}
		</div>
		<div class="modal__footer">
			{@render footer()}
		</div>
	</div>
{/if}
