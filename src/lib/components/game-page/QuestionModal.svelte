<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Modal from '../Modal.svelte';
	import ModalQuestion from './ModalQuestion.svelte';
	import ModalButtons from './ModalButtons.svelte';
	import ModalTimer from './ModalTimer.svelte';
	import playSound from '$lib/utils/playSound';
	import valueToColor from '$lib/utils/valueToColor';

	interface Props {
		game: Game;
		isHidden: boolean;
		selectedQuestion: SelectedQuestion;
		score: number;
		finishGame: (showFinal: boolean) => void;
	}

	let {
		game,
		isHidden = $bindable<boolean>(),
		selectedQuestion,
		score = $bindable<number>(),
		finishGame
	}: Props = $props();

	const correctSFX = '/audio/correct.wav';
	const doubleCorrectSFX = '/audio/double-correct.mp3';
	const wrongSFX = '/audio/wrong.wav';
	const doubleWrongSFX = '/audio/double-wrong.mp3';

	function answerQuestion(correct: boolean) {
		if (selectedQuestion.solved !== 0) return;

		if (correct) {
			selectedQuestion.double ? playSound(doubleCorrectSFX) : playSound(correctSFX);

			if (selectedQuestion.cId !== -1 && selectedQuestion.qId !== -1) {
				game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].solved = 1;
			} else {
				game.settings.finalQuestion.solved = 1;
			}

			selectedQuestion.solved = 1;
			score += selectedQuestion.value;
		} else {
			selectedQuestion.double ? playSound(doubleWrongSFX) : playSound(wrongSFX);

			if (selectedQuestion.cId !== -1 && selectedQuestion.qId !== -1) {
				game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].solved = -1;
			} else {
				game.settings.finalQuestion.solved = -1;
			}

			selectedQuestion.solved = -1;
			score -= selectedQuestion.value;
		}

		selectedQuestion.timerRunning = false;
	}

	function hideQuestionModal() {
		if (selectedQuestion.timerRunning) return;

		if (game.settings.finalQuestion.solved !== 0) finishGame(false);

		isHidden = true;
	}
</script>

<Modal
	bind:isHidden
	timerDuration={selectedQuestion.timerDuration}
	bind:timerElapsed={selectedQuestion.timerElapsed}
	bind:timerRunning={selectedQuestion.timerRunning}
	hide={() => {
		if (selectedQuestion.isFinal) {
			answerQuestion(false);
		}
		hideQuestionModal();
	}}
	className={selectedQuestion.double ? 'rainbow' : ''}
	--header-color={`var(--${selectedQuestion.isFinal ? 'rainbow' : selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'loss'})`}
	--header-color-bg={`var(--${selectedQuestion.isFinal ? 'rainbow' : selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value) : selectedQuestion.solved === 1 ? 'win' : 'loss'}-bg)`}
	--modal-shadow={selectedQuestion.isFinal ? 'drop-shadow(0 0 30px var(--rainbow))' : ''}
>
	{#snippet icon()}
		<span>
			{selectedQuestion.solved === -1
				? '-'
				: selectedQuestion.solved === 1
					? '+'
					: ''}${selectedQuestion.value}
		</span>
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category.trim().replaceAll('\n', ' ')}</span>
	{/snippet}
	{#snippet timer()}
		{#if selectedQuestion.enableTimer}
			<ModalTimer
				duration={selectedQuestion.timerDuration}
				bind:elapsed={selectedQuestion.timerElapsed}
				bind:running={selectedQuestion.timerRunning}
				{answerQuestion}
			/>
		{/if}
	{/snippet}
	{#snippet content()}
		<ModalQuestion {selectedQuestion} />
	{/snippet}
	{#snippet footer()}
		<ModalButtons {selectedQuestion} bind:score {answerQuestion} {hideQuestionModal} />
	{/snippet}
</Modal>
