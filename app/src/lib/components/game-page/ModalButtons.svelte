<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionGame as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import playSound from '$lib/utils/playSound';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		selectedQuestion: SelectedQuestion;
		score: number;
		hideQuestionModal: () => void;
	}

	let { game, selectedQuestion, score = $bindable<number>(), hideQuestionModal }: Props = $props();

	const correctSFX = '/audio/correct.wav';
	const wrongSFX = '/audio/wrong.wav';

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game.get()));
		localStorage.setItem('score', score.toString());
	}
</script>

{#if selectedQuestion.solved === 0}
	<Button
		type="button"
		className="modal-button correct"
		title="Correct!"
		disabled={selectedQuestion.solved !== 0}
		onclick={() => {
			if (selectedQuestion.solved !== 0) return;
			playSound(correctSFX);
			game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].solved = 1;
			selectedQuestion.solved = 1;
			score += selectedQuestion.value;
			autosave();
		}}
	>
		{#snippet content()}
			Correct!
		{/snippet}
	</Button>
	<Button
		type="button"
		className="modal-button wrong"
		title="Wrong!"
		disabled={selectedQuestion.solved !== 0}
		onclick={() => {
			if (selectedQuestion.solved !== 0) return;
			playSound(wrongSFX);
			game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].solved = -1;
			selectedQuestion.solved = -1;
			score -= selectedQuestion.value;
			autosave();
		}}
	>
		{#snippet content()}
			Wrong!
		{/snippet}
	</Button>
{:else}
	<Button type="button" className="modal-button" title="Continue" onclick={hideQuestionModal}>
		{#snippet content()}
			Continue
		{/snippet}
	</Button>
{/if}
