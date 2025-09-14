<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionGame as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { type DailyDouble } from '$lib/classes/dailyDouble.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ModalResult from '$lib/components/game-page/ModalResult.svelte';
	import ModalQuestion from '$lib/components/game-page/ModalQuestion.svelte';
	import ModalButtons from '$lib/components/game-page/ModalButtons.svelte';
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

	const preloadedImages: Map<string, HTMLImageElement> = new Map();
	const winSFX = '/audio/win.mp3';
	const lossSFX = '/audio/loss.wav';

	function hideQuestionModal() {
		isQuestionModalHidden = true;

		if (
			game.columns.every((column) => column.questions.every((question) => question.solved !== 0))
		) {
			if (score > 0) {
				playSound(winSFX);
				if (!game.winIsVideo && game.winUrl) {
					const img = preloadedImages.get(game.winUrl);
					game.winUrl = img ? img.src : game.winUrl;
				}
			} else if (score === 0) {
				// TODO: Add tie sound effect
				if (!game.tieIsVideo && game.tieUrl) {
					const img = preloadedImages.get(game.tieUrl);
					game.tieUrl = img ? img.src : game.tieUrl;
				}
			} else {
				playSound(lossSFX);
				if (!game.lossIsVideo && game.lossUrl) {
					const img = preloadedImages.get(game.lossUrl);
					game.lossUrl = img ? img.src : game.lossUrl;
				}
			}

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

	onMount(async () => {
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

		// Preload all images
		function preloadImage(url: string): Promise<HTMLImageElement> {
			return new Promise((resolve) => {
				if (preloadedImages.has(url)) return resolve(preloadedImages.get(url)!);
				const img = new Image();
				img.src = url;
				img.onload = () => resolve(img);
				preloadedImages.set(url, img);
			});
		}

		const allImages: Promise<HTMLImageElement>[] = [];
		parsedGame.columns.forEach((column) =>
			column.questions.forEach((question) => {
				if (!question.qIsVideo && question.qUrl) allImages.push(preloadImage(question.qUrl));
				if (!question.aIsVideo && question.aUrl) allImages.push(preloadImage(question.aUrl));
			})
		);

		if (!parsedGame.winIsVideo && parsedGame.winUrl)
			allImages.push(preloadImage(parsedGame.winUrl));
		if (!parsedGame.tieIsVideo && parsedGame.tieUrl)
			allImages.push(preloadImage(parsedGame.tieUrl));
		if (!parsedGame.lossIsVideo && parsedGame.lossUrl)
			allImages.push(preloadImage(parsedGame.lossUrl));

		game = parsedGame;
		score = parseInt(savedScore, 10);
		dailyDouble = parsedDailyDouble;

		await Promise.all(allImages);
	});
</script>

<svelte:head>
	<title>Jeopardy! - Game</title>
</svelte:head>

<!-- Score Modal -->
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
		<ModalResult {game} {score} />
	{/snippet}
	{#snippet footer()}
		<button class="modal-button" title="Main Menu" onclick={() => endGame()}>Main Menu</button>
	{/snippet}
</Modal>

<!-- Question Modal -->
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
		<ModalQuestion {selectedQuestion} />
	{/snippet}
	{#snippet footer()}
		<ModalButtons bind:game bind:score bind:selectedQuestion {hideQuestionModal} />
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
				{preloadedImages}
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
