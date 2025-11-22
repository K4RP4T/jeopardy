<script lang="ts">
	import Button from './Button.svelte';

	interface Props {
		type: 'text' | 'textarea' | 'number';
		id: string;
		className?: string;
		title?: string;
		disabled?: boolean;
		min?: number;
		max?: number;
		maxlength?: number;
		onclick?: () => void;
		value: string | number;
	}

	let {
		type,
		id,
		className,
		title,
		disabled,
		min,
		max,
		maxlength,
		onclick,
		value = $bindable<string | number>()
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
{:else if type === 'number'}
	<label for={id} class={'input__wrapper ' + (className ?? '')}>
		<input
			{type}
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
			bind:value
		/>
		<span class={'input__btn-container ' + (className ?? '')}>
			<Button
				type="button"
				className="input__btn"
				title="Increase Value"
				{disabled}
				onclick={() => {
					if (typeof value === 'number') {
						if (max === undefined || value < max) {
							value = value + 1;
						}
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
				{disabled}
				onclick={() => {
					if (typeof value === 'number') {
						if (min === undefined || value > min) {
							value = value - 1;
						}
					}
				}}
			>
				{#snippet content()}
					<iconify-icon icon="material-symbols:remove-rounded" width="1.5rem"></iconify-icon>
				{/snippet}
			</Button>
		</span>
	</label>
{/if}
