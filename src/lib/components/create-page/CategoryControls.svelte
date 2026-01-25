<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import { MIN_CATEGORIES } from '$lib/utils/constants';

	interface Props {
		game: Game;
		index: number;
		selectedId: number;
		title: string;
	}

	let { game, index, selectedId = $bindable<number>(), title }: Props = $props();

	function moveCategory(direction: number) {
		const result = game.moveCategory(index, direction);

		if (result.success === false) {
			alert('You cannot move the category.');
			return;
		}

		if (selectedId === index) {
			selectedId = result.newIndex;
		} else if (selectedId === result.newIndex) {
			selectedId = index;
		}
	}

	function deleteCategory() {
		if (!game.deleteCategory(index)) {
			alert(`You cannot have less than ${MIN_CATEGORIES} categories.`);
			return;
		}

		if (selectedId === index) {
			selectedId = -1;
		} else if (selectedId > index) {
			selectedId -= 1;
		}

		if (game.settings.doubleCount > game.categories.length * 5) {
			game.settings.doubleCount = game.categories.length * 5;
		}
	}
</script>

<div class="controls">
	<Button
		type="button"
		className="up-btn"
		title="Move {title ? title : index + 1 + '. category'} up"
		tooltip={true}
		tooltipPlacement="right"
		disabled={game.categories.length <= MIN_CATEGORIES}
		onclick={() => {
			moveCategory(-1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="3" width="1.5rem"
			></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="delete-btn"
		title="Delete {title ? title : index + 1 + '. category'}"
		tooltip={true}
		tooltipPlacement="right"
		disabled={game.categories.length <= MIN_CATEGORIES}
		onclick={deleteCategory}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:delete-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="down-btn"
		title="Move {title ? title : index + 1 + '. category'} down"
		tooltip={true}
		tooltipPlacement="right"
		disabled={game.categories.length <= MIN_CATEGORIES}
		onclick={() => {
			moveCategory(1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="1" width="1.5rem"
			></iconify-icon>
		{/snippet}
	</Button>
</div>
