<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import QuestionModal from '$lib/components/game-page/QuestionModal.svelte';
	import { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';

	interface Props {
		game: Game;
		cId: number;
		qId: number;
	}

	let { game, cId, qId }: Props = $props();

	let isQuestionModalHidden = $state<boolean>(true);
	let score = $state<number>(0);
	const selectedQuestion = new SelectedQuestion();

	function moveQuestion(direction: number) {
		game.moveQuestion(cId, qId, direction);
	}

	function previewQuestion() {
		selectedQuestion.set({
			...game.categories[cId].questions[qId],
			category: game.categories[cId].title,
			solved: 0,
			cId: cId,
			qId: qId,
			double: false,
			enableTimer: false,
			timerDuration: 0,
			timerElapsed: 0,
			timerRunning: false,
			isFinal: false
		});

		isQuestionModalHidden = false;
	}
</script>

<QuestionModal
	{game}
	bind:isHidden={isQuestionModalHidden}
	{selectedQuestion}
	bind:score
	finishGame={() => {}}
/>

<div class="controls">
	<Button
		type="button"
		className="up-btn"
		title="Move ${game.categories[cId].questions[qId].value} question up"
		tooltip={true}
		tooltipPlacement="right"
		onclick={() => {
			moveQuestion(-1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="3" width="1.5rem"
			></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="preview-btn"
		title="Preview ${game.categories[cId].questions[qId].value} question"
		tooltip={true}
		tooltipPlacement="right"
		onclick={previewQuestion}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:search-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="down-btn"
		title="Move ${game.categories[cId].questions[qId].value} question down"
		tooltip={true}
		tooltipPlacement="right"
		onclick={() => {
			moveQuestion(1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="1" width="1.5rem"
			></iconify-icon>
		{/snippet}
	</Button>
</div>
