<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import questionValues from '$lib/utils/questionValues';

	interface Props {
		game: Game;
		selectedQuestion: SelectedQuestion;
		selectedId: number;
	}

	let { game, selectedQuestion, selectedId = $bindable<number>() }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}
</script>

<div class="select-wrapper question-button--{selectedId}">
	<select
		id="question-value-select"
		class="question-button--{selectedId}"
		bind:value={selectedId}
		onchange={() => {
			selectedQuestion.value = game.moveQuestion(
				selectedQuestion.cId,
				selectedQuestion.qId,
				selectedId
			);
			selectedQuestion.qId = selectedId;

			autosave();
		}}
	>
		{#each questionValues as option}
			<option class="question-button--{option.id}" value={option.id}>${option.value}</option>
		{/each}
	</select>
	<iconify-icon icon="material-symbols:arrow-drop-down-rounded"></iconify-icon>
</div>
