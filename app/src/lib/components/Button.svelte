<script lang="ts">
    import { type Snippet } from 'svelte';

	interface Props {
		type: 'button' | 'link';
		id?: string;
		className?: string;
		title?: string;
		disabled?: boolean;
		href?: string;
		onclick?: () => void;
		content: Snippet;
	}

	let { type, id, className, title, disabled, href, onclick, content }: Props = $props();
</script>

{#if type === 'button'}
	<button {id} class={className} {title} aria-label={title} {disabled} {onclick}>{@render content()}</button>
{:else if type === 'link'}
	<a {id} class={className} {title} aria-label={title} {href} {onclick}>{@render content()}</a>
{/if}

<style lang="scss">
</style>
