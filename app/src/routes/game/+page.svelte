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
		qUrl: string;
		aUrl: string;
		qIsVideo: boolean;
		aIsVideo: boolean;
	};

	let game: Game = $state({
		name: '',
		columns: [],
		winUrl: '',
		lossUrl: '',
		winIsVideo: false,
		lossIsVideo: false
	});
	let score: number = $state(0);
	let selectedQuestion: Question = $state({
		category: '',
		solved: 0,
		value: 0,
		q: '',
		a: '',
		qUrl: '',
		aUrl: '',
		qIsVideo: false,
		aIsVideo: false
	});
	let cId: number = $state(-1);
	let qId: number = $state(-1);
	let isQuestionModalHidden: boolean = $state(true);
	let isScoreModalHidden: boolean = $state(true);

	const correctSFX = '/audio/correct.wav';
	const wrongSFX = '/audio/wrong.wav';
	const winSFX = '/audio/win.mp3';
	const lossSFX = '/audio/loss.wav';

	const valueToColor = (value: number): string => {
		switch (value) {
			case 200:
				return 'blue';
			case 400:
				return 'green';
			case 600:
				return 'yellow';
			case 800:
				return 'orange';
			case 1000:
				return 'red';
			default:
				return '';
		}
	};

	const embedUrl = (url: string): string => {
		const urlObj = new URL(url);
		if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtu.be') {
			return (
				'https://www.youtube.com/embed/' +
				(urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop() || '')
			);
		}
		return '';
	};

	function hideQuestionModal() {
		isQuestionModalHidden = true;
		selectedQuestion = {
			category: '',
			solved: 0,
			value: 0,
			q: '',
			a: '',
			qUrl: '',
			aUrl: '',
			qIsVideo: false,
			aIsVideo: false
		};
		cId = -1;
		qId = -1;

		if (
			game.columns.every((column) => column.questions.every((question) => question.solved !== 0))
		) {
			if (score > 0) playSound(winSFX);
			if (score < 0) playSound(lossSFX);
			isScoreModalHidden = false;
		}
	}

	function endGame() {
		isScoreModalHidden = true;
		localStorage.removeItem('game');
		localStorage.removeItem('score');
		goto('/');
	}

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
	bind:isHidden={isScoreModalHidden}
	hide={() => endGame()}
	--color={`var(--${score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})`}
	--color-bg={`var(--${score < 0 ? 'loss-bg' : score > 0 ? 'win-bg' : 'background'})`}
