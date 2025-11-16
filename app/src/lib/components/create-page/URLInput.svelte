<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		type: 'win' | 'tie' | 'loss';
	}

	let { game, type }: Props = $props();
</script>

<div class="url-input-container">
	{#if type === 'win'}
		<input
			id="win-image-input"
			class="game-input url-input"
			title="Win {game.winIsVideo ? 'YT Video' : 'Image'} URL"
			type="text"
			autocomplete="off"
			placeholder="Win {game.winIsVideo ? 'YT Video' : 'Image'} URL"
			bind:value={game.winUrl}
		/>
		<Button
			type="button"
			className="url-button win"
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
	{:else if type === 'tie'}
		<input
			id="tie-image-input"
			class="game-input url-input"
			title="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
			type="text"
			autocomplete="off"
			placeholder="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
			bind:value={game.tieUrl}
		/>
		<Button
			type="button"
			className="url-button tie"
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
	{:else if type === 'loss'}
		<input
			id="loss-image-input"
			class="game-input url-input"
			title="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
			type="text"
			autocomplete="off"
			placeholder="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
			bind:value={game.lossUrl}
		/>
		<Button
			type="button"
			className="url-button loss"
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
	{/if}
</div>
