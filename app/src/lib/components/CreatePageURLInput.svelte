<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';

	interface Props {
		game: Game;
		type: 'win' | 'tie' | 'loss';
	}

	let { game = $bindable<Game>(), type }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game));
	}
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
			onfocusout={() => {
				autosave();
			}}
		/>
		<button
			class="url-button win"
			title="Toggle Media Type"
			aria-label="Toggle Media Type"
			onclick={() => {
				game.winIsVideo = !game.winIsVideo;
				autosave();
			}}
			><iconify-icon
				icon="material-symbols:{game.winIsVideo ? 'videocam' : 'imagesmode'}-rounded"
				width="1.5rem"
			></iconify-icon>
		</button>
	{:else if type === 'tie'}
		<input
			id="tie-image-input"
			class="game-input url-input"
			title="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
			type="text"
			autocomplete="off"
			placeholder="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
			bind:value={game.tieUrl}
			onfocusout={() => {
				autosave();
			}}
		/>
		<button
			class="url-button tie"
			title="Toggle Media Type"
			aria-label="Toggle Media Type"
			onclick={() => {
				game.tieIsVideo = !game.tieIsVideo;
				autosave();
			}}
			><iconify-icon
				icon="material-symbols:{game.tieIsVideo ? 'videocam' : 'imagesmode'}-rounded"
				width="1.5rem"
			></iconify-icon>
		</button>
	{:else if type === 'loss'}
		<input
			id="loss-image-input"
			class="game-input url-input"
			title="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
			type="text"
			autocomplete="off"
			placeholder="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
			bind:value={game.lossUrl}
			onfocusout={() => {
				autosave();
			}}
		/>
		<button
			class="url-button loss"
			title="Toggle Media Type"
			aria-label="Toggle Media Type"
			onclick={() => {
				game.lossIsVideo = !game.lossIsVideo;
				autosave();
			}}
			><iconify-icon
				icon="material-symbols:{game.lossIsVideo ? 'videocam' : 'imagesmode'}-rounded"
				width="1.5rem"
			></iconify-icon>
		</button>
	{/if}
</div>

<style>
	.url-button.win {
		border-radius: 0 0.5rem 0 0;
	}

	.url-button.tie {
		border-radius: 0;
	}

	.url-button.loss {
		border-radius: 0 0 0.5rem 0;
	}

	#win-image-input {
		border-radius: 0.5rem 0 0 0;
	}

	#loss-image-input {
		border-radius: 0 0 0 0.5rem;
	}
</style>
