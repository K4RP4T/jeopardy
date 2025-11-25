<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { blur } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { Game, MAX_CATEGORIES } from '$lib/classes/game.svelte';
	import { Double } from '$lib/classes/double.svelte';
	import Category from '$lib/components/create-page/Category.svelte';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import NumberInput from '$lib/components/NumberInput.svelte';
	import Checkbox from '$lib/components/Checkbox.svelte';
	import QuestionInput from '$lib/components/create-page/QuestionInput.svelte';
	import QuestionControls from '$lib/components/create-page/QuestionControls.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ResultInput from '$lib/components/create-page/ResultInput.svelte';
	import FinalInput from '$lib/components/create-page/FinalInput.svelte';
	import downloadJson from '$lib/utils/downloadJson';
	import loadFile from '$lib/utils/loadFile';

	const game = new Game();
	let selectedId = $state<number>(-1);
	let fileInput = $state<HTMLInputElement | null>(null);
	let categoriesContainer = $state<HTMLElement | null>(null);
	let isModalHidden = $state<boolean>(true);
	let isPageLoaded = $state<boolean>(false);

	const MIN_TIMER_DURATION = 15;
	const MAX_TIMER_DURATION = 600;

	function addCategory() {
		if (!game.addCategory()) {
			alert(`You can only have up to ${MAX_CATEGORIES} categories.`);
			return;
		}

		tick().then(() => {
			if (!categoriesContainer) return;

			const categoryInput: HTMLTextAreaElement | null = categoriesContainer.querySelector(
				`#category-input-${game.categories.length - 1}`
			);

			if (!categoryInput) return;

			categoryInput.click();

			requestAnimationFrame(() => {
				if (!categoriesContainer) return;

				categoriesContainer.scrollTo({
					top: categoriesContainer.scrollHeight,
					behavior: 'smooth'
				});
			});
		});
	}

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	function saveGame() {
		if (!game.name) {
			alert('Please name the game.');
			return;
		}
		downloadJson(game);
		localStorage.removeItem('create');
	}

	function loadGame(onLoad: boolean) {
		const gameData = localStorage.getItem('create');
		if (!gameData) {
			if (!onLoad) alert('Failed loading the game.');
			return;
		}
		const parsedGame: Game = new Game();
		parsedGame.set(JSON.parse(gameData));
		if (!parsedGame || !Array.isArray(parsedGame.categories)) {
			if (!onLoad) alert('Invalid JSON format. Please ensure the JSON file is correct.');
			return;
		}

		if (game.categories.length > 0) {
			selectedId = -1;
			game.reset();

			setTimeout(() => {
				game.set(parsedGame.get());
			}, 300);
		} else {
			game.set(parsedGame.get());
		}
	}

	function resetGame() {
		toggleModal();

		if (!confirm('Are you sure you want to clear all data? This action cannot be undone.')) return;

		selectedId = -1;
		game.reset();
		localStorage.removeItem('create');
	}

	function previewGame() {
		const double = new Double(
			game.settings.enableDouble,
			game.settings.doubleCount,
			game.categories.length
		);

		localStorage.setItem('game', JSON.stringify(game.get()));
		localStorage.setItem('double', JSON.stringify(double.get()));
		localStorage.setItem('score', '0');

		goto('/game');
	}

	function toggleModal() {
		isModalHidden = !isModalHidden;
	}

	onMount(() => {
		loadGame(true);
		isPageLoaded = true;
	});

	$effect(() => {
		localStorage.setItem('create', JSON.stringify(game.get()));
	});
</script>

<svelte:head>
	<title>Jeopardy! - Creator</title>
</svelte:head>

