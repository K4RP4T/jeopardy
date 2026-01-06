<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import Checkbox from '../Checkbox.svelte';
	import Input from '../Input.svelte';
	import NumberInput from '../NumberInput.svelte';
	import { MAX_TIMER_DURATION, MIN_TIMER_DURATION } from '$lib/utils/constants';

	interface Props {
		game: Game;
		type: 'question' | 'answer';
	}

	let { game, type }: Props = $props();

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
				id="final-question-input"
				className="text-input"
				title="Final Question"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.q}
			/>
			<div class="text-input-options">
				<Button
					type="button"
					className="more-btn {showQuestionMediaOptions || showQuestionTimerOptions
						? 'first last'
						: 'hidden'}"
					title="Hide Options"
					disabled={!game.settings.enableFinal}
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
					disabled={!game.settings.enableFinal}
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
					disabled={!game.settings.enableFinal}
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
				id="final-question-media-input"
				className="media-input"
				title="Final Question {game.settings.finalQuestion.qIsVideo ? 'YT Video' : 'Image'} URL"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.qUrl}
			/>
			<Button
				type="button"
				className="media-btn"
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
		<div class="media-input-container video-options">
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
					className="media-btn"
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
					className="media-btn"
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
					className="media-btn"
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
		<div class="timer-input-container">
			<Checkbox
				id="final-timer-checkbox"
				className="timer-checkbox"
				title="Toggle Individual Question Timer"
				bind:checked={game.settings.finalQuestion.enableTimer}
			>
				{#snippet content()}Individual Question Timer{/snippet}
			</Checkbox>
			<NumberInput
				id="final-timer-input"
				className="timer-input"
				title="Timer Duration (s)"
				min={MIN_TIMER_DURATION}
				max={MAX_TIMER_DURATION}
				disabled={!game.settings.finalQuestion.enableTimer}
				bind:value={game.settings.finalQuestion.timerDuration}
			/>
		</div>
	{:else if type === 'answer'}
		<div class="text-input-container" class:show-media-options={showAnswerMediaOptions}>
			<Input
				type="textarea"
				id="final-answer-input"
				className="text-input"
				title="Final Answer"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.a}
			/>
			<div class="text-input-options">
				<Button
					type="button"
					className="more-btn {showAnswerMediaOptions ? 'first last' : 'hidden'}"
					title="Hide Options"
					disabled={!game.settings.enableFinal}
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
					disabled={!game.settings.enableFinal}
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
				id="final-answer-media-input"
				className="media-input"
				title="Final Answer {game.settings.finalQuestion.aIsVideo ? 'YT Video' : 'Image'} URL"
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion.aUrl}
			/>
			<Button
				type="button"
				className="media-btn"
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
		<div class="media-input-container video-options">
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
					className="media-btn"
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
					className="media-btn"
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
					className="media-btn"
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
