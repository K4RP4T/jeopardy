<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionGame as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import playSound from '$lib/utils/playSound';

	interface Props {
		game: Game;
		score: number;
		selectedQuestion: SelectedQuestion;
		hideQuestionModal: () => void;
	}

	let {
		game = $bindable<Game>(),
		score = $bindable<number>(),
		selectedQuestion = $bindable<SelectedQuestion>(),
		hideQuestionModal
	}: Props = $props();

	const correctSFX = '/audio/correct.wav';
	const wrongSFX = '/audio/wrong.wav';

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game));
		localStorage.setItem('score', score.toString());
	}
</script>

{#if selectedQuestion.solved === 0}
	<button
		class="modal-button correct"
		title="Correct!"
		disabled={selectedQuestion.solved !== 0}
		onclick={() => {
			if (selectedQuestion.solved !== 0) return;
			playSound(correctSFX);
			game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].solved = 1;
			selectedQuestion.solved = 1;
			score += selectedQuestion.value;
			autosave();
		}}>Correct!</button
	>
	<button
		class="modal-button wrong"
		title="Wrong!"
		disabled={selectedQuestion.solved !== 0}
		onclick={() => {
			if (selectedQuestion.solved !== 0) return;
			playSound(wrongSFX);
			game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].solved = -1;
			selectedQuestion.solved = -1;
			score -= selectedQuestion.value;
			autosave();
		}}>Wrong!</button
	>
{:else}
	<button
		class="modal-button"
		title="Continue"
		onclick={() => {
			hideQuestionModal();
		}}>Continue</button
	>
{/if}

<style>
	.modal-button.correct {
		color: var(--win);
		background-color: var(--win-bg);
	}

	.modal-button.correct:hover {
		color: var(--win-hover);
		background-color: var(--win-bg-hover);
	}

	.modal-button.wrong {
		color: var(--loss);
		background-color: var(--loss-bg);
	}

	.modal-button.wrong:hover {
		color: var(--loss-hover);
		background-color: var(--loss-bg-hover);
	}
</style>
