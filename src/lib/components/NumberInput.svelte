<script lang="ts">
	import Button from './Button.svelte';
	import { INTERVAL_DELAY, TIMEOUT_DELAY } from '$lib/utils/constants';
	import once from '$lib/utils/once';

	interface Props {
		id: string;
		className?: string;
		title?: string;
		disabled?: boolean;
		min?: number;
		max?: number;
		onclick?: () => void;
		value: number;
	}

	let {
		id,
		className,
		title,
		disabled,
		min = -Infinity,
		max = Infinity,
		onclick,
		value = $bindable<number>()
	}: Props = $props();

	let interval: number;
	let timeout: number;
	let input: HTMLInputElement;

	function increment() {
		if (typeof value === 'number') {
			if (max === undefined || value < max) {
				value = value + 1;
			}
		}
	}

	function decrement() {
		if (typeof value === 'number') {
			if (min === undefined || value > min) {
				value = value - 1;
			}
		}
	}

	function handleDown(crement: () => void) {
		crement();
		timeout = setTimeout(() => {
			interval = setInterval(() => {
				crement();
			}, INTERVAL_DELAY);
		}, TIMEOUT_DELAY);
	}

	function handleUp() {
		clearTimeout(timeout);
		clearInterval(interval);
	}
</script>

<svelte:window onmouseup={handleUp} />

<label for={id} class={'input__wrapper ' + (className ?? '')}>
	<input
		type="number"
		{id}
		class={'input ' + (className ?? '')}
		placeholder={title}
		{title}
		aria-label={title}
		{disabled}
		autocomplete="off"
		{min}
		{max}
		{onclick}
		onfocusout={() => (value = Math.min(Math.max(value, min), max))}
		onfocusin={once(() => input.select())}
		bind:value
		bind:this={input}
	/>
	<span class={'input__btn-container ' + (className ?? '')}>
		<Button
			type="button"
			className="input__btn"
			title="Increase Value"
			disabled={disabled || (max !== undefined && value >= max)}
			onmousedown={() => handleDown(increment)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					increment();
				}
			}}
		>
			{#snippet content()}
				<iconify-icon icon="material-symbols:add-rounded" width="1.5rem"></iconify-icon>
			{/snippet}
		</Button>
		<Button
			type="button"
			className="input__btn"
			title="Decrease Value"
			disabled={disabled || (min !== undefined && value <= min)}
			onmousedown={() => handleDown(decrement)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					decrement();
				}
			}}
		>
			{#snippet content()}
				<iconify-icon icon="material-symbols:remove-rounded" width="1.5rem"></iconify-icon>
			{/snippet}
		</Button>
	</span>
</label>
