<script lang="ts">
	import { type Game, MAX_COLUMNS } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
	}

	let { game }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function addColumn() {
		if (!game.addColumn()) {
			alert(`You can only have up to ${MAX_COLUMNS} columns.`);
			return;
		}
		autosave();
	}
</script>

<input
	id="name-input"
	class="game-input"
	title="Game Name"
	autocomplete="off"
	maxlength="60"
	placeholder="Game Name"
	bind:value={game.name}
	onfocusout={autosave}
/>
<Button
	type="button"
	className="add-column-button"
	title="Add Column"
	disabled={game.columns.length >= MAX_COLUMNS}
	onclick={addColumn}
>
	{#snippet content()}
		<iconify-icon icon="material-symbols:add-2-rounded" width="1.5rem"></iconify-icon>
	{/snippet}
</Button>
