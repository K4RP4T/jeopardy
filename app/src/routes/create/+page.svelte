<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import { SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import CreatePageHeader from '$lib/components/create-page/CreatePageHeader.svelte';
	import CreatePageCategory from '$lib/components/create-page/CreatePageCategory.svelte';
	import CreatePageURLInput from '$lib/components/create-page/CreatePageURLInput.svelte';
	import CreatePageFooter from '$lib/components/create-page/CreatePageFooter.svelte';
	import valueToColor from '$lib/utils/valueToColor';
	import categoryTemplate from '$lib/utils/categoryTemplate';
	import ModalSelect from '$lib/components/create-page/ModalSelect.svelte';
	import ModalInput from '$lib/components/create-page/ModalInput.svelte';

	let game = $state<Game>({
		name: '',
		columns: [categoryTemplate],
		winUrl: '',
		tieUrl: '',
		lossUrl: '',
		winIsVideo: false,
		tieIsVideo: false,
		lossIsVideo: false
	});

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

<Modal
	bind:isHidden={isQuestionModalHidden}
	hide={hideQuestionModal}
	--header-color={`var(--${valueToColor(selectedQuestion.value, false)})`}
	--header-color-bg={`var(--${valueToColor(selectedQuestion.value, false)}-bg)`}
>
	{#snippet icon()}
		<ModalSelect bind:game bind:selectedQuestion bind:selectedId />
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		<ModalInput bind:game bind:selectedQuestion type="question" />
		<ModalInput bind:game bind:selectedQuestion type="answer" />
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
		<CreatePageHeader bind:game />
	</header>
	<main class="game-grid" style="--columns: {game.columns.length}">
		{#each game.columns as _, cIndex (cIndex)}
			<CreatePageCategory
				bind:game
				bind:column={game.columns[cIndex]}
				index={cIndex}
				bind:selectedQuestion
				bind:selectedId
				bind:isQuestionModalHidden
			/>
		{/each}
	</main>
	<section class="images-header">
		<CreatePageURLInput bind:game type="win" />
		<CreatePageURLInput bind:game type="tie" />
		<CreatePageURLInput bind:game type="loss" />
	</section>
	<footer class="footer-buttons">
		<CreatePageFooter bind:game {fileInput} />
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
