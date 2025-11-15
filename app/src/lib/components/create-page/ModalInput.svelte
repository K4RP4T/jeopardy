<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		selectedQuestion: SelectedQuestion;
		type: 'question' | 'answer';
	}

	let { game, selectedQuestion, type }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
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
			bind:value={game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].q}
			onfocusout={autosave}
		></textarea>
		<div class="url-input-container">
			<input
				id="question-image-input"
				class="game-input url-input"
				title="Question {game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo
					? 'YT Video'
					: 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Question {game.categories[selectedQuestion.cId].questions[selectedQuestion.qId]
					.qIsVideo
					? 'YT Video'
					: 'Image'} URL"
				bind:value={game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].qUrl}
				onfocusout={autosave}
			/>
			<Button
				type="button"
				className="url-button"
				title="Toggle Media Type"
				onclick={() => {
					game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo =
						!game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo;
					autosave();
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.categories[selectedQuestion.cId].questions[
							selectedQuestion.qId
						].qIsVideo
							? 'videocam'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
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
			bind:value={game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].a}
			onfocusout={autosave}
		></textarea>
		<div class="url-input-container">
			<input
				id="answer-image-input"
				class="game-input url-input"
				title="Answer {game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo
					? 'YT Video'
					: 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Answer {game.categories[selectedQuestion.cId].questions[selectedQuestion.qId]
					.aIsVideo
					? 'YT Video'
					: 'Image'} URL"
				bind:value={game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].aUrl}
				onfocusout={autosave}
			/>
			<Button
				type="button"
				className="url-button"
				title="Toggle Media Type"
				onclick={() => {
					game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo =
						!game.categories[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo;
					autosave();
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.categories[selectedQuestion.cId].questions[
							selectedQuestion.qId
						].aIsVideo
							? 'videocam'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	</div>
{/if}
