<script lang="ts">
	import { type SelectedQuestionGame as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import embedUrl from '$lib/utils/embedUrl';

	interface Props {
		selectedQuestion: SelectedQuestion;
	}

	let { selectedQuestion }: Props = $props();
</script>

{#if selectedQuestion.solved === 0}
	<span>{selectedQuestion.q}</span>
	{#if selectedQuestion.qUrl}
		{#if selectedQuestion.qIsVideo && embedUrl(selectedQuestion.qUrl)}
			<iframe
				title="Visualization of the question"
				src={embedUrl(selectedQuestion.qUrl) + '?autoplay=1'}
				allowfullscreen
				allow="autoplay"
				style="width: 54rem; aspect-ratio: 16/9; border: none;"
			></iframe>
		{:else}
			<img
				src={selectedQuestion.qUrl}
				alt="Visualization of the question"
				style="max-width: 100%; max-height: 65vh;"
			/>
		{/if}
	{/if}
{:else}
	<span>{selectedQuestion.a}</span>
	{#if selectedQuestion.aUrl}
		{#if selectedQuestion.aIsVideo && embedUrl(selectedQuestion.aUrl)}
			<iframe
				title="Visualization of the answer"
				src={embedUrl(selectedQuestion.aUrl) + '?autoplay=1'}
				allowfullscreen
				allow="autoplay"
				style="width: 54rem; aspect-ratio: 16/9; border: none;"
			></iframe>
		{:else}
			<img
				src={selectedQuestion.aUrl}
				alt="Visualization of the answer"
				style="max-width: 100%; max-height: 65vh;"
			/>
		{/if}
	{/if}
{/if}
