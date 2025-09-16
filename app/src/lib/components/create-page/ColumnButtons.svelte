<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';

	interface Props {
		game: Game;
		index: number;
	}

	let { game, index }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}
</script>

<div class="column-buttons">
	<button
		class="left-column-button"
		title="Move Column Left"
		aria-label="Move Column Left"
		disabled={index === 0}
		onclick={() => {
			if (index === 0) {
				alert('You cannot move the first column left.');
				return;
			}
			[game.columns[index - 1], game.columns[index]] = [
				game.columns[index],
				game.columns[index - 1]
			];
			autosave();
		}}
		><iconify-icon icon="material-symbols:arrow-left-alt-rounded" width="1.5rem"></iconify-icon>
	</button>
	<button
		class="delete-column-button"
		title="Delete Column"
		aria-label="Delete Column"
		disabled={game.columns.length <= 1}
		onclick={() => {
			if (game.columns.length <= 1) {
				alert('You cannot have less than one column.');
				return;
			}
			game.columns = game.columns.filter((_, i) => i !== index);
			autosave();
		}}
		><iconify-icon icon="material-symbols:close-rounded" width="1.5rem"></iconify-icon>
	</button>
	<button
		class="right-column-button"
		title="Move Column Right"
		aria-label="Move Column Right"
		disabled={index === game.columns.length - 1}
		onclick={() => {
			if (index === game.columns.length - 1) {
				alert('You cannot move the last column right.');
				return;
			}
			[game.columns[index], game.columns[index + 1]] = [
				game.columns[index + 1],
				game.columns[index]
			];
			autosave();
		}}
		><iconify-icon icon="material-symbols:arrow-right-alt-rounded" width="1.5rem"></iconify-icon>
	</button>
</div>

<style>
	.column-buttons {
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
	}

	.column-buttons button {
		flex: 1;
		font-size: 1.5rem;
		padding: 0.5rem;
		border-radius: 0;
	}

	.column-buttons button:hover {
		z-index: 1;
	}

	.column-buttons button:first-child {
		border-radius: 0.5rem 0 0 0.5rem;
	}

	.column-buttons button:last-child {
		border-radius: 0 0.5rem 0.5rem 0;
	}
</style>
