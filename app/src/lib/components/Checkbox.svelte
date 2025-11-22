<script lang="ts">
	import { type Snippet } from 'svelte';

	interface Props {
		id: string;
		className?: string;
		style?: string;
		title?: string;
		disabled?: boolean;
		checked: boolean;
		content: Snippet;
	}

	let {
		id,
		className,
		style,
		title,
		disabled,
		checked = $bindable<boolean>(),
		content
	}: Props = $props();

	function onclick(e: MouseEvent) {
		if (disabled) return;
		e.preventDefault();
		checked = !checked;
	}

	function onkeydown(e: KeyboardEvent) {
		if (disabled) return;
		if (e.key === ' ' || e.key === 'Enter') {
			e.preventDefault();
			checked = !checked;
		}
	}
</script>

<label
	for={id}
	class={'checkbox__container ' +
		(className ?? '') +
		(disabled ? ' disabled' : '') +
		(checked ? ' checked' : '')}
>
	<input type="checkbox" hidden {id} {disabled} bind:checked />
	<span
		role="checkbox"
		class={'checkbox__box ' +
			(className ?? '') +
			(disabled ? ' disabled' : '') +
			(checked ? ' checked' : '')}
		{style}
		{title}
		aria-label={title}
		aria-checked={checked}
		aria-disabled={disabled}
		tabindex={disabled ? -1 : 0}
		{onclick}
		{onkeydown}
	></span>
	<span class="checkbox__text">
		{@render content()}
	</span>
</label>
