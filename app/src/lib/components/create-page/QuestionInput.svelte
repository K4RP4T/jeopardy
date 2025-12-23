<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import Input from '../Input.svelte';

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
		<Input
			type="textarea"
			id="question-input-{cId}-{qId}"
			className="text-input"
			title="Question"
			bind:value={game.categories[cId].questions[qId].q}
		/>
		<div class="url-input-container">
			<Input
				type="text"
				id="question-media-input-{cId}-{qId}"
				className="url-input"
				title="Question {game.categories[cId].questions[qId].qIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.categories[cId].questions[qId].qUrl}
			/>
			{#if game.categories[cId].questions[qId].qIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.categories[cId].questions[qId].qOnlySound ? 'Only Sound' : 'Video & Sound'}
					onclick={() => {
						game.categories[cId].questions[qId].qOnlySound = !game.categories[cId].questions[qId].qOnlySound;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId].qOnlySound
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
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
		<Input
			type="textarea"
			id="answer-input-{cId}-{qId}"
			className="text-input"
			title="Answer"
			bind:value={game.categories[cId].questions[qId].a}
		/>
		<div class="url-input-container">
			<Input
				type="text"
				id="answer-media-input-{cId}-{qId}"
				className="url-input"
				title="Answer {game.categories[cId].questions[qId].aIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.categories[cId].questions[qId].aUrl}
			/>
			{#if game.categories[cId].questions[qId].aIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.categories[cId].questions[qId].aOnlySound ? 'Only Sound' : 'Video & Sound'}
					onclick={() => {
						game.categories[cId].questions[qId].aOnlySound = !game.categories[cId].questions[qId].aOnlySound;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId].aOnlySound
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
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
