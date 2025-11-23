<script lang="ts">
	interface Props {
		type: 'text' | 'textarea';
		id: string;
		className?: string;
		title?: string;
		disabled?: boolean;
		maxlength?: number;
		onclick?: () => void;
		value: string;
	}

	let {
		type,
		id,
		className,
		title,
		disabled,
		maxlength,
		onclick,
		value = $bindable<string>()
	}: Props = $props();
</script>

{#if type === 'text'}
	<input
		{type}
		{id}
		class={'input ' + (className ?? '')}
		placeholder={title}
		{title}
		aria-label={title}
		{disabled}
		autocomplete="off"
		{maxlength}
		{onclick}
		bind:value
	/>
{:else if type === 'textarea'}
	<textarea
		{id}
		class={'input ' + (className ?? '')}
		placeholder={title}
		{title}
		aria-label={title}
		{disabled}
		autocomplete="off"
		{maxlength}
		{onclick}
		bind:value
	></textarea>
{/if}
