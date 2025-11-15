<script lang="ts">
	import { onMount } from 'svelte';
	import { Game } from '$lib/classes/game.svelte';
	import loadFile from '$lib/utils/loadFile';
	import Button from '../Button.svelte';
	import downloadJson from '$lib/utils/downloadJson';

	interface Props {
		game: Game;
		fileInput: HTMLInputElement | null;
	}

	let { game, fileInput }: Props = $props();

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	function saveGame() {
		if (!game.name) {
			alert('Please name the game.');
			return;
		}
		downloadJson(game);
		localStorage.removeItem('create');
	}

	function loadGame(onLoad: boolean) {
		const gameData = localStorage.getItem('create');
		if (!gameData) {
			if (!onLoad) alert('Failed loading the game.');
			return;
		}

		const parsedGame: Game = new Game();
		parsedGame.set(JSON.parse(gameData));
		if (!parsedGame || !Array.isArray(parsedGame.categories)) {
			if (!onLoad) alert('Invalid JSON format. Please ensure the JSON file is correct.');
			return;
		}

		game.set(parsedGame.get());
	}

	function clearGame() {
		if (!confirm('Are you sure you want to clear all data? This action cannot be undone.')) return;
		game.reset();
		localStorage.removeItem('create');
	}

	onMount(() => {
		loadGame(true);
	});
</script>

<Button type="button" title="Save Game" onclick={saveGame}>
	{#snippet content()}Save{/snippet}
</Button>
<Button type="button" title="Load Game" onclick={selectFile}>
	{#snippet content()}Load{/snippet}
</Button>
<Button type="button" title="Clear Game" onclick={clearGame}>
	{#snippet content()}Clear{/snippet}
</Button>
<Button type="link" title="Main Menu" href="/">
	{#snippet content()}Main Menu{/snippet}
</Button>

<input
	id="load-game-input"
	type="file"
	accept=".json"
	bind:this={fileInput}
	onchange={async (e) => {
		if (await loadFile(e, 'create')) loadGame(false);
	}}
/>
