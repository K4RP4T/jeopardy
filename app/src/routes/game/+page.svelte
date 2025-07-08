<script lang="ts">
	import { goto } from '$app/navigation';
	import Modal from '$lib/components/Modal.svelte';
	import type { Game } from '$lib/types/game';

	type Question = {
		category: string;
		solved: boolean;
		value: number;
		q: string;
		a: string;
		qImage: string;
		aImage: string;
	};

	let game: Game = $state({ name: '', columns: [] });
	let score: number = $state(0);
	let selectedQuestion: Question = $state({
		category: '',
		solved: false,
		value: 0,
		q: '',
		a: '',
		qImage: '',
		aImage: ''
	});
	let isModalHidden: boolean = $state(true);

	const valueToColor = (value: number): string => {
		switch (value) {
			case 100:
				return 'blue';
			case 200:
				return 'green';
			case 300:
				return 'yellow';
			case 400:
				return 'orange';
			default:
				return 'red';
		}
	};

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

<Modal
	bind:isHidden={isModalHidden}
	--color={`var(--${valueToColor(selectedQuestion.value)})`}
	--color-bg={`var(--${valueToColor(selectedQuestion.value)}-bg`}
>
	{#snippet icon()}
		<span>{selectedQuestion.value}</span>
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		<span>{selectedQuestion.q}</span>
		{#if selectedQuestion.qImage}
			<img
				src={selectedQuestion.qImage}
				alt="Visualization of the question"
				style="max-width: 100%;"
			/>
		{/if}
	{/snippet}
	{#snippet footer()}
		<button class="modal-button correct">Correct!</button>
		<button class="modal-button wrong">Wrong!</button>
	{/snippet}
</Modal>

<div class="container">
	<h1>{game.name}</h1>
	<div class="game-grid" style="--columns: {game.columns.length}">
		{#each game.columns as column, cIndex (cIndex)}
			<div class="game-column">
				<div class="category" title="Category">{column.category}</div>
				<div class="question-list">
					{#each column.questions as question, qIndex (qIndex)}
						<button
							class="question-button-{qIndex}"
							title={question.value.toString()}
							onclick={() => {
								selectedQuestion = {
									category: column.category,
									solved: false,
									value: question.value,
									q: question.q,
									a: question.a,
									qImage: question.qImage,
									aImage: question.aImage
								};
								isModalHidden = false;
							}}>{question.value}</button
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
		gap: 1%;
		margin: auto;
		padding: 0 2.5%;
		width: 95%;
	}

	.game-column {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: calc(100% / var(--columns));
	}

	.question-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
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
		padding: 0.25rem;
		height: calc(2rem * var(--columns));
		border: 0.2rem solid var(--text);
		border-radius: 1rem;
		color: var(--text);
		background-color: var(--background);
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
		padding: 0.25rem;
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
		color: var(--text);
		background-color: var(--background-hover);
		border-color: var(--text);
		scale: 1.05;
	}

	.modal-button {
		padding: 0.5rem;
	}

	.modal-button.correct {
		border-color: var(--green);
		color: var(--green);
		background-color: var(--green-bg);
	}

	.modal-button.wrong {
		border-color: var(--red);
		color: var(--red);
		background-color: var(--red-bg);
	}

	.modal-button:hover {
		color: var(--text);
		background-color: var(--background);
		border-color: var(--text);
	}

	.question-button-0 {
		border-color: var(--blue);
		color: var(--blue);
		background-color: var(--blue-bg);
	}

	.question-button-1 {
		border-color: var(--green);
		color: var(--green);
		background-color: var(--green-bg);
	}

	.question-button-2 {
		border-color: var(--yellow);
		color: var(--yellow);
		background-color: var(--yellow-bg);
	}

	.question-button-3 {
		border-color: var(--orange);
		color: var(--orange);
		background-color: var(--orange-bg);
	}

	.question-button-4 {
		border-color: var(--red);
		color: var(--red);
		background-color: var(--red-bg);
	}
</style>
