<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		type: 'win' | 'tie' | 'loss';
	}

	let { game, type }: Props = $props();
</script>

<div class="input-area">
	{#if type === 'win'}
		<textarea
			id="win-input"
			class="game-input text-input"
			title="Win Text"
			autocomplete="off"
			placeholder="Win Text"
			bind:value={game.win}
		></textarea>
		<div class="url-input-container">
			<input
				id="win-media-input"
				class="game-input url-input"
				title="Win {game.winIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Win {game.winIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.winUrl}
			/>
			<Button
				type="button"
				className="url-btn win"
				title="Toggle Media Type"
				onclick={() => {
					game.winIsVideo = !game.winIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.winIsVideo ? 'videocam' : 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	{:else if type === 'tie'}
		<textarea
			id="tie-input"
			class="game-input text-input"
			title="Tie Text"
			autocomplete="off"
			placeholder="Tie Text"
			bind:value={game.tie}
		></textarea>
		<div class="url-input-container">
			<input
				id="tie-media-input"
				class="game-input url-input"
				title="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.tieUrl}
			/>
			<Button
				type="button"
				className="url-btn tie"
				title="Toggle Media Type"
				onclick={() => {
					game.tieIsVideo = !game.tieIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.tieIsVideo ? 'videocam' : 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	{:else if type === 'loss'}
		<textarea
			id="loss-input"
			class="game-input text-input"
			title="Loss Text"
			autocomplete="off"
			placeholder="Loss Text"
			bind:value={game.loss}
		></textarea>
		<div class="url-input-container">
			<input
				id="loss-media-input"
				class="game-input url-input"
				title="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.lossUrl}
			/>
			<Button
				type="button"
				className="url-btn loss"
				title="Toggle Media Type"
				onclick={() => {
					game.lossIsVideo = !game.lossIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.lossIsVideo ? 'videocam' : 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	{/if}
</div>
