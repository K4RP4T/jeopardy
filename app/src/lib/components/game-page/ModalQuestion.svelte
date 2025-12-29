<script lang="ts">
	import { type SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import embedUrl from '$lib/utils/embedUrl';
	import Player from './Player.svelte';

	interface Props {
		selectedQuestion: SelectedQuestion;
	}

	let { selectedQuestion }: Props = $props();

	const qUrl = selectedQuestion.qIsVideo
		? embedUrl(
				selectedQuestion.qUrl,
				selectedQuestion.qMute,
				selectedQuestion.qLoop,
				selectedQuestion.qStart
			)
		: selectedQuestion.qUrl;
	const aUrl = selectedQuestion.aIsVideo
		? embedUrl(
				selectedQuestion.aUrl,
				selectedQuestion.aMute,
				selectedQuestion.aLoop,
				selectedQuestion.aStart
			)
		: selectedQuestion.aUrl;
</script>

{#if selectedQuestion.solved === 0}
	<span class="modal__text">{selectedQuestion.q}</span>
	{#if selectedQuestion.qUrl}
		{#if selectedQuestion.qIsVideo && qUrl}
			<div class="modal__video">
				<Player
					className="question-player"
					title="Question video"
					url={qUrl}
					onlySound={selectedQuestion.qOnlySound}
					loop={selectedQuestion.qLoop}
					start={selectedQuestion.qStart}
					end={selectedQuestion.qEnd}
				/>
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
				<Player
					className="answer-player"
					title="Answer video"
					url={aUrl}
					onlySound={selectedQuestion.aOnlySound}
					loop={selectedQuestion.aLoop}
					start={selectedQuestion.aStart}
					end={selectedQuestion.aEnd}
				/>
			</div>
		{:else}
			<div class="modal__image">
				<img src={aUrl} alt="Answer img" />
			</div>
		{/if}
	{/if}
{/if}
