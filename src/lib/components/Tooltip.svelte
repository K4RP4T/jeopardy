<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { fade } from 'svelte/transition';

	interface Props {
		show: boolean;
		content: string;
		delay: number;
		anchorRect: DOMRect | null;
		tooltip: HTMLDivElement | null;
	}

	let {
		show,
		content,
		delay,
		anchorRect,
		tooltip = $bindable<HTMLDivElement | null>(null)
	}: Props = $props();

	let position = $state({ top: 0, left: 0 });

	const GAP = 8;

	const updatePosition: Attachment = () => {
		if (!tooltip || !anchorRect) return;
		position = computeTooltipPosition(anchorRect, tooltip.getBoundingClientRect(), 'top');
	};

	function computeTooltipPosition(anchor: DOMRect, tooltip: DOMRect, placement: 'top' | 'bottom') {
		const vw = window.innerWidth;
		const vh = window.innerHeight;

		let top = 0;
		let left = 0;

		switch (placement) {
			case 'bottom':
				top = anchor.bottom + GAP;
				left = anchor.left + anchor.width / 2 - tooltip.width / 2;
				break;

			case 'top':
				top = anchor.top - tooltip.height - GAP;
				left = anchor.left + anchor.width / 2 - tooltip.width / 2;
				break;
		}

		if (placement === 'bottom' && top + tooltip.height > vh)
			return computeTooltipPosition(anchor, tooltip, 'top');

		if (placement === 'top' && top < 0) return computeTooltipPosition(anchor, tooltip, 'bottom');

		top = Math.max(GAP, Math.min(top, vh - tooltip.height - GAP));
		left = Math.max(GAP, Math.min(left, vw - tooltip.width - GAP));

		return { top, left };
	}
</script>

{#if show}
	<div
		class="tooltip"
		style="top: {position.top}px; left: {position.left}px;"
		in:fade={{ duration: delay }}
		out:fade={{ duration: 100 }}
		bind:this={tooltip}
		{@attach updatePosition}
	>
		{content}
	</div>
{/if}
