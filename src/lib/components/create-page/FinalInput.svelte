<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import Input from '../Input.svelte';
	import NumberInput from '../NumberInput.svelte';

	interface Props {
		game: Game;
		type: 'question' | 'answer';
	}

	let { game, type }: Props = $props();

	let isQuestionCollapsed = $state(false);
	let isAnswerCollapsed = $state(false);
</script>

<div class="input-area">
	{#if type === 'question'}
		<div class="text-input-container" class:collapsed={isQuestionCollapsed}>
			<Input
				type="textarea"
				id="final-question-input"
				className="text-input"
				title="Final Question"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.q}
			/>
			<Button
				type="button"
				className="more-btn"
				title={isQuestionCollapsed ? 'Expand' : 'Collapse'}
				disabled={!game.settings.enableFinal}
				onclick={() => {
					isQuestionCollapsed = !isQuestionCollapsed;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{isQuestionCollapsed
							? 'expand-content'
							: 'collapse-content'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
		<div class="url-input-container">
			<Input
				type="text"
				id="final-question-media-input"
				className="url-input"
				title="Final Question {game.settings.finalQuestion.qIsVideo ? 'YT Video' : 'Image'} URL"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.qUrl}
			/>
			<Button
				type="button"
				className="url-btn"
				title="Toggle Media Type"
				disabled={!game.settings.enableFinal}
				onclick={() => {
					game.settings.finalQuestion.qIsVideo = !game.settings.finalQuestion.qIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.settings.finalQuestion.qIsVideo
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
		<div class="url-input-container video-options">
			<NumberInput
				id="final-question-video-start-input"
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.settings.finalQuestion.qIsVideo || !game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.qStart}
			/>
			<NumberInput
				id="final-question-video-end-input"
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.settings.finalQuestion.qIsVideo || !game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.qEnd}
			/>
			<div class="video-buttons-container">
				<Button
					type="button"
					className="url-btn"
					title={game.settings.finalQuestion.qMute ? 'Muted' : 'Unmuted'}
					disabled={!game.settings.finalQuestion.qIsVideo || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion.qMute = !game.settings.finalQuestion.qMute;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion.qMute
								? 'volume-off'
								: 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.settings.finalQuestion.qLoop ? 'Looping' : 'Not Looping'}
					disabled={!game.settings.finalQuestion.qIsVideo || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion.qLoop = !game.settings.finalQuestion.qLoop;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion.qLoop
								? 'repeat-on'
								: 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.settings.finalQuestion.qOnlySound ? 'Only Sound' : 'Video & Sound'}
					disabled={!game.settings.finalQuestion.qIsVideo || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion.qOnlySound = !game.settings.finalQuestion.qOnlySound;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion.qOnlySound
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			</div>
		</div>
	{:else if type === 'answer'}
		<div class="text-input-container" class:collapsed={isAnswerCollapsed}>
			<Input
				type="textarea"
				id="final-answer-input"
				className="text-input"
				title="Final Answer"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.a}
			/>
			<Button
				type="button"
				className="more-btn"
				title={isAnswerCollapsed ? 'Expand' : 'Collapse'}
				disabled={!game.settings.enableFinal}
				onclick={() => {
					isAnswerCollapsed = !isAnswerCollapsed;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{isAnswerCollapsed
							? 'expand-content'
							: 'collapse-content'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
		<div class="url-input-container">
			<Input
				type="text"
				id="final-answer-media-input"
				className="url-input"
				title="Final Answer {game.settings.finalQuestion.aIsVideo ? 'YT Video' : 'Image'} URL"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.aUrl}
			/>
			<Button
				type="button"
				className="url-btn"
				title="Toggle Media Type"
				disabled={!game.settings.enableFinal}
				onclick={() => {
					game.settings.finalQuestion.aIsVideo = !game.settings.finalQuestion.aIsVideo;
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.settings.finalQuestion.aIsVideo
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		</div>
		<div class="url-input-container video-options">
			<NumberInput
				id="final-answer-video-start-input"
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.settings.finalQuestion.aIsVideo || !game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.aStart}
			/>
			<NumberInput
				id="final-answer-video-end-input"
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.settings.finalQuestion.aIsVideo || !game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.aEnd}
			/>
			<div class="video-buttons-container">
				<Button
					type="button"
					className="url-btn"
					title={game.settings.finalQuestion.aMute ? 'Muted' : 'Unmuted'}
					disabled={!game.settings.finalQuestion.aIsVideo || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion.aMute = !game.settings.finalQuestion.aMute;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion.aMute
								? 'volume-off'
								: 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.settings.finalQuestion.aLoop ? 'Looping' : 'Not Looping'}
					disabled={!game.settings.finalQuestion.aIsVideo || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion.aLoop = !game.settings.finalQuestion.aLoop;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion.aLoop
								? 'repeat-on'
								: 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="url-btn"
					title={game.settings.finalQuestion.aOnlySound ? 'Only Sound' : 'Video & Sound'}
					disabled={!game.settings.finalQuestion.aIsVideo || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion.aOnlySound = !game.settings.finalQuestion.aOnlySound;
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion.aOnlySound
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
