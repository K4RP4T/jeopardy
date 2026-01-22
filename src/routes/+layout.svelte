<script lang="ts">
	import '../app.css';
	import Tooltip from '$lib/components/Tooltip.svelte';

	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	function toggleTooltip(e: MouseEvent) {
		const target = e.target as HTMLElement;
		const content = target.getAttribute('data-tooltip');

		if (!content) {
			tooltipShow = false;
			return;
		}

		tooltipContent = content;
		tooltipDuration = parseInt(target.getAttribute('data-duration') ?? `${TOOLTIP_DURATION}`);
		tooltipDelay = parseInt(target.getAttribute('data-delay') ?? `${TOOLTIP_DELAY}`);
		anchorRect = target.getBoundingClientRect();
		tooltipShow = true;
	}

	const TOOLTIP_DURATION = 400;
	const TOOLTIP_DELAY = 300;

	let tooltipShow = $state<boolean>(false);
	let tooltipContent = $state<string>('');
	let tooltipDuration = $state<number>(TOOLTIP_DURATION);
	let tooltipDelay = $state<number>(TOOLTIP_DELAY);
	let anchorRect = $state<DOMRect | null>(null);
	let tooltip = $state<HTMLDivElement | null>(null);
</script>

<svelte:body onmouseover={toggleTooltip} />

<Tooltip
	show={tooltipShow}
	content={tooltipContent}
	duration={tooltipDuration}
	delay={tooltipDelay}
	{anchorRect}
	bind:tooltip
/>

<div class="layout">
	{@render children?.()}
</div>