<div class="create-page">
	<Modal bind:isHidden={isModalHidden} hide={toggleModal}>
		{#snippet icon()}
			<iconify-icon icon="material-symbols:settings-rounded" width="2rem"></iconify-icon>
		{/snippet}
		{#snippet header()}
			<span>Game Settings</span>
		{/snippet}
		{#snippet content()}
			<div class="settings">
				<div class="settings__row">
					<div class="settings__column">
						<Checkbox
							id="final-checkbox"
							className="settings__checkbox"
							title="Toggle Final Jeopardy"
							bind:checked={game.settings.enableFinal}
							disabled={true}
						>
							{#snippet content()}Final Jeopardy{/snippet}
						</Checkbox>
					</div>
					<Input
						type="text"
						id="final-category-input"
						className="settings__input"
						title="Final Category"
						disabled={!game.settings.enableFinal}
						bind:value={game.settings.finalCategory}
					/>
				</div>
				<div class="settings__row">
					<FinalInput {game} type="question" />
					<FinalInput {game} type="answer" />
				</div>
				<div class="settings__row">
					<div class="settings__column">
						<Checkbox
							id="score-checkbox"
							className="settings__checkbox"
							title="Toggle Score Modification"
							bind:checked={game.settings.enableScoreModification}
						>
							{#snippet content()}Score Modification{/snippet}
						</Checkbox>
						<Checkbox
							id="hints-checkbox"
							className="settings__checkbox"
							title="Toggle Hints"
							bind:checked={game.settings.enableHints}
							disabled={true}
						>
							{#snippet content()}Hints{/snippet}
						</Checkbox>
					</div>
					<div class="settings__column">
						<Checkbox
							id="double-checkbox"
							className="settings__checkbox"
							title="Toggle Double Jeopardy"
							disabled={game.categories.length === 0}
							bind:checked={game.settings.enableDouble}
							onchange={() => {
								if (game.settings.enableDouble) {
									game.settings.doubleCount = 1;
								} else {
									game.settings.doubleCount = 0;
								}
							}}
						>
							{#snippet content()}Double Jeopardy{/snippet}
						</Checkbox>
						<NumberInput
							id="double-input"
							className="settings__input"
							title="Doubles Count"
							min={1}
							max={Math.max(game.categories.length * 5, 1)}
							disabled={!game.settings.enableDouble}
							bind:value={game.settings.doubleCount}
						/>
					</div>
					<div class="settings__column">
						<Checkbox
							id="timer-checkbox"
							className="settings__checkbox"
							title="Toggle Question Timer"
							bind:checked={game.settings.enableTimer}
							onchange={() => {
								if (game.settings.enableTimer) {
									game.settings.timerDuration = 60;
								} else {
									game.settings.timerDuration = 0;
								}
							}}
						>
							{#snippet content()}Question Timer{/snippet}
						</Checkbox>
						<NumberInput
							id="timer-input"
							className="settings__input"
							title="Timer Duration (s)"
							min={MIN_TIMER_DURATION}
							max={MAX_TIMER_DURATION}
							disabled={!game.settings.enableTimer}
							bind:value={game.settings.timerDuration}
						/>
					</div>
				</div>
				<div class="settings__row">
					<ResultInput {game} type="win" />
					<ResultInput {game} type="tie" />
					<ResultInput {game} type="loss" />
				</div>
				<div class="settings__row">
					<Input
						type="text"
						id="author-input"
						className="settings__input"
						title="Author Name"
						maxlength={50}
						bind:value={game.settings.author}
					/>
					<div class="settings__row settings__buttons">
						<Button
							type="button"
							className="preview-btn small-btn"
							title="Preview Game"
							disabled={!game.name || game.categories.length === 0}
							onclick={previewGame}
						>
							{#snippet content()}
								<iconify-icon icon="material-symbols:search-rounded" width="1.5rem"></iconify-icon>
							{/snippet}
						</Button>
						<Button
							type="button"
							className="reset-btn small-btn"
							title="Reset Game"
							onclick={resetGame}
						>
							{#snippet content()}
								<iconify-icon icon="material-symbols:delete-forever-rounded" width="1.5rem"
								></iconify-icon>
							{/snippet}
						</Button>
						<Button
							type="button"
							className="load-btn small-btn"
							title="Load Game"
							onclick={selectFile}
						>
							{#snippet content()}
								<iconify-icon icon="material-symbols:upload-2-rounded" width="1.5rem"
								></iconify-icon>
							{/snippet}
						</Button>
						<Button
							type="button"
							className="save-btn small-btn"
							title="Save Game"
							onclick={saveGame}
						>
							{#snippet content()}
								<iconify-icon icon="material-symbols:save-rounded" width="1.5rem"></iconify-icon>
							{/snippet}
						</Button>
					</div>
				</div>
			</div>
		{/snippet}
		{#snippet footer()}
			<Button type="button" className="modal__btn" title="Apply" onclick={toggleModal}>
				{#snippet content()}Apply{/snippet}
			</Button>
		{/snippet}
	</Modal>

	{#if isPageLoaded}
		<div class="create-page__grid" in:blur={{ duration: 300 }}>
			<aside class="create-page__buttons">
				<Button type="link" className="back-btn small-btn" title="Go Back" href="/">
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
					className="add-btn"
					title="Add Category"
					disabled={game.categories.length >= MAX_CATEGORIES}
					onclick={addCategory}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:add-2-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="settings-btn small-btn"
					title="Open Settings"
					onclick={toggleModal}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
			</aside>
			<header class="create-page__header">
				<Button type="button" className="load-btn small-btn" title="Load Game" onclick={selectFile}>
					{#snippet content()}
						<iconify-icon icon="material-symbols:upload-2-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Input
					type="text"
					id="name-input"
					title="Game Name"
					maxlength={50}
					bind:value={game.name}
				/>
				<Button type="button" className="save-btn small-btn" title="Save Game" onclick={saveGame}>
					{#snippet content()}
						<iconify-icon icon="material-symbols:save-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
			</header>
			<aside class="create-page__categories" bind:this={categoriesContainer}>
				{#each game.categories as category, cIndex (category)}
					<div
						class="category-container"
						transition:blur={{ duration: 300 }}
						animate:flip={{ duration: 300 }}
					>
						<Category
							{game}
							bind:category={game.categories[cIndex]}
							{cIndex}
							bind:selectedId
							{categoriesContainer}
						/>
					</div>
				{/each}
			</aside>
			<main class="create-page__main">
				{#if selectedId !== -1}
					<div class="question-container" transition:blur={{ duration: 300 }}>
						<div class="question-values">
							{#each game.categories[selectedId].questions as question, qIndex (question)}
								<div class="question-value question-value--{qIndex}">${question.value}</div>
							{/each}
						</div>
						<div class="question-inputs">
							{#each game.categories[selectedId].questions as question, qIndex (question)}
								<div class="question-answer-pair" animate:flip={{ duration: 300 }}>
									<QuestionInput {game} cId={selectedId} qId={qIndex} type="question" />
									<QuestionInput {game} cId={selectedId} qId={qIndex} type="answer" />
									<QuestionControls {game} cId={selectedId} qId={qIndex} />
								</div>
							{/each}
						</div>
					</div>
				{/if}
			</main>
		</div>
	{/if}
</div>

<input
	id="load-game-input"
	type="file"
	accept=".json"
	bind:this={fileInput}
	onchange={async (e) => {
		if (await loadFile(e, 'create')) loadGame(false);
		if (fileInput) fileInput.value = '';
	}}
/>
