<script lang="ts">
	import { type SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import embedUrl from '$lib/utils/embedUrl';

	interface Props {
		selectedQuestion: SelectedQuestion;
	}

	let { selectedQuestion }: Props = $props();

	const qUrl = selectedQuestion.qIsVideo ? embedUrl(selectedQuestion.qUrl, selectedQuestion.qMute, selectedQuestion.qLoop) : selectedQuestion.qUrl;
	const aUrl = selectedQuestion.aIsVideo ? embedUrl(selectedQuestion.aUrl, selectedQuestion.aMute, selectedQuestion.aLoop) : selectedQuestion.aUrl;
</script>

{#if selectedQuestion.solved === 0}
	<span>{selectedQuestion.q}</span>
	{#if selectedQuestion.qUrl}
		{#if selectedQuestion.qIsVideo && qUrl}
			<iframe
				title="Visualization of the question"
				src={qUrl}
				allowfullscreen
				allow="autoplay"
				style="width: 54rem; aspect-ratio: 16/9; border: none;"
			></iframe>
		{:else}
			<img
				src={qUrl}
				alt="Visualization of the question"
				style="max-width: 100%; max-height: 65vh;"
			/>
		{/if}
	{/if}
{:else}
	<span>{selectedQuestion.a}</span>
	{#if selectedQuestion.aUrl}
		{#if selectedQuestion.aIsVideo && aUrl}
			<iframe
				title="Visualization of the answer"
				src={aUrl}
				allowfullscreen
				allow="autoplay"
				style="width: 54rem; aspect-ratio: 16/9; border: none;"
			></iframe>
		{:else}
			<img
				src={aUrl}
				alt="Visualization of the answer"
				style="max-width: 100%; max-height: 65vh;"
			/>
		{/if}
	{/if}
{/if}
