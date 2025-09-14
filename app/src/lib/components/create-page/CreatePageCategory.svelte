<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import CreatePageColumnButtons from './CreatePageColumnButtons.svelte';

	interface Props {
		game: Game;
		column: Category;
		index: number;
		selectedQuestion: SelectedQuestion;
		selectedId: number;
		isQuestionModalHidden: boolean;
	}

	let {
		game = $bindable<Game>(),
		column = $bindable<Category>(),
		index,
		selectedQuestion = $bindable<SelectedQuestion>(),
		selectedId = $bindable<number>(),
		isQuestionModalHidden = $bindable<boolean>()
	}: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game));
	}
</script>

<div class="game-column">
	<CreatePageColumnButtons bind:game {index} />
	<div class="column-header">
		<textarea
			id="category-input-{index}"
			class="game-input category-input"
			title="Category"
			autocomplete="off"
			maxlength="60"
			placeholder="Category"
			bind:value={column.category}
			onfocusout={() => {
				autosave();
			}}
		></textarea>
	</div>
	<div class="question-list">
		{#each column.questions as question, qIndex (qIndex)}
			<button
				class="question-button question-button-{(question.q || question.qUrl) &&
				(question.a || question.aUrl)
					? qIndex
					: ''}"
				class:filled={question.q}
				title={question.value.toString()}
				onclick={() => {
					selectedQuestion = {
						category: column.category,
						value: question.value,
						cId: index,
						qId: qIndex
					};
					selectedId = qIndex;
					isQuestionModalHidden = false;
				}}>{question.q ? question.q : '$' + question.value}</button
			>
		{/each}
	</div>
</div>

<style>
	.game-column {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: min(22%, calc(88% / var(--columns)));
	}

	.column-header {
		display: flex;
		flex-direction: row;
		height: 8.75rem;
	}

	.category-input {
        flex: 1;
		border-radius: 0.5rem;
	}

    .question-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
</style>
