<script lang="ts">
	import { type Snippet } from 'svelte';
	import playSound from '$lib/utils/playSound';

	interface Props {
		type: 'button' | 'link';
		id?: string;
		className?: string;
		style?: string;
		title?: string;
		disabled?: boolean;
		href?: string;
		onclick?: () => void;
		content: Snippet;
	}

	let { type, id, className, style, title, disabled, href, onclick, content }: Props = $props();

	const clickSFX = '/audio/click.wav';
	let btn = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);

	function handleClick() {
		if (btn && !btn.classList.contains('correct') && !btn.classList.contains('wrong')) {
			playSound(clickSFX);
		}
	}
</script>

{#if type === 'button'}
	<button
		{id}
		class={'btn ' + (className ?? '')}
		{style}
		{title}
		aria-label={title}
		{disabled}
		onclick={() => {
			handleClick();
			onclick?.();
		}}
		bind:this={btn}
	>
		{@render content()}
	</button>
{:else if type === 'link'}
	<a
		{id}
		class={'btn ' + (className ?? '') + (disabled ? ' disabled' : '')}
		{style}
		{title}
		aria-label={title}
		{href}
		onclick={() => {
			handleClick();
			onclick?.();
		}}
		bind:this={btn}
	>
		{@render content()}
	</a>
{/if}
