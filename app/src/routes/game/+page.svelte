<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { blur } from 'svelte/transition';
	import { Game } from '$lib/classes/game.svelte';
	import { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { Double } from '$lib/classes/double.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ModalResult from '$lib/components/game-page/ModalResult.svelte';
	import ModalQuestion from '$lib/components/game-page/ModalQuestion.svelte';
	import ModalButtons from '$lib/components/game-page/ModalButtons.svelte';
	import ModalTimer from '$lib/components/game-page/ModalTimer.svelte';
	import Category from '$lib/components/game-page/Category.svelte';
	import playSound from '$lib/utils/playSound';
	import valueToColor from '$lib/utils/valueToColor';
	import Button from '$lib/components/Button.svelte';

	const game = new Game();
	const selectedQuestion = new SelectedQuestion();
	const double = new Double(
		game.settings.enableDouble,
		game.settings.doubleCount,
		game.categories.length
	);
	let score = $state<number>(0);
	let isQuestionModalHidden = $state<boolean>(true);
	let isScoreModalHidden = $state<boolean>(true);
	let isPageLoaded = $state<boolean>(false);

	const preloadedImages: Map<string, HTMLImageElement> = new Map();

	const lossSFX = [
		'baby-laugh',
		'brain-fart',
		'jumpscare',
		'metal-pipe',
		'omg-bro',
		'sad-violin',
		'social-credit',
		'stank',
		'wasted'
	];
	const tieSFX = ['among-us', 'cave', 'lobotomy', 'prowler', 'what-the-sigma'];
	const winSFX = [
		'dexter',
		'freddy-beatbox',
		'gong',
		'max-verstappen',
		'outro',
		'rizz',
		'wide-putin',
		'yay',
		'yippee'
	];

	const randomLossIndex = Math.floor(Math.random() * lossSFX.length);
	const randomTieIndex = Math.floor(Math.random() * tieSFX.length);
	const randomWinIndex = Math.floor(Math.random() * winSFX.length);

	const lossPath = `/audio/loss/${lossSFX[randomLossIndex]}.mp3`;
	const tiePath = `/audio/tie/${tieSFX[randomTieIndex]}.mp3`;
	const winPath = `/audio/win/${winSFX[randomWinIndex]}.mp3`;

	const correctSFX = '/audio/correct.wav';
	const doubleCorrectSFX = '/audio/double-correct.mp3';
	const wrongSFX = '/audio/wrong.wav';
	const doubleWrongSFX = '/audio/double-wrong.mp3';

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game.get()));
		localStorage.setItem('score', score.toString());
	}

	function restartGame() {
		if (confirm('Are you sure you want to restart the game?')) {
			game.categories.forEach((category) => {
				category.questions.forEach((question) => {
					question.solved = 0;
				});
			});

			score = 0;

			double.reset(game.settings.enableDouble, game.settings.doubleCount, game.categories.length);

			localStorage.setItem('game', JSON.stringify(game.get()));
			localStorage.setItem('double', JSON.stringify(double.get()));
			localStorage.setItem('score', '0');
		}
	}

	function answerQuestion(correct: boolean) {
		if (selectedQuestion.solved !== 0) return;

		if (correct) {
			selectedQuestion.double ? playSound(doubleCorrectSFX) : playSound(correctSFX);
			game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].solved = 1;
			selectedQuestion.solved = 1;
			score += selectedQuestion.value;
		} else {
			selectedQuestion.double ? playSound(doubleWrongSFX) : playSound(wrongSFX);
			game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].solved = -1;
			selectedQuestion.solved = -1;
			score -= selectedQuestion.value;
		}

		selectedQuestion.timerRunning = false;
		autosave();
	}

	function hideQuestionModal() {
		if (selectedQuestion.timerRunning) return;

		isQuestionModalHidden = true;

		if (
			game.categories.every((category) =>
				category.questions.every((question) => question.solved !== 0)
			)
		) {
			if (score > 0) {
				playSound(winPath);
				if (!game.result.winIsVideo && game.result.winUrl) {
					const img = preloadedImages.get(game.result.winUrl);
					game.result.winUrl = img ? img.src : game.result.winUrl;
				}
			} else if (score === 0) {
				playSound(tiePath);
				if (!game.result.tieIsVideo && game.result.tieUrl) {
					const img = preloadedImages.get(game.result.tieUrl);
					game.result.tieUrl = img ? img.src : game.result.tieUrl;
				}
			} else {
				playSound(lossPath);
				if (!game.result.lossIsVideo && game.result.lossUrl) {
					const img = preloadedImages.get(game.result.lossUrl);
					game.result.lossUrl = img ? img.src : game.result.lossUrl;
				}
			}

			isScoreModalHidden = false;
		}
	}

	function endGame() {
		isScoreModalHidden = true;
		localStorage.removeItem('game');
		localStorage.removeItem('double');
		localStorage.removeItem('score');
		goto('/');
	}

	onMount(async () => {
		const gameData = localStorage.getItem('game');
		const doubleData = localStorage.getItem('double');
		const savedScore = localStorage.getItem('score');
		if (!gameData || !doubleData || !savedScore) {
			alert('Failed loading the game.');
			goto('/');
			return;
		}

		const parsedGame: Game = new Game();
		parsedGame.set(JSON.parse(gameData));
		if (
			!parsedGame ||
			!parsedGame.result ||
			!parsedGame.settings ||
			!Array.isArray(parsedGame.categories)
		) {
			alert('Invalid JSON format. Please ensure the JSON file is correct.');
			goto('/');
			return;
		}

		const parsedDouble: Double = new Double(
			parsedGame.settings.enableDouble,
			parsedGame.settings.doubleCount,
			parsedGame.categories.length
		);
		parsedDouble.set(JSON.parse(doubleData));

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
		parsedGame.categories.forEach((category) =>
			category.questions.forEach((question) => {
				if (!question.qIsVideo && question.qUrl) allImages.push(preloadImage(question.qUrl));
				if (!question.aIsVideo && question.aUrl) allImages.push(preloadImage(question.aUrl));
			})
		);

		if (!parsedGame.result.winIsVideo && parsedGame.result.winUrl)
			allImages.push(preloadImage(parsedGame.result.winUrl));
		if (!parsedGame.result.tieIsVideo && parsedGame.result.tieUrl)
			allImages.push(preloadImage(parsedGame.result.tieUrl));
		if (!parsedGame.result.lossIsVideo && parsedGame.result.lossUrl)
			allImages.push(preloadImage(parsedGame.result.lossUrl));
		if (!parsedGame.settings.finalQuestion.qIsVideo && parsedGame.settings.finalQuestion.qUrl)
			allImages.push(preloadImage(parsedGame.settings.finalQuestion.qUrl));
		if (!parsedGame.settings.finalQuestion.aIsVideo && parsedGame.settings.finalQuestion.aUrl)
			allImages.push(preloadImage(parsedGame.settings.finalQuestion.aUrl));

		game.set(parsedGame.get());
		double.set(parsedDouble.get());
		score = parseInt(savedScore, 10);

		await Promise.all(allImages);

		isPageLoaded = true;
	});
