<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import CategoryControls from './CategoryControls.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		category: Category;
		cIndex: number;
		selectedId: number;
		isQuestionModalHidden: boolean;
	}

	let {
		game,
		category = $bindable<Category>(),
		cIndex,
		selectedId = $bindable<number>(),
		isQuestionModalHidden = $bindable<boolean>()
	}: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function selectCategory() {
		if (selectedId === cIndex) {
			selectedId = -1;
			return;
		}

		selectedId = cIndex;
	}
</script>

<CategoryControls {game} index={cIndex} bind:selectedId />
<textarea
	id="category-input-{cIndex}"
	class="game-input category-input {selectedId === cIndex ? 'active' : ''}"
	title="Category"
	autocomplete="off"
	maxlength="60"
	placeholder="Category"
	bind:value={category.title}
	onfocusin={() => {
		if (selectedId !== cIndex) selectCategory();
	}}
	onfocusout={autosave}
></textarea>
<Button
	type="button"
	className="category-btn {selectedId === cIndex ? 'active' : ''}"
	title="View Category"
	onclick={selectCategory}
>
	{#snippet content()}
		<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" width="1.5rem"></iconify-icon>
	{/snippet}
</Button>
