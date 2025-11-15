<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import CategoryControls from './CategoryControls.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		category: Category;
		cIndex: number;
		selectedQuestion: SelectedQuestion;
		selectedId: number;
		isQuestionModalHidden: boolean;
	}

	let {
		game,
		category = $bindable<Category>(),
		cIndex,
		selectedQuestion,
		selectedId = $bindable<number>(),
		isQuestionModalHidden = $bindable<boolean>()
	}: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function selectQuestion(category: string, value: number, cId: number, qId: number) {
		selectedQuestion.set({ category, value, cId, qId });
		selectedId = qId;
		isQuestionModalHidden = false;
	}
</script>

<div class="category-container">
	<CategoryControls {game} index={cIndex} />
	<textarea
		id="category-input-{cIndex}"
		class="game-input category-input"
		title="Category"
		autocomplete="off"
		maxlength="60"
		placeholder="Category"
		bind:value={category.title}
		onfocusout={autosave}
	></textarea>
	<Button
		type="button"
		className="category-btn"
		title="View Category"
		onclick={() => {}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
</div>
<!-- <div class="question-list">
		{#each category.questions as question, qIndex (qIndex)}
			<Button
				type="button"
				className="
					question-button
					question-button--{(question.q || question.qUrl) && (question.a || question.aUrl) ? qIndex : ''}
					{question.q ? 'question-button--filled' : ''}
				"
				title={question.value.toString()}
				onclick={() => {
					selectQuestion(category.title, question.value, cIndex, qIndex);
				}}
			>
				{#snippet content()}
					{question.q ? question.q : '$' + question.value}
				{/snippet}
			</Button>
		{/each}
	</div> -->