>
	{#snippet icon()}
		<span>
			<iconify-icon
				icon="material-symbols:sentiment-{score > 0
					? 'excited'
					: score < 0
						? 'sad'
						: 'neutral'}-rounded"
				width="2rem"
			></iconify-icon>
		</span>
	{/snippet}
	{#snippet header()}
		<span>{game.name}</span>
	{/snippet}
	{#snippet content()}
		<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
			>{score < 0 ? 'YOU LOSE!' : score > 0 ? 'YOU WIN!' : 'TIE...?'}</span
		>
		<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
			>${score}</span
		>
		{#if score > 0 && game.winUrl}
			{#if game.winIsVideo}
				<iframe
					title="Win"
					src={embedUrl(game.winUrl) + '?autoplay=1'}
					allowfullscreen
					allow="autoplay"
					style="width: 54rem; aspect-ratio: 16/9; border: none;"
				></iframe>
			{:else}
				<img src={game.winUrl} alt="Win" style="max-width: 100%; max-height: 65vh;" />
			{/if}
		{:else if score < 0 && game.lossUrl}
			{#if game.lossIsVideo}
				<iframe
					title="Loss"
					src={embedUrl(game.lossUrl) + '?autoplay=1'}
					allowfullscreen
					allow="autoplay"
					style="width: 54rem; aspect-ratio: 16/9; border: none;"
				></iframe>
			{:else}
				<img src={game.lossUrl} alt="Loss" style="max-width: 100%; max-height: 65vh;" />
			{/if}
		{/if}
	{/snippet}
	{#snippet footer()}
		<button class="modal-button" title="Main Menu" onclick={() => endGame()}>Main Menu</button>
	{/snippet}
</Modal>

<Modal
	bind:isHidden={isQuestionModalHidden}
	hide={hideQuestionModal}
	--color={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'loss'})`}
	--color-bg={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'loss'}-bg)`}
>
	{#snippet icon()}
		<span>
			{selectedQuestion.solved === -1 ? '-' : selectedQuestion.solved === 1 ? '+' : ''}
			${selectedQuestion.value}
		</span>
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		{#if selectedQuestion.solved === 0}
			<span>{selectedQuestion.q}</span>
			{#if selectedQuestion.qUrl}
				{#if selectedQuestion.qIsVideo}
					<iframe
						title="Visualization of the question"
						src={embedUrl(selectedQuestion.qUrl) + '?autoplay=1'}
						allowfullscreen
						allow="autoplay"
						style="width: 54rem; aspect-ratio: 16/9; border: none;"
					></iframe>
				{:else}
					<img
						src={selectedQuestion.qUrl}
						alt="Visualization of the question"
						style="max-width: 100%; max-height: 65vh;"
					/>
				{/if}
			{/if}
		{:else}
			<span>{selectedQuestion.a}</span>
			{#if selectedQuestion.aUrl}
				{#if selectedQuestion.aIsVideo}
					<iframe
						title="Visualization of the answer"
						src={embedUrl(selectedQuestion.aUrl) + '?autoplay=1'}
						allowfullscreen
						allow="autoplay"
						style="width: 54rem; aspect-ratio: 16/9; border: none;"
					></iframe>
				{:else}
					<img
						src={selectedQuestion.aUrl}
						alt="Visualization of the answer"
						style="max-width: 100%; max-height: 65vh;"
					/>
				{/if}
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
				title="Continue"
				onclick={() => {
					hideQuestionModal();
				}}>Continue</button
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
									qUrl: question.qUrl,
									aUrl: question.aUrl,
									qIsVideo: question.qIsVideo,
									aIsVideo: question.aIsVideo
								};
								cId = cIndex;
								qId = qIndex;
								isQuestionModalHidden = false;
							}}>${question.value}</button
						>
					{/each}
				</div>
			</div>
		{/each}
	</div>
	<h1 style="color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})">
		{score.toString()[0] === '-'
			? score.toString()[0] + '$' + score.toString().slice(1)
			: '$' + score}
	</h1>
	<a title="Main Menu" href="/">Main Menu</a>
</div>

<style>
	iconify-icon {
		width: 2rem;
		height: 2rem;
	}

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
		font-size: 2rem;
		font-weight: 500;
		padding: 0.25rem;
		height: calc(2rem * var(--columns));
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-image: radial-gradient(var(--background-light), var(--background-dark));
		overflow: hidden;
		overflow-wrap: anywhere;
	}

	.question-list button {
		font-weight: 700;
	}

	button {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		font-size: 2rem;
		font-weight: 500;
		padding: 1rem 0rem;
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-color: var(--background-dark);
		cursor: pointer;
		transition:
			color 0.3s,
			background-color 0.3s,
			scale 0.3s;
	}

	button:hover {
		color: var(--text);
		background-color: var(--background-light);
		scale: 1.05;
	}

	button:disabled,
	button:disabled:hover {
		cursor: default;
		opacity: 0.5;
		color: var(--text);
		background-color: var(--background-dark);
		scale: 1;
	}

	.modal-button {
		flex: 1;
		border-radius: 0rem;
		padding: 1rem 0rem;
		transition:
			color 0.3s,
			background-color 0.3s;
	}

	.modal-button:hover {
		color: var(--text-hover);
		background-color: var(--background-light);
		scale: 1;
	}

	.modal-button:first-child {
		border-bottom-left-radius: 0.5rem;
	}

	.modal-button:last-child {
		border-bottom-right-radius: 0.5rem;
	}

	.modal-button.correct {
		color: var(--win);
		background-color: var(--win-bg);
	}

	.modal-button.correct:hover {
		color: var(--win-hover);
		background-color: var(--win-bg-hover);
	}

	.modal-button.wrong {
		color: var(--loss);
		background-color: var(--loss-bg);
	}

	.modal-button.wrong:hover {
		color: var(--loss-hover);
		background-color: var(--loss-bg-hover);
	}

	.question-button-0 {
		color: var(--blue);
		background-color: var(--blue-bg);
	}

	.question-button-0:hover {
		color: var(--blue-hover);
		background-color: var(--blue-bg-hover);
	}

	.question-button-1 {
		color: var(--green);
		background-color: var(--green-bg);
	}

	.question-button-1:hover {
		color: var(--green-hover);
		background-color: var(--green-bg-hover);
	}

	.question-button-2 {
		color: var(--yellow);
		background-color: var(--yellow-bg);
	}

	.question-button-2:hover {
		color: var(--yellow-hover);
		background-color: var(--yellow-bg-hover);
	}

	.question-button-3 {
		color: var(--orange);
		background-color: var(--orange-bg);
	}

	.question-button-3:hover {
		color: var(--orange-hover);
		background-color: var(--orange-bg-hover);
	}

	.question-button-4 {
		color: var(--red);
		background-color: var(--red-bg);
	}

	.question-button-4:hover {
		color: var(--red-hover);
		background-color: var(--red-bg-hover);
	}

	a {
		text-decoration: none;
		font-size: 2rem;
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-image: radial-gradient(var(--background-light), var(--background-dark));
		transition:
			color 0.3s,
			scale 0.3s;
	}

	a:hover {
		color: var(--text-hover);
		background-image: none;
		background-color: var(--background-light);
		scale: 1.1;
	}
</style>
