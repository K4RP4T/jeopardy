<script lang="ts">
	import { goto } from '$app/navigation';
	import Modal from '$lib/components/Modal.svelte';
	import type { Game } from '$lib/types/game';
	import playSound from '$lib/utils/playSound';

	type Question = {
		category: string;
		solved: number;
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
		solved: 0,
		value: 0,
		q: '',
		a: '',
		qImage: '',
		aImage: ''
	});
	let cId: number = $state(-1);
	let qId: number = $state(-1);
	let isModalHidden: boolean = $state(true);

	const correctSFX = '/audio/correct.wav';
	const wrongSFX = '/audio/wrong.wav';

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

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game));
		localStorage.setItem('score', score.toString());
	}

	$effect.pre(() => {
		const gameData = localStorage.getItem('game');
		const savedScore = localStorage.getItem('score');
		if (!gameData || !savedScore) {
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
		score = parseInt(savedScore, 10);
	});
</script>

<Modal
	bind:isHidden={isModalHidden}
	--color={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'lose'})`}
	--color-bg={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'lose'}-bg)`}
>
	{#snippet icon()}
		<span>
			{selectedQuestion.solved === -1 ? '-' : selectedQuestion.solved === 1 ? '+' : ''}
			{selectedQuestion.value}
		</span>
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		{#if selectedQuestion.solved === 0}
			<span>{selectedQuestion.q}</span>
			{#if selectedQuestion.qImage}
				<img
					src={selectedQuestion.qImage}
					alt="Visualization of the question"
					style="max-width: 100%;"
				/>
			{/if}
		{:else}
			<span>{selectedQuestion.a}</span>
			{#if selectedQuestion.aImage}
				<img
					src={selectedQuestion.aImage}
					alt="Visualization of the answer"
					style="max-width: 100%;"
				/>
			{/if}
		{/if}
	{/snippet}
	{#snippet footer()}
		{#if selectedQuestion.solved === 0}
			<button
				class="modal-button correct"
				title="Correct!"
				disabled={selectedQuestion.solved !== 0}
				onclick={() => {
					if (selectedQuestion.solved !== 0) return;
					playSound(correctSFX);
					game.columns[cId].questions[qId].solved = 1;
					selectedQuestion.solved = 1;
					score += selectedQuestion.value;
					autosave();
				}}>Correct!</button
			>
			<button
				class="modal-button wrong"
				title="Wrong!"
				disabled={selectedQuestion.solved !== 0}
				onclick={() => {
					if (selectedQuestion.solved !== 0) return;
					playSound(wrongSFX);
					game.columns[cId].questions[qId].solved = -1;
					selectedQuestion.solved = -1;
					score -= selectedQuestion.value;
					autosave();
				}}>Wrong!</button
			>
		{:else}
			<button
				class="modal-button"
				title="Proceed"
				onclick={() => {
					isModalHidden = true;
					selectedQuestion = {
						category: '',
						solved: 0,
						value: 0,
						q: '',
						a: '',
						qImage: '',
						aImage: ''
					};
					cId = -1;
					qId = -1;
				}}>Proceed</button
			>
		{/if}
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
							disabled={question.solved !== 0}
							onclick={() => {
								if (question.solved !== 0) return;
								selectedQuestion = {
									category: column.category,
									solved: question.solved,
									value: question.value,
									q: question.q,
									a: question.a,
									qImage: question.qImage,
									aImage: question.aImage
								};
								cId = cIndex;
								qId = qIndex;
								isModalHidden = false;
							}}>{question.value}</button
						>
					{/each}
				</div>
			</div>
		{/each}
	</div>
	<h1 style="color: var(--{score < 0 ? 'lose' : score > 0 ? 'win' : 'text'})">Score: {score}</h1>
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

	button:disabled,
	button:disabled:hover {
		cursor: default;
		opacity: 0.5;
		color: var(--text);
		background-color: var(--background);
		border-color: var(--text);
		scale: 1;
	}

	.modal-button {
		padding: 0.5rem;
	}

	.modal-button.correct {
		border-color: var(--win);
		color: var(--win);
		background-color: var(--win-bg);
	}

	.modal-button.wrong {
		border-color: var(--lose);
		color: var(--lose);
		background-color: var(--lose-bg);
	}

	.modal-button:hover {
		color: var(--text-hover);
		background-color: var(--background-hover);
		border-color: var(--text-hover);
		scale: 1.1;
	}

	.modal-button.correct:hover,
	.modal-button.wrong:hover {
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
