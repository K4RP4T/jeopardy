<script lang="ts">
	import { Game, MAX_CATEGORIES } from '$lib/classes/game.svelte';
	import { SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ModalSelect from '$lib/components/create-page/ModalSelect.svelte';
	import ModalInput from '$lib/components/create-page/ModalInput.svelte';
	import Header from '$lib/components/create-page/Header.svelte';
	import Category from '$lib/components/create-page/Category.svelte';
	import URLInput from '$lib/components/create-page/URLInput.svelte';
	import Footer from '$lib/components/create-page/Footer.svelte';
	import valueToColor from '$lib/utils/valueToColor';
	import Button from '$lib/components/Button.svelte';

	const game = new Game();
	const selectedQuestion = new SelectedQuestion();
	let selectedId = $state<number>(-1);
	let isQuestionModalHidden = $state<boolean>(true);
	let fileInput = $state<HTMLInputElement | null>(null);

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function hideQuestionModal() {
		isQuestionModalHidden = true;
		selectedQuestion.reset();
	}

	function addCategory() {
		if (!game.addCategory()) {
			alert(`You can only have up to ${MAX_CATEGORIES} categories.`);
			return;
		}
		autosave();
	}
</script>

<svelte:head>
	<title>Jeopardy! - Creator</title>
</svelte:head>

<Modal
	bind:isHidden={isQuestionModalHidden}
	hide={hideQuestionModal}
	className="create-page-modal"
	--header-color={`var(--${valueToColor(selectedQuestion.value)})`}
	--header-color-bg={`var(--${valueToColor(selectedQuestion.value)}-bg)`}
>
	{#snippet icon()}
		<ModalSelect {game} {selectedQuestion} bind:selectedId />
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		<ModalInput {game} {selectedQuestion} type="question" />
		<ModalInput {game} {selectedQuestion} type="answer" />
	{/snippet}
	{#snippet footer()}
		<Button type="button" className="modal-button" title="Done" onclick={hideQuestionModal}>
			{#snippet content()}Done{/snippet}
		</Button>
	{/snippet}
</Modal>

<div class="create-page">
	<div class="create-page__grid">
		<aside class="create-page__buttons">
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
				className="settings-btn"
				title="Open Settings"
				onclick={() => {}}
			>
				{#snippet content()}
					<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
				{/snippet}
			</Button>
		</aside>
		<header class="create-page__header">
			<Header {game} />
		</header>
		<aside class="create-page__categories">
			{#each game.categories as _, cIndex (cIndex)}
				<Category
					{game}
					bind:category={game.categories[cIndex]}
					{cIndex}
					{selectedQuestion}
					bind:selectedId
					bind:isQuestionModalHidden
				/>
			{/each}
		</aside>
		<main class="create-page__main">
			<!-- {#each game.categories as _, cIndex (cIndex)}
				<Category
					{game}
					bind:category={game.categories[cIndex]}
					{cIndex}
					{selectedQuestion}
					bind:selectedId
					bind:isQuestionModalHidden
				/>
			{/each} -->
		</main>
		<!-- <section class="images-header">
			<URLInput {game} type="win" />
			<URLInput {game} type="tie" />
			<URLInput {game} type="loss" />
		</section> -->
		<!-- <footer class="footer-buttons">
			<Footer {game} {fileInput} />
		</footer> -->
	</div>
</div>
