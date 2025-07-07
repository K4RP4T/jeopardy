<script lang="ts">
	import { goto } from '$app/navigation';
	import type { Game } from '$lib/game';

	let game: Game = $state({ name: '', columns: [] });
	let score: number = $state(0);

	$effect.pre(() => {
		const gameData = localStorage.getItem('game');
		if (!gameData) {
			alert('Failed loading the game.');
			goto('/');
			return;
		}

		const parsedGame: Game = JSON.parse(gameData);
		if (!parsedGame || !parsedGame.name || !Array.isArray(parsedGame.columns)) {
			alert('Invalid JSON format. Please ensure the JSON file is correct.');
			goto('/');
			return;
		}

		game = parsedGame;
	});
</script>

<div class="container">
	<h1>{game.name}</h1>
	<div class="game-grid">
		{#each game.columns as column, cIndex (cIndex)}
			<div class="game-column">
				<div class="category" title="Category">{column.category}</div>
				<div class="question-list">
					{#each column.questions as question, qIndex (qIndex)}
						<button class="question-button" title={question.value.toString()}
							>{question.value}</button
						>
					{/each}
				</div>
			</div>
		{/each}
	</div>
	<h2>Score: {score}</h2>
</div>

<style>
	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;
		width: 100%;
	}

	h1 {
		font-weight: 700;
		font-size: 3rem;
	}

	h2 {
		font-weight: 500;
		font-size: 2rem;
	}

	.game-grid {
		display: flex;
		flex-direction: row;
		gap: 3rem;
		margin: auto;
		padding: 0 4rem 0;
	}

	.game-column {
		display: flex;
		flex-direction: column;
		gap: 3rem;
		width: 15rem;
	}

	.question-list {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.category {
		display: flex;
		flex-wrap: wrap;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-size: 1.5rem;
		font-weight: 500;
		padding: 0.5rem 0.5rem;
		height: 7.5rem;
		border: 0.2rem solid var(--text-hover);
		border-radius: 1rem;
		color: var(--text-hover);
		background-color: var(--background-hover);
		overflow: hidden;
		overflow-wrap: anywhere;
	}

	button {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		font-size: 1.5rem;
		font-weight: 500;
		padding: 0.5rem 0.5rem;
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

	button:hover {
		color: var(--text-hover);
		background-color: var(--background-hover);
		border-color: var(--text-hover);
		scale: 1.1;
	}
</style>