</script>

<svelte:head>
	<title>Jeopardy! - Game</title>
</svelte:head>

<div class="game-page">
	<!-- Score Modal -->
	<Modal
		bind:isHidden={isScoreModalHidden}
		hide={endGame}
		--header-color={`var(--${score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})`}
		--header-color-bg={`var(--${score < 0 ? 'loss-bg' : score > 0 ? 'win-bg' : 'background-dark'})`}
	>
		{#snippet icon()}
			<iconify-icon
				icon="material-symbols:{score < 0
					? 'thumb-down'
					: score > 0
						? 'thumb-up'
						: 'thumbs-up-down'}-rounded"
				width="2rem"
			></iconify-icon>
		{/snippet}
		{#snippet header()}
			<span>{game.settings.name}</span>
		{/snippet}
		{#snippet content()}
			<ModalResult {game} {score} />
		{/snippet}
		{#snippet footer()}
			<Button type="button" className="modal__btn" title="Main Menu" onclick={endGame}>
				{#snippet content()}Main Menu{/snippet}
			</Button>
		{/snippet}
	</Modal>

	<!-- Question Modal -->
	<Modal
		bind:isHidden={isQuestionModalHidden}
		timerDuration={selectedQuestion.timerDuration}
		bind:timerElapsed={selectedQuestion.timerElapsed}
		bind:timerRunning={selectedQuestion.timerRunning}
		hide={hideQuestionModal}
		className={selectedQuestion.double ? 'rainbow' : ''}
		--header-color={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'loss'})`}
		--header-color-bg={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'loss'}-bg)`}
	>
		{#snippet icon()}
			<span>
				{selectedQuestion.solved === -1
					? '-'
					: selectedQuestion.solved === 1
						? '+'
						: ''}${selectedQuestion.value}
			</span>
		{/snippet}
		{#snippet header()}
			<span>{selectedQuestion.category}</span>
		{/snippet}
		{#snippet timer()}
			{#if game.settings.enableTimer}
				<ModalTimer
					duration={game.settings.timerDuration}
					bind:elapsed={selectedQuestion.timerElapsed}
					bind:running={selectedQuestion.timerRunning}
					{answerQuestion}
				/>
			{/if}
		{/snippet}
		{#snippet content()}
			<ModalQuestion {selectedQuestion} />
		{/snippet}
		{#snippet footer()}
			<ModalButtons {selectedQuestion} bind:score {answerQuestion} {hideQuestionModal} />
		{/snippet}
	</Modal>

	{#if isPageLoaded}
		<div class="game-page__grid" in:blur={{ duration: 300 }}>
			<aside class="game-page__aside">
				<div class="game-page__buttons">
					<Button
						type="button"
						className="back-btn small-btn"
						title="Go Back"
						onclick={() => {
							if (localStorage.getItem('preview') === 'true') {
								localStorage.removeItem('preview');
								localStorage.removeItem('game');
								localStorage.removeItem('double');
								localStorage.removeItem('score');
							}
							window.history.back();
						}}
					>
						{#snippet content()}
							<iconify-icon
								icon="material-symbols:arrow-forward-ios-rounded"
								rotate="2"
								width="1.5rem"
							></iconify-icon>
						{/snippet}
					</Button>
					<Button
						type="button"
						className="restart-btn small-btn"
						title="Restart Game"
						onclick={restartGame}
					>
						{#snippet content()}
							<iconify-icon icon="material-symbols:refresh-rounded" width="2rem"></iconify-icon>
						{/snippet}
					</Button>
				</div>
				<div class="game-page__score">
					{#if game.settings.enableScoreModification}
						<Button
							type="button"
							className="subtract-button"
							title="Subtract 100"
							onclick={() => {
								score -= 100;
								autosave();
							}}
						>
							{#snippet content()}
								-$100
							{/snippet}
						</Button>
					{/if}
					<span class="game-page__score-text {score < 0 ? 'loss' : score > 0 ? 'win' : ''}">
						{score < 0 ? score.toString()[0] + '$' + score.toString().slice(1) : '$' + score}
					</span>
					{#if game.settings.enableScoreModification}
						<Button
							type="button"
							className="add-button"
							title="Add 100"
							onclick={() => {
								score += 100;
								autosave();
							}}
						>
							{#snippet content()}
								+$100
							{/snippet}
						</Button>
					{/if}
				</div>
			</aside>
			<header class="game-page__header">
				<div class="game-page__title">
					{#if game.settings.name}
						<h1
							class="game-page__name
							{game.settings.author ? 'game-page__name--author' : ''}
							{game.settings.logo ? 'game-page__name--logo' : ''}"
						>
							{game.settings.name}
						</h1>
					{/if}
					{#if game.settings.author}
						<h2 class="game-page__author {game.settings.name ? 'game-page__author--name' : ''}">
							By: {game.settings.author}
						</h2>
					{/if}
				</div>
				{#if game.settings.logo}
					<div class="game-page__logo">
						<img src={game.settings.logo} alt="Game logo" />
					</div>
				{/if}
			</header>
			<main class="game-page__main">
				{#each game.categories as _, cIndex (cIndex)}
					<Category
						{game}
						category={game.categories[cIndex]}
						{cIndex}
						{selectedQuestion}
						{double}
						bind:score
						bind:isQuestionModalHidden
						{preloadedImages}
					/>
				{/each}
			</main>
		</div>
	{/if}
</div>
