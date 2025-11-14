<script lang="ts">
	import { type Game, MIN_COLUMNS } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		index: number;
	}

	let { game, index }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function moveColumn(direction: number) {
		if (!game.moveColumn(index, direction)) {
			alert('You cannot move the column.');
			return;
		}
		autosave();
	}

	function deleteColumn() {
		if (!game.deleteColumn(index)) {
			alert('You cannot have less than one column.');
			return;
		}
		autosave();
	}
</script>

<div class="column-buttons">
	<Button
		type="button"
		className="left-column-button"
		title="Move Column Left"
		disabled={game.columns.length <= MIN_COLUMNS}
		onclick={() => {
			moveColumn(-1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-left-alt-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="delete-column-button"
		title="Delete Column"
		disabled={game.columns.length <= MIN_COLUMNS}
		onclick={deleteColumn}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:close-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="right-column-button"
		title="Move Column Right"
		disabled={game.columns.length <= MIN_COLUMNS}
		onclick={() => {
			moveColumn(1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-right-alt-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
</div>
