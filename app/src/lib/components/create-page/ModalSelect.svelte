<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import questionValues from '$lib/utils/questionValues';

	interface Props {
		game: Game;
		selectedQuestion: SelectedQuestion;
		selectedId: number;
	}

	let {
		game = $bindable<Game>(),
		selectedQuestion = $bindable<SelectedQuestion>(),
		selectedId = $bindable<number>()
	}: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game));
	}
</script>

<select
	id="question-value-select"
	class="question-button-{selectedId}"
	bind:value={selectedId}
	onchange={() => {
		const current = game.columns[selectedQuestion.cId].questions[selectedQuestion.qId];
		const target = game.columns[selectedQuestion.cId].questions[selectedId];
		game.columns[selectedQuestion.cId].questions[selectedQuestion.qId] = {
			...target,
			value: current.value
		};
		game.columns[selectedQuestion.cId].questions[selectedId] = {
			...current,
			value: target.value
		};

		selectedQuestion.value = target.value;
		selectedQuestion.qId = selectedId;

		autosave();
	}}
>
	{#each questionValues as option}
		<option class="question-button-{option.id}" value={option.id}>${option.value}</option>
	{/each}
</select>

<style>
	select {
		border-radius: 0.5rem;
		padding: 0.5rem;
		font-size: 1.5rem;
		font-weight: 700;
		box-shadow: none !important;
		transition:
			color 0.3s,
			background-color 0.3s;
	}

	option {
		font-size: 1.5rem;
		font-weight: 700;
	}
</style>
