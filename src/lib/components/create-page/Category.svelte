<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import CategoryControls from './CategoryControls.svelte';
	import Button from '../Button.svelte';
	import Input from '../Input.svelte';
	import { MAX_INPUT_LENGTH } from '$lib/utils/constants';

	interface Props {
		game: Game;
		category: Category;
		cIndex: number;
		selectedId: number;
		categoriesContainer: HTMLElement;
	}

	let {
		game,
		category = $bindable<Category>(),
		cIndex,
		selectedId = $bindable<number>(),
		categoriesContainer
	}: Props = $props();

	function selectCategory() {
		if (selectedId === cIndex) {
			selectedId = -1;
			return;
		}

		selectedId = cIndex;

		const prev = categoriesContainer.scrollTop;
		requestAnimationFrame(() => {
			categoriesContainer.scrollTop = prev;
		});
	}
</script>

<CategoryControls {game} index={cIndex} bind:selectedId title={category.title} />
<Input
	type="textarea"
	id="category-input-{cIndex}"
	className="category-input {selectedId === cIndex ? 'active' : ''}"
	title="Category"
	label={true}
	maxlength={MAX_INPUT_LENGTH}
	bind:value={category.title}
	onclick={() => {
		if (selectedId !== cIndex) selectCategory();
	}}
/>
<Button
	type="button"
	className="category-btn small-btn {selectedId === cIndex ? 'active' : ''}"
	title={(selectedId === cIndex ? 'Hide contents of ' : 'Show contents of ') +
		(category.title || cIndex + 1 + '. category')}
	tooltip={true}
	tooltipPlacement="right"
	onclick={selectCategory}
>
	{#snippet content()}
		<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" width="1.5rem"></iconify-icon>
	{/snippet}
</Button>
