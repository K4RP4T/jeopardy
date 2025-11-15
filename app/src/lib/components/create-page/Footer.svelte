<script lang="ts">
	import { onMount } from 'svelte';
	import { Game } from '$lib/classes/game.svelte';
	import loadFile from '$lib/utils/loadFile';
	import Button from '../Button.svelte';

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
		downloadJson();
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

	function downloadJson() {
		const blob = new Blob([JSON.stringify(game.get())], {
			type: 'application/json;charset=utf-8;'
		});

		const element = document.createElement('a');
		element.href = URL.createObjectURL(blob);
		element.setAttribute('download', game.name ? `${game.name}.json` : 'jeopardy.json');

		element.style.display = 'none';
		document.body.appendChild(element);

		element.click();

		document.body.removeChild(element);
		URL.revokeObjectURL(element.href);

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
