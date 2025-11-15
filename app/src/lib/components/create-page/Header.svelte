<script lang="ts">
	import { type Game, MAX_CATEGORIES } from '$lib/classes/game.svelte';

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
	onfocusout={autosave}
/>
