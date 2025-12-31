<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import Input from '../Input.svelte';
	import NumberInput from '../NumberInput.svelte';

	interface Props {
		game: Game;
		type: 'win' | 'tie' | 'loss';
	}

	let { game, type }: Props = $props();

	let showWinMediaOptions = $state(false);
	let showTieMediaOptions = $state(false);
	let showLossMediaOptions = $state(false);
</script>

<div class="input-area">
	{#if type === 'win'}
		<div class="text-input-container" class:show-media-options={showWinMediaOptions}>
			<Input
				type="textarea"
				id="win-input"
				className="text-input"
				title="Win Text"
				bind:value={game.result.win}
			/>
			<div class="text-input-options">
				<Button
					type="button"
					className="more-btn {showWinMediaOptions ? 'first last' : 'hidden'}"
					title="Hide Options"
					onclick={() => {
						showWinMediaOptions = false;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:expand-all-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="more-btn {showWinMediaOptions ? 'hidden' : 'first last'}"
					title="Show Media Options"
					onclick={() => {
						showWinMediaOptions = true;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
			</div>
		</div>
		<div class="media-input-container">
			<Input
				type="text"
				id="win-media-input"
				className="media-input"
				title="Win {game.result.winIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.winUrl}
			/>
			<Button
				type="button"
				className="media-btn win"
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
		<div class="media-input-container video-options">
			<NumberInput
				id="win-video-start-input"
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.result.winIsVideo}
				bind:value={game.result.winStart}
			/>
			<NumberInput
				id="win-video-end-input"
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.result.winIsVideo}
				bind:value={game.result.winEnd}
			/>
			<div class="video-buttons-container">
				<Button
					type="button"
					className="media-btn"
					title={game.result.winMute ? 'Muted' : 'Unmuted'}
					disabled={!game.result.winIsVideo}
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
					className="media-btn"
					title={game.result.winLoop ? 'Looping' : 'Not Looping'}
					disabled={!game.result.winIsVideo}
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
				<Button
					type="button"
					className="media-btn"
					title={game.result.winOnlySound ? 'Only Sound' : 'Video & Sound'}
					disabled={!game.result.winIsVideo}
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
			</div>
		</div>
	{:else if type === 'tie'}
		<div class="text-input-container" class:show-media-options={showTieMediaOptions}>
			<Input
				type="textarea"
				id="tie-input"
				className="text-input"
				title="Tie Text"
				bind:value={game.result.tie}
			/>
			<div class="text-input-options">
				<Button
					type="button"
					className="more-btn {showTieMediaOptions ? 'first last' : 'hidden'}"
					title="Hide Options"
					onclick={() => {
						showTieMediaOptions = false;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:expand-all-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="more-btn {showTieMediaOptions ? 'hidden' : 'first last'}"
					title="Show Media Options"
					onclick={() => {
						showTieMediaOptions = true;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
			</div>
		</div>
		<div class="media-input-container">
			<Input
				type="text"
				id="tie-media-input"
				className="media-input"
				title="Tie {game.result.tieIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.tieUrl}
			/>
			<Button
				type="button"
				className="media-btn tie"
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
		<div class="media-input-container video-options">
			<NumberInput
				id="tie-video-start-input"
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.result.tieIsVideo}
				bind:value={game.result.tieStart}
			/>
			<NumberInput
				id="tie-video-end-input"
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.result.tieIsVideo}
				bind:value={game.result.tieEnd}
			/>
			<div class="video-buttons-container">
				<Button
					type="button"
					className="media-btn"
					title={game.result.tieMute ? 'Muted' : 'Unmuted'}
					disabled={!game.result.tieIsVideo}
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
					className="media-btn"
					title={game.result.tieLoop ? 'Looping' : 'Not Looping'}
					disabled={!game.result.tieIsVideo}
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
				<Button
					type="button"
					className="media-btn"
					title={game.result.tieOnlySound ? 'Only Sound' : 'Video & Sound'}
					disabled={!game.result.tieIsVideo}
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
			</div>
		</div>
	{:else if type === 'loss'}
		<div class="text-input-container" class:show-media-options={showLossMediaOptions}>
			<Input
				type="textarea"
				id="loss-input"
				className="text-input"
				title="Loss Text"
				bind:value={game.result.loss}
			/>
			<div class="text-input-options">
				<Button
					type="button"
					className="more-btn {showLossMediaOptions ? 'first last' : 'hidden'}"
					title="Hide Options"
					onclick={() => {
						showLossMediaOptions = false;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:expand-all-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="more-btn {showLossMediaOptions ? 'hidden' : 'first last'}"
					title="Show Media Options"
					onclick={() => {
						showLossMediaOptions = true;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
			</div>
		</div>
		<div class="media-input-container">
			<Input
				type="text"
				id="loss-media-input"
				className="media-input"
				title="Loss {game.result.lossIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.result.lossUrl}
			/>
			<Button
				type="button"
				className="media-btn loss"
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
		<div class="media-input-container video-options">
			<NumberInput
				id="loss-video-start-input"
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.result.lossIsVideo}
				bind:value={game.result.lossStart}
			/>
			<NumberInput
				id="loss-video-end-input"
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.result.lossIsVideo}
				bind:value={game.result.lossEnd}
			/>
			<div class="video-buttons-container">
				<Button
					type="button"
					className="media-btn"
					title={game.result.lossMute ? 'Muted' : 'Unmuted'}
					disabled={!game.result.lossIsVideo}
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
					className="media-btn"
					title={game.result.lossLoop ? 'Looping' : 'Not Looping'}
					disabled={!game.result.lossIsVideo}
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
				<Button
					type="button"
					className="media-btn"
					title={game.result.lossOnlySound ? 'Only Sound' : 'Video & Sound'}
					disabled={!game.result.lossIsVideo}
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
			</div>
		</div>
	{/if}
</div>
