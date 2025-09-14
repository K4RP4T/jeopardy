<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';

	interface Props {
		game: Game;
		selectedQuestion: SelectedQuestion;
		type: 'question' | 'answer';
	}

	let {
		game = $bindable<Game>(),
		selectedQuestion = $bindable<SelectedQuestion>(),
		type
	}: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game));
	}
</script>

{#if type === 'question'}
	<div class="question">
		<textarea
			id="question-input"
			class="game-input question-input"
			title="Question"
			autocomplete="off"
			placeholder="Question"
			bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].q}
			onfocusout={() => {
				autosave();
			}}
		></textarea>
		<div class="url-input-container">
			<input
				id="question-image-input"
				class="game-input url-input"
				title="Question {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo
					? 'YT Video'
					: 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Question {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId]
					.qIsVideo
					? 'YT Video'
					: 'Image'} URL"
				bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].qUrl}
				onfocusout={() => {
					autosave();
				}}
			/>
			<button
				class="url-button"
				title="Toggle Media Type"
				aria-label="Toggle Media Type"
				onclick={() => {
					game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo =
						!game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo;
					autosave();
				}}
				><iconify-icon
					icon="material-symbols:{game.columns[selectedQuestion.cId].questions[selectedQuestion.qId]
						.qIsVideo
						? 'videocam'
						: 'imagesmode'}-rounded"
					width="1.5rem"
				></iconify-icon>
			</button>
		</div>
	</div>
{:else if type === 'answer'}
	<div class="answer">
		<textarea
			id="answer-input"
			class="game-input answer-input"
			title="Answer"
			autocomplete="off"
			placeholder="Answer"
			bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].a}
			onfocusout={() => {
				autosave();
			}}
		></textarea>
		<div class="url-input-container">
			<input
				id="answer-image-input"
				class="game-input url-input"
				title="Answer {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo
					? 'YT Video'
					: 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Answer {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId]
					.aIsVideo
					? 'YT Video'
					: 'Image'} URL"
				bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aUrl}
				onfocusout={() => {
					autosave();
				}}
			/>
			<button
				class="url-button"
				title="Toggle Media Type"
				aria-label="Toggle Media Type"
				onclick={() => {
					game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo =
						!game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo;
					autosave();
				}}
				><iconify-icon
					icon="material-symbols:{game.columns[selectedQuestion.cId].questions[selectedQuestion.qId]
						.aIsVideo
						? 'videocam'
						: 'imagesmode'}-rounded"
					width="1.5rem"
				></iconify-icon>
			</button>
		</div>
	</div>
{/if}

<style>
	.question,
	.answer {
		display: flex;
		flex-direction: column;
		width: 100%;
		border-radius: 0.5rem;
		background-color: var(--background-dark);
	}

	.question-input,
	.answer-input {
		border-radius: 0.5rem 0.5rem 0 0;
		height: 8rem;
	}

	#question-image-input,
	#answer-image-input {
		border-radius: 0 0 0 0.5rem;
	}

	.question .url-button,
	.answer .url-button {
		border-radius: 0 0 0.5rem 0;
	}
</style>
