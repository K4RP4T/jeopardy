<script lang="ts">
	import { type SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import embedUrl from '$lib/utils/embedUrl';
	import Player from './Player.svelte';

	interface Props {
		selectedQuestion: SelectedQuestion;
	}

	let { selectedQuestion }: Props = $props();

	const qUrl = selectedQuestion.qIsVideo
		? embedUrl(selectedQuestion.qUrl, selectedQuestion.qMute, selectedQuestion.qLoop)
		: selectedQuestion.qUrl;
	const aUrl = selectedQuestion.aIsVideo
		? embedUrl(selectedQuestion.aUrl, selectedQuestion.aMute, selectedQuestion.aLoop)
		: selectedQuestion.aUrl;
</script>

{#if selectedQuestion.solved === 0}
	<span class="modal__text">{selectedQuestion.q}</span>
	{#if selectedQuestion.qUrl}
		{#if selectedQuestion.qIsVideo && qUrl}
			<div class="modal__video">
				<iframe
					id="question-player"
					src={qUrl}
					title="Question video"
					allowfullscreen
					allow="autoplay"
					style={selectedQuestion.qOnlySound ? 'width: 0; height: 0;' : ''}
				></iframe>
				{#if selectedQuestion.qOnlySound}
					<Player className="question-player" />
				{/if}
			</div>
		{:else}
			<div class="modal__image">
				<img src={qUrl} alt="Question img" />
			</div>
		{/if}
	{/if}
{:else}
	<span class="modal__text">{selectedQuestion.a}</span>
	{#if selectedQuestion.aUrl}
		{#if selectedQuestion.aIsVideo && aUrl}
			<div class="modal__video">
				<iframe
					id="answer-player"
					src={aUrl}
					title="Answer video"
					allowfullscreen
					allow="autoplay"
					style={selectedQuestion.aOnlySound ? 'width: 0; height: 0;' : ''}
				></iframe>
				{#if selectedQuestion.aOnlySound}
					<Player className="answer-player" />
				{/if}
			</div>
		{:else}
			<div class="modal__image">
				<img src={aUrl} alt="Answer img" />
			</div>
		{/if}
	{/if}
{/if}
