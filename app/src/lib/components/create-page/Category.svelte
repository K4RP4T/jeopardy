<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import ColumnButtons from './ColumnButtons.svelte';

	interface Props {
		game: Game;
		column: Category;
		cIndex: number;
		selectedQuestion: SelectedQuestion;
		selectedId: number;
		isQuestionModalHidden: boolean;
	}

	let {
		game,
		column = $bindable<Category>(),
		cIndex,
		selectedQuestion = $bindable<SelectedQuestion>(),
		selectedId = $bindable<number>(),
		isQuestionModalHidden = $bindable<boolean>()
	}: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}
</script>

<div class="game-column">
	<ColumnButtons {game} index={cIndex} />
	<div class="column-header">
		<textarea
			id="category-input-{cIndex}"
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
						cId: cIndex,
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
