<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import Checkbox from '../Checkbox.svelte';
	import Input from '../Input.svelte';
	import NumberInput from '../NumberInput.svelte';
	import { MIN_TIMER_DURATION, MAX_TIMER_DURATION } from '$lib/utils/constants';

	interface Props {
		game: Game;
		cId: number;
		qId: number;
		type: 'question' | 'answer';
	}

	let { game, cId, qId, type }: Props = $props();

	let showQuestionMediaOptions = $state(false);
	let showQuestionTimerOptions = $state(false);
	let showAnswerMediaOptions = $state(false);
</script>

<div class="input-area">
	{#if type === 'question'}
		<div
			class="text-input-container"
			class:show-media-options={showQuestionMediaOptions}
			class:show-timer-options={showQuestionTimerOptions}
		>
			<Input
				type="textarea"
				id="question-input-{cId}-{qId}"
				className="text-input"
				title="Question"
				bind:value={game.categories[cId].questions[qId].q}
			/>
			<div class="text-input-options">
				<Button
					type="button"
					className="more-btn {showQuestionMediaOptions || showQuestionTimerOptions
						? 'first last'
						: 'hidden'}"
					title="Hide Options"
					onclick={() => {
						showQuestionMediaOptions = false;
						showQuestionTimerOptions = false;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:expand-all-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="more-btn {showQuestionMediaOptions || showQuestionTimerOptions
						? 'hidden'
						: 'first'}"
					title="Show Media Options"
					onclick={() => {
						showQuestionMediaOptions = true;
						showQuestionTimerOptions = false;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="more-btn {showQuestionMediaOptions || showQuestionTimerOptions
						? 'hidden'
						: 'last'}"
					title="Show Timer Options"
					onclick={() => {
						showQuestionMediaOptions = false;
						showQuestionTimerOptions = true;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:schedule-outline-rounded" width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			</div>
		</div>
		<div class="media-input-container">
			<Input
				type="text"
				id="question-media-input-{cId}-{qId}"
				className="media-input"
				title="Question {game.categories[cId].questions[qId].qIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.categories[cId].questions[qId].qUrl}
			/>
			<Button
				type="button"
				className="media-btn"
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
		<div class="media-input-container video-options">
			<NumberInput
				id="question-video-start-input-{cId}-{qId}"
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.categories[cId].questions[qId].qIsVideo}
				bind:value={game.categories[cId].questions[qId].qStart}
			/>
			<NumberInput
				id="question-video-end-input-{cId}-{qId}"
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.categories[cId].questions[qId].qIsVideo}
				bind:value={game.categories[cId].questions[qId].qEnd}
			/>
			<div class="video-buttons-container">
				<Button
					type="button"
					className="media-btn"
					title={game.categories[cId].questions[qId].qMute ? 'Muted' : 'Unmuted'}
					disabled={!game.categories[cId].questions[qId].qIsVideo}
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
					className="media-btn"
					title={game.categories[cId].questions[qId].qLoop ? 'Looping' : 'Not Looping'}
					disabled={!game.categories[cId].questions[qId].qIsVideo}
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
				<Button
					type="button"
					className="media-btn"
					title={game.categories[cId].questions[qId].qOnlySound ? 'Only Sound' : 'Video & Sound'}
					disabled={!game.categories[cId].questions[qId].qIsVideo}
					onclick={() => {
						game.categories[cId].questions[qId].qOnlySound =
							!game.categories[cId].questions[qId].qOnlySound;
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
			</div>
		</div>
		<div class="timer-input-container">
			<Checkbox
				id="timer-checkbox-{cId}-{qId}"
				className="timer-checkbox"
				title="Toggle Individual Question Timer"
				bind:checked={game.categories[cId].questions[qId].enableTimer}
				onchange={() => {
					if (game.categories[cId].questions[qId].enableTimer) {
						game.categories[cId].questions[qId].timerDuration = 60;
					} else {
						game.categories[cId].questions[qId].timerDuration = 0;
					}
				}}
			>
				{#snippet content()}Individual Question Timer{/snippet}
			</Checkbox>
			<NumberInput
				id="timer-input-{cId}-{qId}"
				className="timer-input"
				title="Timer Duration (s)"
				min={MIN_TIMER_DURATION}
				max={MAX_TIMER_DURATION}
				disabled={!game.categories[cId].questions[qId].enableTimer}
				bind:value={game.categories[cId].questions[qId].timerDuration}
			/>
		</div>
	{:else if type === 'answer'}
		<div class="text-input-container" class:show-media-options={showAnswerMediaOptions}>
			<Input
				type="textarea"
				id="answer-input-{cId}-{qId}"
				className="text-input"
				title="Answer"
				bind:value={game.categories[cId].questions[qId].a}
			/>
			<div class="text-input-options">
				<Button
					type="button"
					className="more-btn {showAnswerMediaOptions ? 'first last' : 'hidden'}"
					title="Hide Options"
					onclick={() => {
						showAnswerMediaOptions = false;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:expand-all-rounded" width="1.5rem"></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="more-btn {showAnswerMediaOptions ? 'hidden' : 'first last'}"
					title="Show Media Options"
					onclick={() => {
						showAnswerMediaOptions = true;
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
				id="answer-media-input-{cId}-{qId}"
				className="media-input"
				title="Answer {game.categories[cId].questions[qId].aIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.categories[cId].questions[qId].aUrl}
			/>
			<Button
				type="button"
				className="media-btn"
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
		<div class="media-input-container video-options">
			<NumberInput
				id="answer-video-start-input-{cId}-{qId}"
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.categories[cId].questions[qId].aIsVideo}
				bind:value={game.categories[cId].questions[qId].aStart}
			/>
			<NumberInput
				id="answer-video-end-input-{cId}-{qId}"
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.categories[cId].questions[qId].aIsVideo}
				bind:value={game.categories[cId].questions[qId].aEnd}
			/>
			<div class="video-buttons-container">
				<Button
					type="button"
					className="media-btn"
					title={game.categories[cId].questions[qId].aMute ? 'Muted' : 'Unmuted'}
					disabled={!game.categories[cId].questions[qId].aIsVideo}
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
					className="media-btn"
					title={game.categories[cId].questions[qId].aLoop ? 'Looping' : 'Not Looping'}
					disabled={!game.categories[cId].questions[qId].aIsVideo}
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
				<Button
					type="button"
					className="media-btn"
					title={game.categories[cId].questions[qId].aOnlySound ? 'Only Sound' : 'Video & Sound'}
					disabled={!game.categories[cId].questions[qId].aIsVideo}
					onclick={() => {
						game.categories[cId].questions[qId].aOnlySound =
							!game.categories[cId].questions[qId].aOnlySound;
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
			</div>
		</div>
	{/if}
</div>
