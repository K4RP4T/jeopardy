<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { Game } from '$lib/classes/game.svelte';
	import { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { Double } from '$lib/classes/double.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ModalResult from '$lib/components/game-page/ModalResult.svelte';
	import ModalQuestion from '$lib/components/game-page/ModalQuestion.svelte';
	import ModalButtons from '$lib/components/game-page/ModalButtons.svelte';
	import ModalTimer from '$lib/components/game-page/ModalTimer.svelte';
	import Category from '$lib/components/game-page/Category.svelte';
	import Score from '$lib/components/game-page/Score.svelte';
	import Footer from '$lib/components/game-page/Footer.svelte';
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
			!parsedGame.name ||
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
	});
</script>

<svelte:head>
	<title>Jeopardy! - Game</title>
</svelte:head>

<div class="game-page container">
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
			<span>{game.name}</span>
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

	<header>
		<h1>{game.name}</h1>
	</header>
	<main class="game-grid" style="--categories: {game.categories.length}">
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
	<section class="score-buttons">
		<Score {game} bind:score />
	</section>
	<footer class="footer-buttons">
		<Footer {game} {double} bind:score />
	</footer>
</div>
