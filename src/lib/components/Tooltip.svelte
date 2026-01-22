<script lang="ts">
	import { fade } from 'svelte/transition';
	import { tick } from 'svelte';

	interface Props {
		show: boolean;
		content: string;
		duration: number;
		delay: number;
		anchorRect: DOMRect | null;
		tooltip: HTMLDivElement | null;
	}

	let {
		show,
		content,
		duration,
		delay,
		anchorRect,
		tooltip = $bindable<HTMLDivElement | null>(null)
	}: Props = $props();

	interface Position {
		tooltip: {
			top: number;
			left: number;
			placement: 'top' | 'bottom';
		};
		arrow: {
			top: number;
			left: number;
		};
	}

	let position = $state<Position>({
		tooltip: {
			top: 0,
			left: 0,
			placement: 'top'
		},
		arrow: {
			top: 0,
			left: 0
		}
	});

	let resizeObserver: ResizeObserver | null = null;

	const GAP = 8;

	const updatePosition = async () => {
		if (!tooltip || !anchorRect) return;

		await tick();

		position = computeTooltipPosition(anchorRect, tooltip.getBoundingClientRect(), 'top');
	};

	function computeTooltipPosition(
		anchor: DOMRect,
		tooltip: DOMRect,
		placement: 'top' | 'bottom'
	): Position {
		const vw = window.innerWidth;
		const vh = window.innerHeight;

		let tooltipTop = 0;
		let tooltipLeft = 0;

		let arrowTop = 0;
		let arrowLeft = 0;

		switch (placement) {
			case 'bottom':
				tooltipTop = anchor.bottom + GAP;
				tooltipLeft = anchor.left + anchor.width / 2 - tooltip.width / 2;
				arrowTop = -GAP * 2;
				break;

			case 'top':
				tooltipTop = anchor.top - tooltip.height - GAP;
				tooltipLeft = anchor.left + anchor.width / 2 - tooltip.width / 2;
				arrowTop = tooltip.height;
				break;
		}

		if (placement === 'bottom' && tooltipTop + tooltip.height > vh)
			return computeTooltipPosition(anchor, tooltip, 'top');

		if (placement === 'top' && tooltipTop < 0)
			return computeTooltipPosition(anchor, tooltip, 'bottom');

		tooltipTop = Math.max(GAP, Math.min(tooltipTop, vh - tooltip.height - GAP));
		tooltipLeft = Math.max(GAP, Math.min(tooltipLeft, vw - tooltip.width - GAP));

		arrowLeft = anchor.left + anchor.width / 2 - tooltipLeft;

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

{#if show}
	<div
		class="tooltip tooltip--{position.tooltip.placement}"
		style="top: {position.tooltip.top}px; left: {position.tooltip.left}px;"
		in:fade={{ duration: duration, delay: delay }}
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
