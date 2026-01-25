<script lang="ts">
	import { type Snippet } from 'svelte';
	import { type Placement } from '$lib/classes/tooltip.svelte';
	import playSound from '$lib/utils/playSound';

	interface Props {
		type: 'button' | 'link';
		id?: string;
		className?: string;
		title: string;
		tooltip?: boolean;
		tooltipDuration?: number;
		tooltipDelay?: number;
		tooltipPlacement?: Placement;
		disabled?: boolean;
		href?: string;
		onclick?: (e: MouseEvent) => void;
		onmousedown?: (e: MouseEvent) => void;
		onkeydown?: (e: KeyboardEvent) => void;
		content: Snippet;
	}

	let {
		type,
		id,
		className,
		title,
		tooltip,
		tooltipDuration,
		tooltipDelay,
		tooltipPlacement,
		disabled,
		href,
		onclick,
		onmousedown,
		onkeydown,
		content
	}: Props = $props();

	const clickSFX = '/audio/click.wav';
	let btn = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);

	function handleClick() {
		if (!className?.includes('correct') && !className?.includes('wrong')) {
			playSound(clickSFX);
		}
	}
</script>

{#if type === 'button'}
	<button
		{id}
		class={'btn ' + (className ?? '') + (disabled ? ' disabled' : '')}
		data-tooltip={tooltip ? title : null}
		data-duration={tooltipDuration}
		data-delay={tooltipDelay}
		data-placement={tooltipPlacement}
		title={tooltip ? null : title}
		aria-label={title}
		tabindex={disabled ? -1 : 0}
		onclick={(e) => {
			if (disabled) return;
			handleClick();
			onclick?.(e);
		}}
		onmousedown={(e) => {
			if (disabled) return;
			onmousedown?.(e);
		}}
		onkeydown={(e) => {
			if (disabled) return;
			onkeydown?.(e);
		}}
		bind:this={btn}
	>
		{@render content()}
	</button>
{:else if type === 'link'}
	<a
		{id}
		class={'btn ' + (className ?? '') + (disabled ? ' disabled' : '')}
		data-tooltip={tooltip ? title : null}
		data-duration={tooltipDuration}
		data-delay={tooltipDelay}
		data-placement={tooltipPlacement}
		title={tooltip ? null : title}
		aria-label={title}
		tabindex={disabled ? -1 : 0}
		href={disabled ? '#' : href}
		onclick={(e) => {
			if (disabled) return;
			handleClick();
			onclick?.(e);
		}}
		onmousedown={(e) => {
			if (disabled) return;
			onmousedown?.(e);
		}}
		onkeydown={(e) => {
			if (disabled) return;
			onkeydown?.(e);
		}}
		bind:this={btn}
	>
		{@render content()}
	</a>
{/if}
