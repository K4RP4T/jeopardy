<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { blur } from 'svelte/transition';
	import { Game } from '$lib/classes/game.svelte';
	import { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { Double } from '$lib/classes/double.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ModalResult from '$lib/components/game-page/ModalResult.svelte';
	import QuestionModal from '$lib/components/game-page/QuestionModal.svelte';
	import Category from '$lib/components/game-page/Category.svelte';
	import Button from '$lib/components/Button.svelte';
	import preloadImages from '$lib/utils/preloadImages';
	import playSound from '$lib/utils/playSound';

	const game = new Game();
	const selectedQuestion = new SelectedQuestion();
	const double = new Double(
		game.settings.enableDouble,
		game.settings.doubleCount,
		game.categories.length
	);
	let score = $state<number>(0);
	let isQuestionModalHidden = $state<boolean>(true);
	let isFinalModalHidden = $state<boolean>(true);
	let isResultModalHidden = $state<boolean>(true);
	let isPageLoaded = $state<boolean>(false);
	let preloadedImages = $state<Map<string, HTMLImageElement>>(new Map());

	const clickSFX = '/audio/click.wav';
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

	function loadFinalQuestion() {
		selectedQuestion.set({
			category: game.settings.finalCategory,
			solved: game.settings.finalQuestion.solved,
			value: Math.abs(score),
			q: game.settings.finalQuestion.q,
			qUrl: game.settings.finalQuestion.qUrl,
			qIsVideo: game.settings.finalQuestion.qIsVideo,
			qOnlySound: game.settings.finalQuestion.qOnlySound,
			qMute: game.settings.finalQuestion.qMute,
			qLoop: game.settings.finalQuestion.qLoop,
			qStart: game.settings.finalQuestion.qStart,
			qEnd: game.settings.finalQuestion.qEnd,
			a: game.settings.finalQuestion.a,
			aUrl: game.settings.finalQuestion.aUrl,
			aIsVideo: game.settings.finalQuestion.aIsVideo,
			aOnlySound: game.settings.finalQuestion.aOnlySound,
			aMute: game.settings.finalQuestion.aMute,
			aLoop: game.settings.finalQuestion.aLoop,
			aStart: game.settings.finalQuestion.aStart,
			aEnd: game.settings.finalQuestion.aEnd,
			cId: -1,
			qId: -1,
			double: false,
			enableTimer: game.settings.finalQuestion.enableTimer || game.settings.enableTimer,
			timerDuration: game.settings.finalQuestion.enableTimer ? game.settings.finalQuestion.timerDuration : game.settings.timerDuration,
			timerElapsed: 0,
			timerRunning: game.settings.finalQuestion.enableTimer || game.settings.enableTimer,
			isFinal: true
		});

		if (!selectedQuestion.qIsVideo && selectedQuestion.qUrl) {
			const img = preloadedImages.get(selectedQuestion.qUrl);
			selectedQuestion.qUrl = img ? img.src : selectedQuestion.qUrl;
		}
		if (!selectedQuestion.aIsVideo && selectedQuestion.aUrl) {
			const img = preloadedImages.get(selectedQuestion.aUrl);
			selectedQuestion.aUrl = img ? img.src : selectedQuestion.aUrl;
		}

		isFinalModalHidden = true;
		isQuestionModalHidden = false;
	}

	function finishGame(showFinal: boolean) {
		if (showFinal && game.settings.enableFinal && isFinalModalHidden) {
			isFinalModalHidden = false;
			return;
		}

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

		isFinalModalHidden = true;
		isResultModalHidden = false;
	}

	function endGame() {
		isResultModalHidden = true;
		localStorage.removeItem('game');
		localStorage.removeItem('double');
		localStorage.removeItem('score');
		goto('/');
	}

	onMount(() => {
		isPageLoaded = false;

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

		game.set(parsedGame.get());
		double.set(parsedDouble.get());
		score = parseInt(savedScore, 10);

		preloadedImages = preloadImages(parsedGame);

		isPageLoaded = true;
	});

	$effect(() => {
		localStorage.setItem('game', JSON.stringify(game.get()));
		localStorage.setItem('score', score.toString());
	});
</script>

<svelte:head>
	<title>Game - Jeopardy!</title>
</svelte:head>

<div class="game-page">
	<!-- Result Modal -->
	<Modal
		bind:isHidden={isResultModalHidden}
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

	<!-- Final Modal -->
	<Modal
		bind:isHidden={isFinalModalHidden}
		hide={() => {
			isFinalModalHidden = true;
		}}
		--header-color={`var(--rainbow)`}
		--header-color-bg={`var(--rainbow-bg)`}
		--modal-shadow={`drop-shadow(0 0 30px var(--rainbow))`}
	>
		{#snippet icon()}
			<iconify-icon icon="material-symbols:currency-bitcoin-rounded" width="2rem"></iconify-icon>
		{/snippet}
		{#snippet header()}
			<span>Final Jeopardy</span>
		{/snippet}
		{#snippet content()}
			<div class="modal__text">
				<span>Category: <span class="rainbow">{game.settings.finalCategory}</span></span>
				<br /><br />
				<span
					>Take a bold step and go <span class="win">All In</span> on the final question, putting your
					entire score on the line for a chance to double it!</span
				>
				<br /><br />
				<span
					>If your score is negative, this is your opportunity to turn things around and break even.</span
				>
				<br /><br />
				<span
					>Prefer to play it safe? Choose <span class="loss">No Thanks</span> to conclude the game with
					your current score.</span
				>
			</div>
		{/snippet}
		{#snippet footer()}
			<Button
				type="button"
				className="modal__btn correct"
				title="All In!"
				onclick={() => {
					playSound(clickSFX);
					loadFinalQuestion();
				}}
			>
				{#snippet content()}
					All In!
				{/snippet}
			</Button>
			<Button
				type="button"
				className="modal__btn wrong"
				title="No Thanks!"
				onclick={() => {
					playSound(clickSFX);
					finishGame(false);
				}}
			>
				{#snippet content()}
					No Thanks!
				{/snippet}
			</Button>
		{/snippet}
	</Modal>

	<!-- Question Modal -->
	<QuestionModal
		{game}
		bind:isHidden={isQuestionModalHidden}
		{selectedQuestion}
		bind:score
		{finishGame}
	/>

	{#if isPageLoaded}
		<div class="game-page__grid {game.settings.logo ? 'logo' : ''}" in:blur={{ duration: 300 }}>
			<aside class="game-page__aside">
				<div class="game-page__buttons">
					<Button
						type="button"
						className="back-btn small-btn"
						title="Go back"
						tooltip={true}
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
								width="2rem"
							></iconify-icon>
						{/snippet}
					</Button>
					<Button
						type="button"
						className="restart-btn small-btn"
						title="Restart the game"
						tooltip={true}
						onclick={restartGame}
					>
						{#snippet content()}
							<iconify-icon icon="material-symbols:refresh-rounded" width="2.5rem"></iconify-icon>
						{/snippet}
					</Button>
					<Button
						type="button"
						className="finish-btn"
						title={game.settings.enableFinal ? 'Reveal Final Jeopardy' : 'Proceed to results'}
						tooltip={true}
						onclick={() => finishGame(true)}
					>
						{#snippet content()}
							<iconify-icon icon="material-symbols:trophy-rounded" width="2rem"
							></iconify-icon>Finish
						{/snippet}
					</Button>
					<Button
						type="button"
						className="rules-btn small-btn"
						title="Feature not yet implemented"
						tooltip={true}
						onclick={() => {}}
						disabled={true}
					>
						{#snippet content()}
							<iconify-icon icon="material-symbols:info-outline-rounded" width="2.5rem"
							></iconify-icon>
						{/snippet}
					</Button>
					<Button
						type="button"
						className="qr-btn small-btn"
						title="Feature not yet implemented"
						tooltip={true}
						onclick={() => {}}
						disabled={true}
					>
						{#snippet content()}
							<iconify-icon icon="material-symbols:qr-code-2-rounded" width="2.5rem"></iconify-icon>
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
				{#if game.settings.name}
					<h1
						class="game-page__name
							{game.settings.author ? 'game-page__name--author' : ''}
							{game.settings.logo ? 'game-page__name--logo' : ''}"
					>
						{game.settings.name.trim().replaceAll('\n', ' ')}
					</h1>
				{/if}
				{#if game.settings.author}
					<h2 class="game-page__author {game.settings.name ? 'game-page__author--name' : ''}">
						Made by: {game.settings.author.trim().replaceAll('\n', ' ')}
					</h2>
				{/if}
			</header>
			{#if game.settings.logo}
				<div class="game-page__logo">
					<img src={game.settings.logo} alt="Game logo" />
				</div>
			{/if}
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
	{:else}
		<div class="game-page__loading">
			<iconify-icon class="game-page__loading-icon" icon="line-md:loading-twotone-loop" width="8rem"
			></iconify-icon>
			<span class="game-page__loading-text">Loading game...</span>
		</div>
	{/if}
</div>
