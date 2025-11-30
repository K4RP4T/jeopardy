<script lang="ts">
	import { type Snippet } from 'svelte';
	import playSound from '$lib/utils/playSound';

	interface Props {
		id: string;
		className?: string;
		title?: string;
		disabled?: boolean;
		checked: boolean;
		content: Snippet;
		onchange?: (e: Event) => void;
	}

	let {
		id,
		className,
		title,
		disabled,
		checked = $bindable<boolean>(),
		content,
		onchange
	}: Props = $props();

	const clickSFX = '/audio/click.wav';

	function onkeydown(e: KeyboardEvent) {
		if (e.key === ' ' || e.key === 'Enter') {
			if (disabled) return;
			e.preventDefault();
			checked = !checked;
			playSound(clickSFX);
		}
	}
</script>

<label
	for={id}
	class={'checkbox ' +
		(className ?? '') +
		(disabled ? ' disabled' : '') +
		(checked ? ' checked' : '')}
	{title}
	aria-label={title}
>
	<input
		type="checkbox"
		hidden
		{id}
		{disabled}
		onchange={(e) => {
			playSound(clickSFX);
			onchange?.(e);
		}}
		bind:checked
	/>
	<span
		role="checkbox"
		class={'checkbox__box ' +
			(className ?? '') +
			(disabled ? ' disabled' : '') +
			(checked ? ' checked' : '')}
		aria-checked={checked}
		aria-disabled={disabled}
		tabindex={disabled ? -1 : 0}
		{onkeydown}
	></span>
	<span class="checkbox__text">
		{@render content()}
	</span>
</label>
