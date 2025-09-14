<script lang="ts">
	import { goto } from '$app/navigation';
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionGame as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { type DailyDouble } from '$lib/classes/dailyDouble.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import Category from '$lib/components/game-page/Category.svelte';
	import Score from '$lib/components/game-page/Score.svelte';
	import Footer from '$lib/components/game-page/Footer.svelte';
	import playSound from '$lib/utils/playSound';
	import valueToColor from '$lib/utils/valueToColor';

	let game = $state<Game>({
		name: '',
		columns: [],
		winUrl: '',
		tieUrl: '',
		lossUrl: '',
		winIsVideo: false,
		tieIsVideo: false,
		lossIsVideo: false
	});
	let score = $state<number>(0);
	let selectedQuestion = $state<SelectedQuestion>({
		category: '',
		solved: 0,
		value: 0,
		q: '',
		a: '',
		qUrl: '',
		aUrl: '',
		qIsVideo: false,
		aIsVideo: false,
		cId: 0,
		qId: 0,
		dailyDouble: false
	});
	let isQuestionModalHidden = $state<boolean>(true);
	let isScoreModalHidden = $state<boolean>(true);
	let dailyDouble = $state<DailyDouble>({ cId: -1, qId: -1 });

	const correctSFX = '/audio/correct.wav';
	const wrongSFX = '/audio/wrong.wav';
	const winSFX = '/audio/win.mp3';
	const lossSFX = '/audio/loss.wav';

	const embedUrl = (url: string): string => {
		try {
			const urlObj = new URL(url);
			if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtu.be') {
				return (
					'https://www.youtube.com/embed/' +
					(urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop() || '')
				);
			}
		} catch {
			return '';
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
			aIsVideo: false,
			cId: 0,
			qId: 0,
			dailyDouble: false
		};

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
		localStorage.removeItem('dailyDouble');
		goto('/');
	}

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game));
		localStorage.setItem('score', score.toString());
	}

	$effect.pre(() => {
		const gameData = localStorage.getItem('game');
		const savedScore = localStorage.getItem('score');
		const dailyDoubleData = localStorage.getItem('dailyDouble');
		if (!gameData || !savedScore || !dailyDoubleData) {
			alert('Failed loading the game.');
			goto('/');
			return;
		}

		const parsedGame: Game = JSON.parse(gameData);
		if (!parsedGame || !parsedGame.name || !Array.isArray(parsedGame.columns)) {
			alert('Invalid game JSON format. Please ensure the JSON file is correct.');
			goto('/');
			return;
		}

		const parsedDailyDouble = JSON.parse(dailyDoubleData);
		if (
			!parsedDailyDouble ||
			typeof parsedDailyDouble.cId !== 'number' ||
			typeof parsedDailyDouble.qId !== 'number'
		) {
			alert('Invalid daily double format.');
			goto('/');
			return;
		}

		game = parsedGame;
		score = parseInt(savedScore, 10);
		dailyDouble = parsedDailyDouble;
	});
</script>

<Modal
	bind:isHidden={isScoreModalHidden}
	hide={() => endGame()}
	--header-color={`var(--${score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})`}
	--header-color-bg={`var(--${score < 0 ? 'loss-bg' : score > 0 ? 'win-bg' : 'background-dark'})`}
>
	{#snippet icon()}
		<iconify-icon
			icon="material-symbols:sentiment-{score < 0
				? 'sad'
				: score > 0
					? 'excited'
					: 'neutral'}-rounded"
			width="2rem"
		></iconify-icon>
	{/snippet}
	{#snippet header()}
		<span>{game.name}</span>
	{/snippet}
	{#snippet content()}
		<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
			>{score < 0 ? 'YOU LOSE!' : score > 0 ? 'YOU WIN!' : 'TIE...?'}</span
		>
		<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
			>{score < 0 ? score.toString()[0] + '$' + score.toString().slice(1) : '$' + score}</span
		>
		{#if score > 0 && game.winUrl}
			{#if game.winIsVideo && embedUrl(game.winUrl)}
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
		{:else if score == 0 && game.tieUrl}
			{#if game.tieIsVideo && embedUrl(game.tieUrl)}
				<iframe
					title="Tie"
					src={embedUrl(game.tieUrl) + '?autoplay=1'}
					allowfullscreen
					allow="autoplay"
					style="width: 54rem; aspect-ratio: 16/9; border: none;"
				></iframe>
			{:else}
				<img src={game.tieUrl} alt="Tie" style="max-width: 100%; max-height: 65vh;" />
			{/if}
		{:else if score < 0 && game.lossUrl}
			{#if game.lossIsVideo && embedUrl(game.lossUrl)}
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
	--header-color={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value, selectedQuestion.dailyDouble) : selectedQuestion.solved === 1 ? 'win' : 'loss'})`}
	--header-color-bg={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value, selectedQuestion.dailyDouble) : selectedQuestion.solved === 1 ? 'win' : 'loss'}-bg)`}
	--modal-shadow={selectedQuestion.dailyDouble ? '0 0 80px 20px var(--gold)' : ''}
	--modal-text={selectedQuestion.dailyDouble ? 'var(--gold)' : ''}
	--overlay-color-bg={selectedQuestion.dailyDouble ? 'var(--gold-overlay)' : ''}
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
				{#if selectedQuestion.qIsVideo && embedUrl(selectedQuestion.qUrl)}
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
				{#if selectedQuestion.aIsVideo && embedUrl(selectedQuestion.aUrl)}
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
					game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].solved = 1;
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
					game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].solved = -1;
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
	<header>
		<h1>{game.name}</h1>
	</header>
	<main class="game-grid" style="--columns: {game.columns.length}">
		{#each game.columns as _, cIndex (cIndex)}
			<Category
				{game}
				column={game.columns[cIndex]}
				{cIndex}
				bind:score
				bind:selectedQuestion
				bind:isQuestionModalHidden
				{dailyDouble}
			/>
		{/each}
	</main>
	<section class="score-buttons">
		<Score bind:score />
	</section>
	<footer class="footer-buttons">
		<Footer bind:game bind:score bind:dailyDouble />
	</footer>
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
		padding: 2rem 0;
	}

	h1 {
		font-weight: 700;
		font-size: 3rem;
		margin: 0;
		text-align: center;
	}

	.game-grid {
		display: flex;
		flex-direction: row;
		justify-content: center;
		gap: 1rem;
		width: 88%;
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

	.score-buttons {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		margin-top: 2rem;
		gap: 1rem;
		width: 40rem;
	}

	.footer-buttons {
		width: 40rem;
	}
</style>
