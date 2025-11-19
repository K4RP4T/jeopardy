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
</script>

<div class="input-area">
	{#if type === 'question'}
		<textarea
			id="question-input-{cId}-{qId}"
			class="game-input text-input"
			title="Question"
			autocomplete="off"
			placeholder="Question"
			bind:value={game.categories[cId].questions[qId].q}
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
			/>
			{#if game.categories[cId].questions[qId].qIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.categories[cId].questions[qId].qMute ? 'Muted' : 'Unmuted'}
					onclick={() => {
						game.categories[cId].questions[qId].qMute = !game.categories[cId].questions[qId].qMute;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId].qMute
								? 'volume-off'
								: 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.categories[cId].questions[qId].qLoop ? 'Looping' : 'Not Looping'}
					onclick={() => {
						game.categories[cId].questions[qId].qLoop = !game.categories[cId].questions[qId].qLoop;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId].qLoop
								? 'repeat-on'
								: 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{/if}
			<Button
				type="button"
				className="url-btn"
				title="Toggle Media Type"
				onclick={() => {
					game.categories[cId].questions[qId].qIsVideo =
						!game.categories[cId].questions[qId].qIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.categories[cId].questions[qId].qIsVideo
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	{:else if type === 'answer'}
		<textarea
			id="answer-input-{cId}-{qId}"
			class="game-input text-input"
			title="Answer"
			autocomplete="off"
			placeholder="Answer"
			bind:value={game.categories[cId].questions[qId].a}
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
			/>
			{#if game.categories[cId].questions[qId].aIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.categories[cId].questions[qId].aMute ? 'Muted' : 'Unmuted'}
					onclick={() => {
						game.categories[cId].questions[qId].aMute = !game.categories[cId].questions[qId].aMute;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId].aMute
								? 'volume-off'
								: 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.categories[cId].questions[qId].aLoop ? 'Looping' : 'Not Looping'}
					onclick={() => {
						game.categories[cId].questions[qId].aLoop = !game.categories[cId].questions[qId].aLoop;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId].aLoop
								? 'repeat-on'
								: 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{/if}
			<Button
				type="button"
				className="url-btn"
				title="Toggle Media Type"
				onclick={() => {
					game.categories[cId].questions[qId].aIsVideo =
						!game.categories[cId].questions[qId].aIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.categories[cId].questions[qId].aIsVideo
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	{/if}
</div>
