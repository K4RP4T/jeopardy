<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import { type SelectedCategory } from '$lib/classes/selectedCategory.svelte';
	import CategoryControls from './CategoryControls.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		category: Category;
		cIndex: number;
		selectedCategory: SelectedCategory;
		selectedId: number;
		isQuestionModalHidden: boolean;
	}

	let {
		game,
		category = $bindable<Category>(),
		cIndex,
		selectedCategory,
		selectedId = $bindable<number>(),
		isQuestionModalHidden = $bindable<boolean>()
	}: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function selectCategory() {
		if (selectedId === cIndex) {
			selectedId = -1;
			selectedCategory.reset();
			return;
		}

		selectedCategory.set({ questions: category.questions });
		selectedId = cIndex;
	}
</script>

<CategoryControls {game} index={cIndex} bind:selectedId {selectedCategory} />
<textarea
	id="category-input-{cIndex}"
	class="game-input category-input {selectedId === cIndex ? 'active' : ''}"
	title="Category"
	autocomplete="off"
	maxlength="60"
	placeholder="Category"
	bind:value={category.title}
	onfocusin={() => {
		if (selectedId !== cIndex) selectCategory();
	}}
	onfocusout={autosave}
></textarea>
<Button
	type="button"
	className="category-btn {selectedId === cIndex ? 'active' : ''}"
	title="View Category"
	onclick={selectCategory}
>
	{#snippet content()}
		<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" width="1.5rem"></iconify-icon>
	{/snippet}
</Button>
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
