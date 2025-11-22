<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { Game } from '$lib/classes/game.svelte';
	import { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { DailyDouble } from '$lib/classes/dailyDouble.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ModalResult from '$lib/components/game-page/ModalResult.svelte';
	import ModalQuestion from '$lib/components/game-page/ModalQuestion.svelte';
	import ModalButtons from '$lib/components/game-page/ModalButtons.svelte';
	import Category from '$lib/components/game-page/Category.svelte';
	import Score from '$lib/components/game-page/Score.svelte';
	import Footer from '$lib/components/game-page/Footer.svelte';
	import playSound from '$lib/utils/playSound';
	import valueToColor from '$lib/utils/valueToColor';
	import Button from '$lib/components/Button.svelte';

	const game = new Game();
	const selectedQuestion = new SelectedQuestion();
	const dailyDouble = new DailyDouble();
	let score = $state<number>(0);
	let isQuestionModalHidden = $state<boolean>(true);
	let isScoreModalHidden = $state<boolean>(true);

	const preloadedImages: Map<string, HTMLImageElement> = new Map();
	const winSFX = '/audio/win.mp3';
	const lossSFX = '/audio/loss.wav';

	function hideQuestionModal() {
		isQuestionModalHidden = true;

		if (
			game.categories.every((category) =>
				category.questions.every((question) => question.solved !== 0)
			)
		) {
			if (score > 0) {
				playSound(winSFX);
				if (!game.result.winIsVideo && game.result.winUrl) {
					const img = preloadedImages.get(game.result.winUrl);
					game.result.winUrl = img ? img.src : game.result.winUrl;
				}
			} else if (score === 0) {
				// TODO: Add tie sound effect
				if (!game.result.tieIsVideo && game.result.tieUrl) {
					const img = preloadedImages.get(game.result.tieUrl);
					game.result.tieUrl = img ? img.src : game.result.tieUrl;
				}
			} else {
				playSound(lossSFX);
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

		const parsedGame: Game = new Game();
		parsedGame.set(JSON.parse(gameData));
		if (!parsedGame || !parsedGame.name || !Array.isArray(parsedGame.categories)) {
			alert('Invalid game JSON format. Please ensure the JSON file is correct.');
			goto('/');
			return;
		}

		const parsedDailyDouble: DailyDouble = new DailyDouble();
		parsedDailyDouble.set(JSON.parse(dailyDoubleData));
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

		game.set(parsedGame.get());
		score = parseInt(savedScore, 10);
		dailyDouble.set(parsedDailyDouble.get());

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
				width="1.5rem"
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
		hide={hideQuestionModal}
		className={selectedQuestion.dailyDouble ? 'rainbow' : ''}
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
		{#snippet content()}
			<ModalQuestion {selectedQuestion} />
		{/snippet}
		{#snippet footer()}
			<ModalButtons {game} {selectedQuestion} bind:score {hideQuestionModal} />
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
				{dailyDouble}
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
		<Footer {game} {dailyDouble} bind:score />
	</footer>
</div>
