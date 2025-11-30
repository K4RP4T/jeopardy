<script lang="ts">
	import { type SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Button from '../Button.svelte';

	interface Props {
		selectedQuestion: SelectedQuestion;
		score: number;
		answerQuestion: (correct: boolean) => void;
		hideQuestionModal: () => void;
	}

	let {
		selectedQuestion,
		score = $bindable<number>(),
		answerQuestion,
		hideQuestionModal
	}: Props = $props();
</script>

{#if selectedQuestion.solved === 0}
	<Button
		type="button"
		className="modal__btn correct"
		title="Correct!"
		disabled={selectedQuestion.solved !== 0}
		onclick={() => answerQuestion(true)}
	>
		{#snippet content()}
			Correct!
		{/snippet}
	</Button>
	<Button
		type="button"
		className="modal__btn wrong"
		title="Wrong!"
		disabled={selectedQuestion.solved !== 0}
		onclick={() => answerQuestion(false)}
	>
		{#snippet content()}
			Wrong!
		{/snippet}
	</Button>
{:else}
	<Button type="button" className="modal__btn" title="Continue" onclick={hideQuestionModal}>
		{#snippet content()}
			Continue
		{/snippet}
	</Button>
{/if}
