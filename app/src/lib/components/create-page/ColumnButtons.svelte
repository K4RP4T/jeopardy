<script lang="ts">
	import { type Game, MIN_COLUMNS } from '$lib/classes/game.svelte';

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
		disabled={game.columns.length <= MIN_COLUMNS}
		onclick={() => {
			if (!game.moveColumn(index, -1)) {
				alert('You cannot move the column.');
				return;
			}
			autosave();
		}}
		><iconify-icon icon="material-symbols:arrow-left-alt-rounded" width="1.5rem"></iconify-icon>
	</button>
	<button
		class="delete-column-button"
		title="Delete Column"
		aria-label="Delete Column"
		disabled={game.columns.length <= MIN_COLUMNS}
		onclick={() => {
			if (!game.deleteColumn(index)) {
				alert('You cannot have less than one column.');
				return;
			}
			autosave();
		}}
		><iconify-icon icon="material-symbols:close-rounded" width="1.5rem"></iconify-icon>
	</button>
	<button
		class="right-column-button"
		title="Move Column Right"
		aria-label="Move Column Right"
		disabled={game.columns.length <= MIN_COLUMNS}
		onclick={() => {
			if (!game.moveColumn(index, 1)) {
				alert('You cannot move the column.');
				return;
			}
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
