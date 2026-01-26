<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';
	import Tooltip from '$lib/components/Tooltip.svelte';
	import type { Placement } from '$lib/classes/tooltip.svelte';
	import { TOOLTIP_DURATION, TOOLTIP_DELAY } from '$lib/utils/constants';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();

	function toggleTooltip(e: MouseEvent) {
		let target = e.target as HTMLElement;

		if (!target.dataset.tooltip) {
			target = target.closest('[data-tooltip]') as HTMLElement;
			if (!target) {
				tooltipContent = '';
				tooltipShow = false;
				return;
			}
		}

		tooltipContent = target.dataset.tooltip!;
		tooltipDuration = parseInt(target.dataset.duration ?? `${TOOLTIP_DURATION}`);
		tooltipDelay = parseInt(target.dataset.delay ?? `${TOOLTIP_DELAY}`);
		tooltipPlacement = (target.dataset.placement as Placement) ?? 'top';
		anchorRect = target.getBoundingClientRect();
		tooltipShow = true;
	}

	let tooltipShow = $state<boolean>(false);
	let tooltipContent = $state<string>('');
	let tooltipDuration = $state<number>(TOOLTIP_DURATION);
	let tooltipDelay = $state<number>(TOOLTIP_DELAY);
	let tooltipPlacement = $state<Placement>('top');
	let anchorRect = $state<DOMRect | null>(null);
	let tooltip = $state<HTMLDivElement | null>(null);
</script>

<svelte:body onmouseover={toggleTooltip} onclick={toggleTooltip} />

<Tooltip
	show={tooltipShow}
	content={tooltipContent}
	duration={tooltipDuration}
	delay={tooltipDelay}
	placement={tooltipPlacement}
	{anchorRect}
	bind:tooltip
/>

<div class="layout">
	{@render children?.()}
</div>
