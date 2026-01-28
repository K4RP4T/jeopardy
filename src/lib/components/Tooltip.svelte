<script lang="ts">
	import { fade } from 'svelte/transition';
	import { cubicInOut } from 'svelte/easing';
	import { tick } from 'svelte';
	import type { Placement, Position } from '$lib/classes/tooltip.svelte';
	import { TOOLTIP_GAP } from '$lib/utils/constants';

	interface Props {
		show: boolean;
		content: string;
		duration: number;
		delay: number;
		placement?: Placement;
		anchorRect: DOMRect | null;
		tooltip: HTMLDivElement | null;
	}

	let {
		show,
		content,
		duration,
		delay,
		anchorRect,
		placement = 'top',
		tooltip = $bindable<HTMLDivElement | null>(null)
	}: Props = $props();

	let position = $state<Position>({
		tooltip: {
			top: 0,
			left: 0,
			placement: placement
		},
		arrow: {
			top: 0,
			left: 0
		}
	});

	let resizeObserver: ResizeObserver | null = null;

	const updatePosition = async () => {
		if (!tooltip || !anchorRect) return;

		await tick();

		position = computeTooltipPosition(anchorRect, tooltip.getBoundingClientRect(), placement);
	};

	function computeTooltipPosition(
		anchor: DOMRect,
		tooltip: DOMRect,
		placement: Placement
	): Position {
		const vw = window.innerWidth;
		const vh = window.innerHeight;

		let tooltipTop = 0;
		let tooltipLeft = 0;

		let arrowTop = 0;
		let arrowLeft = 0;

		switch (placement) {
			case 'top':
				tooltipTop = anchor.top - tooltip.height - TOOLTIP_GAP;
				tooltipLeft = anchor.left + anchor.width / 2 - tooltip.width / 2;
				arrowTop = tooltip.height;
				break;

			case 'right':
				tooltipTop = anchor.top + anchor.height / 2 - tooltip.height / 2;
				tooltipLeft = anchor.right + TOOLTIP_GAP;
				arrowLeft = 0;
				break;

			case 'bottom':
				tooltipTop = anchor.bottom + TOOLTIP_GAP;
				tooltipLeft = anchor.left + anchor.width / 2 - tooltip.width / 2;
				arrowTop = 0;
				break;

			case 'left':
				tooltipTop = anchor.top + anchor.height / 2 - tooltip.height / 2;
				tooltipLeft = anchor.left - tooltip.width - TOOLTIP_GAP;
				arrowLeft = tooltip.width;
				break;
		}

		if (placement === 'top' && tooltipTop < 0)
			return computeTooltipPosition(anchor, tooltip, 'bottom');

		if (placement === 'right' && tooltipLeft + tooltip.width > vw)
			return computeTooltipPosition(anchor, tooltip, 'left');

		if (placement === 'bottom' && tooltipTop + tooltip.height > vh)
			return computeTooltipPosition(anchor, tooltip, 'top');

		if (placement === 'left' && tooltipLeft < 0)
			return computeTooltipPosition(anchor, tooltip, 'right');

		tooltipTop = Math.max(TOOLTIP_GAP, Math.min(tooltipTop, vh - tooltip.height - TOOLTIP_GAP));
		tooltipLeft = Math.max(TOOLTIP_GAP, Math.min(tooltipLeft, vw - tooltip.width - TOOLTIP_GAP));

		if (placement === 'top' || placement === 'bottom')
			arrowLeft = anchor.left + anchor.width / 2 - tooltipLeft;
		else if (placement === 'left' || placement === 'right')
			arrowTop = anchor.top + anchor.height / 2 - tooltipTop;

		return {
			tooltip: { top: tooltipTop, left: tooltipLeft, placement },
			arrow: { top: arrowTop, left: arrowLeft }
		};
	}

	$effect(() => {
		if (!show || !tooltip) return;

		updatePosition();

		resizeObserver = new ResizeObserver(() => {
			updatePosition();
		});

		resizeObserver.observe(tooltip);

		return () => {
			resizeObserver?.disconnect();
			resizeObserver = null;
		};
	});
</script>

{#if show && content}
	<div
		class="tooltip tooltip--{position.tooltip.placement}"
		style="top: {position.tooltip.top}px; left: {position.tooltip.left}px;"
		in:fade={{ duration: duration, delay: delay, easing: cubicInOut }}
		out:fade={{ duration: 50 }}
		bind:this={tooltip}
	>
		<div class="tooltip__content">
			{@html content}
		</div>
		<div
			class="tooltip__arrow"
			style="top: {position.arrow.top}px; left: {position.arrow.left}px;"
		></div>
	</div>
{/if}
