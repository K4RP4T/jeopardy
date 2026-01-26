<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import type { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import previewQuestion from '$lib/utils/previewQuestion';

	interface Props {
		game: Game;
		cId: number;
		qId: number;
		isQuestionModalHidden: boolean;
		selectedQuestion: SelectedQuestion;
	}

	let {
		game,
		cId,
		qId,
		isQuestionModalHidden = $bindable<boolean>(),
		selectedQuestion
	}: Props = $props();

	function moveQuestion(direction: number) {
		game.moveQuestion(cId, qId, direction);
	}
</script>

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
		onclick={() => {
			previewQuestion(game, cId, qId, false, selectedQuestion);
			isQuestionModalHidden = false;
		}}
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
