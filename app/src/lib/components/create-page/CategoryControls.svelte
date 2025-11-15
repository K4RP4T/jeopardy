<script lang="ts">
	import { type Game, MIN_CATEGORIES } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		index: number;
	}

	let { game, index }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function moveCategory(direction: number) {
		if (!game.moveCategory(index, direction)) {
			alert('You cannot move the category.');
			return;
		}
		autosave();
	}

	function deleteCategory() {
		if (!game.deleteCategory(index)) {
			alert(`You cannot have less than ${MIN_CATEGORIES} categories.`);
			return;
		}
		autosave();
	}
</script>

<div class="category-controls">
	<Button
		type="button"
		className="category-up-btn"
		title="Move Category Up"
		disabled={game.categories.length <= MIN_CATEGORIES}
		onclick={() => {
			moveCategory(-1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="3" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="category-delete-btn"
		title="Delete Category"
		disabled={game.categories.length <= MIN_CATEGORIES}
		onclick={deleteCategory}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:close-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="category-down-btn"
		title="Move Category Down"
		disabled={game.categories.length <= MIN_CATEGORIES}
		onclick={() => {
			moveCategory(1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="1" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
</div>
