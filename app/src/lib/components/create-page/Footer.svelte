<script lang="ts">
	import { onMount } from 'svelte';
	import { type Game } from '$lib/classes/game.svelte';
	import loadFile from '$lib/utils/loadFile';
	import categoryTemplate from '$lib/utils/categoryTemplate';

	interface Props {
		game: Game;
		fileInput: HTMLInputElement | null;
	}

	let { game = $bindable<Game>(), fileInput }: Props = $props();

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	function loadGame(onLoad: boolean) {
		const gameData = localStorage.getItem('create');
		if (!gameData) {
			if (!onLoad) alert('Failed loading the game.');
			return;
		}

		const parsedGame: Game = JSON.parse(gameData);
		if (!parsedGame || !Array.isArray(parsedGame.columns)) {
			if (!onLoad) alert('Invalid JSON format. Please ensure the JSON file is correct.');
			return;
		}

		game = parsedGame;
	}

	function downloadJson() {
		const blob = new Blob([JSON.stringify(game)], { type: 'application/json;charset=utf-8;' });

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

<button
	title="Save Game"
	onclick={() => {
		if (!game.name) {
			alert('Please name the game.');
			return;
		}
		downloadJson();
	}}
>
	Save
</button>
<button title="Load Game" onclick={() => selectFile()}>Load</button>
<input
	id="load-game-input"
	type="file"
	accept=".json"
	bind:this={fileInput}
	onchange={async (e) => {
		if (await loadFile(e, 'create')) loadGame(false);
	}}
/>
<button
	title="Clear Game"
	onclick={() => {
		if (!confirm('Are you sure you want to clear all data? This action cannot be undone.')) return;
		game = {
			name: '',
			columns: [categoryTemplate],
			winUrl: '',
			tieUrl: '',
			lossUrl: '',
			winIsVideo: false,
			tieIsVideo: false,
			lossIsVideo: false
		};
		localStorage.removeItem('create');
	}}>Clear</button
>
<a title="Main Menu" href="/">Main Menu</a>

<style>
	#load-game-input {
		display: none;
	}
</style>
