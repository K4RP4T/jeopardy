<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { blur } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { Game } from '$lib/classes/game.svelte';
	import { Double } from '$lib/classes/double.svelte';
	import Category from '$lib/components/create-page/Category.svelte';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import GameInput from '$lib/components/create-page/GameInput.svelte';
	import QuestionControls from '$lib/components/create-page/QuestionControls.svelte';
	import Settings from '$lib/components/create-page/Settings.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import QuestionModal from '$lib/components/game-page/QuestionModal.svelte';
	import downloadJson from '$lib/utils/downloadJson';
	import loadFile from '$lib/utils/loadFile';
	import { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { MAX_CATEGORIES, MAX_INPUT_LENGTH } from '$lib/utils/constants';

	const game = new Game();
	let selectedId = $state<number>(-1);
	let fileInput = $state<HTMLInputElement | null>(null);
	let categoriesContainer = $state<HTMLElement | null>(null);
	let isSettingsModalHidden = $state<boolean>(true);
	let isPageLoaded = $state<boolean>(false);
	let score = $state<number>(0);
	let isQuestionModalHidden = $state<boolean>(true);
	const selectedQuestion = new SelectedQuestion();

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
		game.categories.forEach((category) => {
			category.questions.forEach((question) => {
				question.solved = 0;
			});
		});

		game.settings.finalQuestion.solved = 0;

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

		game.categories.forEach((category) => {
			category.questions.forEach((question) => {
				question.solved = 0;
			});
		});

		game.settings.finalQuestion.solved = 0;

		localStorage.setItem('preview', 'true');
		localStorage.setItem('game', JSON.stringify(game.get()));
		localStorage.setItem('double', JSON.stringify(double.get()));
		localStorage.setItem('score', '0');

		goto('/game');
	}

	function toggleModal() {
		isSettingsModalHidden = !isSettingsModalHidden;
	}

	onMount(() => {
		isPageLoaded = false;

		loadGame(true);

		isPageLoaded = true;
	});

	$effect(() => {
		localStorage.setItem('create', JSON.stringify(game.get()));
	});
</script>

<svelte:head>
	<title>Creator - Jeopardy!</title>
</svelte:head>

<svelte:body
	onkeydown={(e) => {
		if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
			e.preventDefault();
			saveGame();
		}
	}}
/>

<div class="create-page">
	<QuestionModal
		{game}
		bind:isHidden={isQuestionModalHidden}
		{selectedQuestion}
		bind:score
		finishGame={() => {}}
	/>

	<Modal bind:isHidden={isSettingsModalHidden} hide={toggleModal}>
		{#snippet icon()}
			<iconify-icon icon="material-symbols:settings-rounded" width="2rem"></iconify-icon>
		{/snippet}
		{#snippet header()}
			<span>Game Settings</span>
		{/snippet}
		{#snippet content()}
			<Settings {game} bind:isSettingsModalHidden bind:isQuestionModalHidden {selectedQuestion} />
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
				<Button type="link" className="back-btn small-btn" title="Go back" tooltip={true} href="/">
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
					title="Add a new category"
					tooltip={true}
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
					title="Open game settings menu"
					tooltip={true}
					onclick={toggleModal}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
			</aside>
			<header class="create-page__header">
				<Button
					type="button"
					className="reset-btn small-btn"
					title="Clear all data"
					tooltip={true}
					onclick={resetGame}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:delete-forever-rounded" width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="preview-btn small-btn"
					title="Preview your progress"
					tooltip={true}
					onclick={previewGame}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:search-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Input
					type="text"
					id="name-input"
					title="Game Name"
					maxlength={MAX_INPUT_LENGTH}
					bind:value={game.settings.name}
				/>
				<Button
					type="button"
					className="load-btn small-btn"
					title="Load a previously saved game file"
					tooltip={true}
					onclick={selectFile}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:upload-2-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="save-btn small-btn"
					title="[CTRL + S]<br>Save and download the game file"
					tooltip={true}
					onclick={saveGame}
				>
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
						<ol class="question-values">
							{#each game.categories[selectedId].questions as question, qIndex (question)}
								<li class="question-value question-value--{qIndex}">${question.value}</li>
							{/each}
						</ol>
						<ol class="question-inputs">
							{#each game.categories[selectedId].questions as question, qIndex (question)}
								<li class="question-answer-pair" animate:flip={{ duration: 300 }}>
									<GameInput
										{game}
										cId={selectedId}
										qId={qIndex}
										type="Question"
										isFinal={false}
										isResult={false}
									/>
									<GameInput
										{game}
										cId={selectedId}
										qId={qIndex}
										type="Answer"
										isFinal={false}
										isResult={false}
									/>
									<QuestionControls
										{game}
										cId={selectedId}
										qId={qIndex}
										bind:isQuestionModalHidden
										{selectedQuestion}
									/>
								</li>
							{/each}
						</ol>
					</div>
				{/if}
			</main>
		</div>
	{:else}
		<div class="create-page__loading">
			<iconify-icon
				class="create-page__loading-icon"
				icon="line-md:loading-twotone-loop"
				width="8rem"
			></iconify-icon>
			<span class="create-page__loading-text">Loading creator...</span>
		</div>
	{/if}
</div>

<input
	id="load-game-input"
	type="file"
	accept=".jeopardy.json,.json"
	bind:this={fileInput}
	onchange={async (e) => {
		if (await loadFile(e, 'create')) loadGame(false);
		if (fileInput) fileInput.value = '';
	}}
/>
