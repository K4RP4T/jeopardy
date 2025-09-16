<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';

	interface Props {
		game: Game;
	}

	let { game }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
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
	onfocusout={() => {
		autosave();
	}}
/>
<button
	class="add-column-button"
	title="Add Column"
	aria-label="Add Column"
	disabled={game.columns.length >= 8}
	onclick={() => {
		if (game.columns.length >= 8) {
			alert('You can only have up to 8 columns.');
			return;
		}
		game.addColumn();
		autosave();
	}}><iconify-icon icon="material-symbols:add-2-rounded" width="1.5rem"></iconify-icon></button
>

<style>
	#name-input {
		flex: 1;
	}

	.add-column-button {
		font-size: 1.5rem;
		border-radius: 0 0.5rem 0.5rem 0;
		padding: 0.5rem;
	}
</style>
