<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import ModalSelect from '$lib/components/create-page/ModalSelect.svelte';
	import ModalInput from '$lib/components/create-page/ModalInput.svelte';
	import Header from '$lib/components/create-page/Header.svelte';
	import Category from '$lib/components/create-page/Category.svelte';
	import URLInput from '$lib/components/create-page/URLInput.svelte';
	import Footer from '$lib/components/create-page/Footer.svelte';
	import valueToColor from '$lib/utils/valueToColor';

	const game = $state<Game>(new Game());
	let selectedQuestion = $state<SelectedQuestion>({
		category: '',
		value: 0,
		cId: 0,
		qId: 0
	});
	let selectedId = $state<number>(-1);
	let isQuestionModalHidden = $state<boolean>(true);
	let fileInput = $state<HTMLInputElement | null>(null);

	function hideQuestionModal() {
		isQuestionModalHidden = true;
		selectedQuestion = {
			category: '',
			value: 0,
			cId: 0,
			qId: 0
		};
	}
</script>

<svelte:head>
	<title>Jeopardy! - Creator</title>
</svelte:head>

<Modal
	bind:isHidden={isQuestionModalHidden}
	hide={hideQuestionModal}
	--header-color={`var(--${valueToColor(selectedQuestion.value, false)})`}
	--header-color-bg={`var(--${valueToColor(selectedQuestion.value, false)}-bg)`}
>
	{#snippet icon()}
		<ModalSelect {game} bind:selectedQuestion bind:selectedId />
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		<ModalInput {game} bind:selectedQuestion type="question" />
		<ModalInput {game} bind:selectedQuestion type="answer" />
	{/snippet}
	{#snippet footer()}
		<button
			class="modal-button"
			title="Done"
			onclick={() => {
				hideQuestionModal();
			}}>Done</button
		>
	{/snippet}
</Modal>

<div class="container">
	<header class="game-header">
		<Header {game} />
	</header>
	<main class="game-grid" style="--columns: {game.columns.length}">
		{#each game.columns as _, cIndex (cIndex)}
			<Category
				{game}
				bind:column={game.columns[cIndex]}
				{cIndex}
				bind:selectedQuestion
				bind:selectedId
				bind:isQuestionModalHidden
			/>
		{/each}
	</main>
	<section class="images-header">
		<URLInput {game} type="win" />
		<URLInput {game} type="tie" />
		<URLInput {game} type="loss" />
	</section>
	<footer class="footer-buttons">
		<Footer {game} {fileInput} />
	</footer>
</div>

<style>
	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;
		width: 100%;
		padding: 2rem 0;
	}

	.game-header {
		display: flex;
		flex-direction: row;
		width: 63rem;
	}

	.game-grid {
		display: flex;
		flex-direction: row;
		justify-content: center;
		gap: 1rem;
		width: 88%;
	}

	.images-header {
		display: flex;
		flex-direction: column;
		width: 63rem;
	}
</style>
