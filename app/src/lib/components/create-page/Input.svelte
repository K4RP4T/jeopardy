<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		cId: number;
		qId: number;
		type: 'question' | 'answer';
	}

	let { game, cId, qId, type }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}
</script>

{#if type === 'question'}
	<div class="question">
		<textarea
			id="question-input-{cId}-{qId}"
			class="game-input question-input"
			title="Question"
			autocomplete="off"
			placeholder="Question"
			bind:value={game.categories[cId].questions[qId].q}
			onfocusout={autosave}
		></textarea>
		<div class="url-input-container">
			<input
				id="question-media-input-{cId}-{qId}"
				class="game-input url-input"
				title="Question {game.categories[cId].questions[qId].qIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Question {game.categories[cId].questions[qId].qIsVideo
					? 'YT Video'
					: 'Image'} URL"
				bind:value={game.categories[cId].questions[qId].qUrl}
				onfocusout={autosave}
			/>
			<Button
				type="button"
				className="url-button"
				title="Toggle Media Type"
				onclick={() => {
					game.categories[cId].questions[qId].qIsVideo =
						!game.categories[cId].questions[qId].qIsVideo;
					autosave();
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.categories[cId].questions[qId].qIsVideo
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
			id="answer-input-{cId}-{qId}"
			class="game-input answer-input"
			title="Answer"
			autocomplete="off"
			placeholder="Answer"
			bind:value={game.categories[cId].questions[qId].a}
			onfocusout={autosave}
		></textarea>
		<div class="url-input-container">
			<input
				id="answer-media-input-{cId}-{qId}"
				class="game-input url-input"
				title="Answer {game.categories[cId].questions[qId].aIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Answer {game.categories[cId].questions[qId].aIsVideo
					? 'YT Video'
					: 'Image'} URL"
				bind:value={game.categories[cId].questions[qId].aUrl}
				onfocusout={autosave}
			/>
			<Button
				type="button"
				className="url-button"
				title="Toggle Media Type"
				onclick={() => {
					game.categories[cId].questions[qId].aIsVideo =
						!game.categories[cId].questions[qId].aIsVideo;
					autosave();
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.categories[cId].questions[qId].aIsVideo
							? 'videocam'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	</div>
{/if}
