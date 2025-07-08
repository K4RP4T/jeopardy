<script lang="ts">
	import { goto } from '$app/navigation';
	import { type Game } from '$lib/types/game';

	let fileInput = $state<HTMLInputElement | null>(null);

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	function loadFile(e: Event) {
		const input = e.target as HTMLInputElement;
		if (!input.files || input.files.length === 0) {
			alert('No file selected. Please try again.');
			return;
		}

		const file = input.files[0];
		if (file.type !== 'application/json') {
			alert('Invalid file type. Please select a JSON file.');
			return;
		}

		const reader = new FileReader();
		reader.onload = (e) => {
			const contents = e.target?.result;
			if (typeof contents === 'string') {
				try {
					const game: Game = JSON.parse(contents);
					if (!game || !game.name || !Array.isArray(game.columns)) {
						alert('Invalid JSON format. Please ensure the JSON file is correct.');
						return;
					}
					localStorage.setItem('game', JSON.stringify(game));
					goto('/game');
				} catch (error) {
					alert('Error parsing JSON file. Please ensure it is valid JSON.');
				}
			}
		};
		reader.readAsText(file);
	}
</script>

<div class="container">
	<h1>Jeopardy!</h1>
	<div class="main-buttons">
		<a title="Create Game" href="/create">Create Game</a>
		<button title="Load Game" onclick={() => selectFile()}>Load Game</button>
		<input
			id="load-game-input"
			type="file"
			accept=".json"
			bind:this={fileInput}
			onchange={(e) => loadFile(e)}
		/>
	</div>
</div>

<style>
	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	h1 {
		font-weight: 700;
		font-size: 4rem;
		margin-bottom: 4rem;
	}

	.main-buttons {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;
	}

	a,
	button {
		text-decoration: none;
		font-size: 1.5rem;
		font-weight: 500;
		padding: 1rem 2rem;
		border: 0.2rem solid var(--text);
		border-radius: 1rem;
		color: var(--text);
		background-color: var(--background);
		cursor: pointer;
		transition:
			color 0.3s,
			background-color 0.3s,
			border-color 0.3s,
			scale 0.3s;
	}

	a:hover,
	button:hover {
		color: var(--text-hover);
		background-color: var(--background-hover);
		border-color: var(--text-hover);
		scale: 1.1;
	}

	#load-game-input {
		display: none;
	}
</style>
