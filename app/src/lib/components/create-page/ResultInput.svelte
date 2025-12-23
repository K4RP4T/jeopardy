<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import Input from '../Input.svelte';

	interface Props {
		game: Game;
		type: 'win' | 'tie' | 'loss';
	}

	let { game, type }: Props = $props();
</script>

<div class="input-area result-area">
	{#if type === 'win'}
		<Input
			type="textarea"
			id="win-input"
			className="text-input"
			title="Win Text"
			bind:value={game.result.win}
		/>
		<div class="url-input-container">
			<Input
				type="text"
				id="win-media-input"
				className="url-input"
				title="Win {game.result.winIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.winUrl}
			/>
			{#if game.result.winIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.result.winOnlySound ? 'Only Sound' : 'Video & Sound'}
					onclick={() => {
						game.result.winOnlySound = !game.result.winOnlySound;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.winOnlySound
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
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
		<Input
			type="textarea"
			id="tie-input"
			className="text-input"
			title="Tie Text"
			bind:value={game.result.tie}
		/>
		<div class="url-input-container">
			<Input
				type="text"
				id="tie-media-input"
				className="url-input"
				title="Tie {game.result.tieIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.tieUrl}
			/>
			{#if game.result.tieIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.result.tieOnlySound ? 'Only Sound' : 'Video & Sound'}
					onclick={() => {
						game.result.tieOnlySound = !game.result.tieOnlySound;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.tieOnlySound
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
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
		<Input
			type="textarea"
			id="loss-input"
			className="text-input"
			title="Loss Text"
			bind:value={game.result.loss}
		/>
		<div class="url-input-container">
			<Input
				type="text"
				id="loss-media-input"
				className="url-input"
				title="Loss {game.result.lossIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.lossUrl}
			/>
			{#if game.result.lossIsVideo}
				<Button
					type="button"
					className="url-btn"
					title={game.result.lossOnlySound ? 'Only Sound' : 'Video & Sound'}
					onclick={() => {
						game.result.lossOnlySound = !game.result.lossOnlySound;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result.lossOnlySound
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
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
