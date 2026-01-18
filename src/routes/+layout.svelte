<script lang="ts">
	import '../app.css';
	import Tooltip from '$lib/components/Tooltip.svelte';

	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	function toggleTooltip(e: MouseEvent) {
		setTimeout(() => {
			const target = e.target as HTMLElement;
			const content = target.getAttribute('data-tooltip');

			if (!content) {
				tooltipShow = false;
				return;
			}

			tooltipContent = content;
			tooltipDelay = parseInt(target.getAttribute('data-delay') ?? `${TOOLTIP_DELAY}`);
			anchorRect = target.getBoundingClientRect();
			tooltipShow = true;
		}, 100);
	}

	const TOOLTIP_DELAY = 300;

	let tooltipShow = $state<boolean>(false);
	let tooltipContent = $state<string>('');
	let tooltipDelay = $state<number>(TOOLTIP_DELAY);
	let anchorRect = $state<DOMRect | null>(null);
	let tooltip = $state<HTMLDivElement | null>(null);
</script>

<svelte:body onmouseover={toggleTooltip} />

<Tooltip
	show={tooltipShow}
	content={tooltipContent}
	delay={tooltipDelay}
	{anchorRect}
	bind:tooltip
/>

<div class="layout">
	{@render children?.()}
</div>
