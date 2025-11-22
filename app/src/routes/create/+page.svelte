<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { blur } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import { Game, MAX_CATEGORIES } from '$lib/classes/game.svelte';
	import Category from '$lib/components/create-page/Category.svelte';
	import Button from '$lib/components/Button.svelte';
	import Checkbox from '$lib/components/Checkbox.svelte';
	import Input from '$lib/components/create-page/Input.svelte';
	import QuestionControls from '$lib/components/create-page/QuestionControls.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import URLInput from '$lib/components/create-page/URLInput.svelte';
	import downloadJson from '$lib/utils/downloadJson';
	import loadFile from '$lib/utils/loadFile';

	const game = new Game();
	let selectedId = $state<number>(-1);
	let fileInput = $state<HTMLInputElement | null>(null);
	let categoriesContainer = $state<HTMLElement | null>(null);
	let isModalHidden = $state<boolean>(true);
	let isPageLoaded = $state<boolean>(false);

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
			<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
		{#snippet header()}
			<span>Game Settings</span>
		{/snippet}
		{#snippet content()}
			<div class="settings">
				<div class="settings__top">
					<URLInput {game} type="win" />
					<URLInput {game} type="tie" />
					<URLInput {game} type="loss" />
				</div>
				<div class="settings__middle">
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
					>
						{#snippet content()}Hints{/snippet}
					</Checkbox>
					<Checkbox
						id="double-checkbox"
						bind:checked={game.settings.enableDouble}
						title="Toggle Double Jeopardy"
					>
						{#snippet content()}Double Jeopardy{/snippet}
					</Checkbox>
					<Checkbox
						id="final-checkbox"
						bind:checked={game.settings.enableFinal}
						title="Toggle Final Jeopardy"
					>
						{#snippet content()}Final Jeopardy{/snippet}
					</Checkbox>
				</div>
				<div class="settings__bottom">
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
							<iconify-icon icon="material-symbols:upload-2-rounded" width="1.5rem"></iconify-icon>
						{/snippet}
					</Button>
					<Button type="button" className="save-btn small-btn" title="Save Game" onclick={saveGame}>
						{#snippet content()}
							<iconify-icon icon="material-symbols:save-rounded" width="1.5rem"></iconify-icon>
						{/snippet}
					</Button>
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
				<input
					id="name-input"
					class="game-input"
					title="Game Name"
					autocomplete="off"
					maxlength="50"
					placeholder="Game Name"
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
									<Input {game} cId={selectedId} qId={qIndex} type="question" />
									<Input {game} cId={selectedId} qId={qIndex} type="answer" />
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
