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
			bind:value={game.result.win}
		></textarea>
		<div class="url-input-container">
			<input
				id="win-media-input"
				class="game-input url-input"
				title="Win {game.result.winIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Win {game.result.winIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.winUrl}
			/>
			{#if game.result.winIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.result.winMute ? 'Muted' : 'Unmuted'}
					onclick={() => {
						game.result.winMute = !game.result.winMute;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.winMute ? 'volume-off' : 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.result.winLoop ? 'Looping' : 'Not Looping'}
					onclick={() => {
						game.result.winLoop = !game.result.winLoop;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.winLoop ? 'repeat-on' : 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{/if}
			<Button
				type="button"
				className="url-btn win"
				title="Toggle Media Type"
				onclick={() => {
					game.result.winIsVideo = !game.result.winIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.result.winIsVideo
							? 'smart-display'
							: 'imagesmode'}-rounded"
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
			bind:value={game.result.tie}
		></textarea>
		<div class="url-input-container">
			<input
				id="tie-media-input"
				class="game-input url-input"
				title="Tie {game.result.tieIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Tie {game.result.tieIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.tieUrl}
			/>
			{#if game.result.tieIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.result.tieMute ? 'Muted' : 'Unmuted'}
					onclick={() => {
						game.result.tieMute = !game.result.tieMute;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.tieMute ? 'volume-off' : 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.result.tieLoop ? 'Looping' : 'Not Looping'}
					onclick={() => {
						game.result.tieLoop = !game.result.tieLoop;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.tieLoop ? 'repeat-on' : 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{/if}
			<Button
				type="button"
				className="url-btn tie"
				title="Toggle Media Type"
				onclick={() => {
					game.result.tieIsVideo = !game.result.tieIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.result.tieIsVideo
							? 'smart-display'
							: 'imagesmode'}-rounded"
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
			bind:value={game.result.loss}
		></textarea>
		<div class="url-input-container">
			<input
				id="loss-media-input"
				class="game-input url-input"
				title="Loss {game.result.lossIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Loss {game.result.lossIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.lossUrl}
			/>
			{#if game.result.lossIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.result.lossMute ? 'Muted' : 'Unmuted'}
					onclick={() => {
						game.result.lossMute = !game.result.lossMute;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.lossMute ? 'volume-off' : 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.result.lossLoop ? 'Looping' : 'Not Looping'}
					onclick={() => {
						game.result.lossLoop = !game.result.lossLoop;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.lossLoop ? 'repeat-on' : 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{/if}
			<Button
				type="button"
				className="url-btn loss"
				title="Toggle Media Type"
				onclick={() => {
					game.result.lossIsVideo = !game.result.lossIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.result.lossIsVideo
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
	{/if}
</div>
