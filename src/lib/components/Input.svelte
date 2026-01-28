<script lang="ts">
	interface Props {
		type: 'text' | 'textarea';
		id: string;
		className?: string;
		title: string;
		label?: boolean;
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
		label,
		disabled,
		maxlength,
		onclick,
		value = $bindable<string>()
	}: Props = $props();
</script>

{#if type === 'text'}
	{#if label}
		<label for={id} class="input__label input__label--text">{title}</label>
	{/if}
	<input
		{type}
		{id}
		class={'input input--text ' + (className ?? '') + (label ? ' input--label' : '')}
		placeholder={label ? '' : title}
		title={label ? '' : title}
		aria-label={title}
		{disabled}
		autocomplete="off"
		{maxlength}
		{onclick}
		bind:value
	/>
{:else if type === 'textarea'}
	{#if label}
		<label for={id} class="input__label input__label--textarea">{title}</label>
	{/if}
	<textarea
		{id}
		class={'input input--textarea ' + (className ?? '') + (label ? ' input--label' : '')}
		placeholder={label ? '' : title}
		title={label ? '' : title}
		aria-label={title}
		{disabled}
		autocomplete="off"
		{maxlength}
		{onclick}
		bind:value
	></textarea>
{/if}
