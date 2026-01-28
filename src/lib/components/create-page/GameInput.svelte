<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';
	import Checkbox from '../Checkbox.svelte';
	import Input from '../Input.svelte';
	import NumberInput from '../NumberInput.svelte';
	import { MIN_TIMER_DURATION, MAX_TIMER_DURATION } from '$lib/utils/constants';

	type InputType = 'Question' | 'Answer' | 'Win' | 'Tie' | 'Loss';

	interface Props {
		game: Game;
		cId: number;
		qId: number;
		type: InputType;
		isFinal: boolean;
		isResult: boolean;
	}

	let { game, cId, qId, type, isFinal, isResult }: Props = $props();

	function getInputId() {
		if (isFinal) {
			return 'final-' + type.toLowerCase() + '-input';
		} else if (isResult) {
			return type.toLowerCase() + '-input';
		} else {
			return type.toLowerCase() + '-input-' + cId + '-' + qId;
		}
	}

	function getInputTitle() {
		if (isFinal) {
			return 'Final ' + type;
		} else if (isResult) {
			return type + ' Text';
		} else {
			return type;
		}
	}

	function getMediaInputTitle() {
		if (isFinal) {
			return `Final ${type} ${game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'] ? 'YT Video' : 'Image'} URL`;
		} else if (isResult) {
			return `${type} ${game.result[(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'] ? 'YT Video' : 'Image'} URL`;
		} else {
			return `${type} ${game.categories[cId].questions[qId][type === 'Question' ? 'qIsVideo' : 'aIsVideo'] ? 'YT Video' : 'Image'} URL`;
		}
	}

	let showMediaOptions = $state(false);
	let showTimerOptions = $state(false);
</script>

<div class="input-area">
	<div
		class="text-input-container"
		class:show-media-options={showMediaOptions}
		class:show-timer-options={showTimerOptions && type === 'Question'}
	>
		{#if isFinal}
			<Input
				type="textarea"
				id={getInputId()}
				className="text-input"
				title={getInputTitle()}
				label={true}
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion[type === 'Question' ? 'q' : 'a']}
			/>
		{:else if isResult}
			<Input
				type="textarea"
				id={getInputId()}
				className="text-input"
				title={getInputTitle()}
				label={true}
				bind:value={game.result[type.toLowerCase() as 'win' | 'tie' | 'loss']}
			/>
		{:else}
			<Input
				type="textarea"
				id={getInputId()}
				className="text-input"
				title={getInputTitle()}
				label={true}
				bind:value={game.categories[cId].questions[qId][type === 'Question' ? 'q' : 'a']}
			/>
		{/if}
		<div class="text-input-options">
			<Button
				type="button"
				className="more-btn {showMediaOptions || showTimerOptions ? 'first last' : 'hidden'}"
				title="Hide options"
				tooltip={true}
				tooltipPlacement="right"
				disabled={isFinal && !game.settings.enableFinal}
				onclick={() => {
					showMediaOptions = false;
					showTimerOptions = false;
				}}
			>
				{#snippet content()}
					<iconify-icon icon="material-symbols:expand-all-rounded" width="1.5rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button
				type="button"
				className="more-btn {showMediaOptions || showTimerOptions
					? 'hidden'
					: 'first' + (isResult || type === 'Answer' ? ' last' : '')}"
				title="Show media options"
				tooltip={true}
				tooltipPlacement="right"
				disabled={isFinal && !game.settings.enableFinal}
				onclick={() => {
					showMediaOptions = true;
					showTimerOptions = false;
				}}
			>
				{#snippet content()}
					<iconify-icon icon="material-symbols:link-2-rounded" width="1.5rem"></iconify-icon>
				{/snippet}
			</Button>
			{#if type === 'Question'}
				<Button
					type="button"
					className="more-btn {showMediaOptions || showTimerOptions ? 'hidden' : 'last'}"
					title="Show timer options"
					tooltip={true}
					tooltipPlacement="right"
					disabled={isFinal && !game.settings.enableFinal}
					onclick={() => {
						showMediaOptions = false;
						showTimerOptions = true;
					}}
				>
					{#snippet content()}
						<iconify-icon icon="material-symbols:schedule-outline-rounded" width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{/if}
		</div>
	</div>
	<div class="media-input-container">
		{#if isFinal}
			<Input
				type="text"
				id={getInputId() + '-media'}
				className="media-input"
				title={getMediaInputTitle()}
				label={true}
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalQuestion[type === 'Question' ? 'qUrl' : 'aUrl']}
			/>
			<Button
				type="button"
				className="media-btn"
				title={'Switch to ' +
					(game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo']
						? 'Image'
						: 'Video')}
				tooltip={true}
				tooltipPlacement="right"
				disabled={!game.settings.enableFinal}
				onclick={() => {
					game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'] =
						!game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'];
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.settings.finalQuestion[
							type === 'Question' ? 'qIsVideo' : 'aIsVideo'
						]
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		{:else if isResult}
			<Input
				type="text"
				id={getInputId() + '-media'}
				className="media-input"
				title={getMediaInputTitle()}
				label={true}
				bind:value={game.result[(type.toLowerCase() + 'Url') as 'winUrl' | 'tieUrl' | 'lossUrl']}
			/>
			<Button
				type="button"
				className="media-btn"
				title={'Switch to ' +
					(game.result[
						(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
					]
						? 'Image'
						: 'Video')}
				tooltip={true}
				tooltipPlacement="right"
				onclick={() => {
					game.result[
						(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
					] =
						!game.result[
							(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
						];
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.result[
							(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
						]
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		{:else}
			<Input
				type="text"
				id={getInputId() + '-media'}
				className="media-input"
				title={getMediaInputTitle()}
				label={true}
				bind:value={game.categories[cId].questions[qId][type === 'Question' ? 'qUrl' : 'aUrl']}
			/>
			<Button
				type="button"
				className="media-btn"
				title={'Switch to ' +
					(game.categories[cId].questions[qId][type === 'Question' ? 'qIsVideo' : 'aIsVideo']
						? 'Image'
						: 'Video')}
				tooltip={true}
				tooltipPlacement="right"
				onclick={() => {
					game.categories[cId].questions[qId][type === 'Question' ? 'qIsVideo' : 'aIsVideo'] =
						!game.categories[cId].questions[qId][type === 'Question' ? 'qIsVideo' : 'aIsVideo'];
				}}
			>
				{#snippet content()}
					<iconify-icon
						icon="material-symbols:{game.categories[cId].questions[qId][
							type === 'Question' ? 'qIsVideo' : 'aIsVideo'
						]
							? 'smart-display'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				{/snippet}
			</Button>
		{/if}
	</div>
	<div class="media-input-container video-options">
		{#if isFinal}
			<NumberInput
				id={getInputId() + '-video-start'}
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'] || !game.settings.enableFinal}
				bind:value={game.settings.finalQuestion[type === 'Question' ? 'qStart' : 'aStart']}
			/>
			<NumberInput
				id={getInputId() + '-video-end'}
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'] || !game.settings.enableFinal}
				bind:value={game.settings.finalQuestion[type === 'Question' ? 'qEnd' : 'aEnd']}
			/>
		{:else if isResult}
			<NumberInput
				id={getInputId() + '-video-start'}
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.result[
					(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
				]}
				bind:value={
					game.result[(type.toLowerCase() + 'Start') as 'winStart' | 'tieStart' | 'lossStart']
				}
			/>
			<NumberInput
				id={getInputId() + '-video-end'}
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.result[
					(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
				]}
				bind:value={game.result[(type.toLowerCase() + 'End') as 'winEnd' | 'tieEnd' | 'lossEnd']}
			/>
		{:else}
			<NumberInput
				id={getInputId() + '-video-start'}
				className="video-input"
				title="Start Time (s)"
				min={0}
				disabled={!game.categories[cId].questions[qId][
					type === 'Question' ? 'qIsVideo' : 'aIsVideo'
				]}
				bind:value={game.categories[cId].questions[qId][type === 'Question' ? 'qStart' : 'aStart']}
			/>
			<NumberInput
				id={getInputId() + '-video-end'}
				className="video-input"
				title="End Time (s)"
				min={0}
				disabled={!game.categories[cId].questions[qId][
					type === 'Question' ? 'qIsVideo' : 'aIsVideo'
				]}
				bind:value={game.categories[cId].questions[qId][type === 'Question' ? 'qEnd' : 'aEnd']}
			/>
		{/if}
		<div class="video-buttons-container">
			{#if isFinal}
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.settings.finalQuestion[type === 'Question' ? 'qMute' : 'aMute']
							? 'Unmuted'
							: 'Muted')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'] || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion[type === 'Question' ? 'qMute' : 'aMute'] =
							!game.settings.finalQuestion[type === 'Question' ? 'qMute' : 'aMute'];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion[
								type === 'Question' ? 'qMute' : 'aMute'
							]
								? 'volume-off'
								: 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.settings.finalQuestion[type === 'Question' ? 'qLoop' : 'aLoop']
							? 'Not Looping'
							: 'Looping')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'] || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion[type === 'Question' ? 'qLoop' : 'aLoop'] =
							!game.settings.finalQuestion[type === 'Question' ? 'qLoop' : 'aLoop'];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion[
								type === 'Question' ? 'qLoop' : 'aLoop'
							]
								? 'repeat-on'
								: 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.settings.finalQuestion[type === 'Question' ? 'qOnlySound' : 'aOnlySound']
							? 'Video & Sound'
							: 'Only Sound')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.settings.finalQuestion[type === 'Question' ? 'qIsVideo' : 'aIsVideo'] || !game.settings.enableFinal}
					onclick={() => {
						game.settings.finalQuestion[type === 'Question' ? 'qOnlySound' : 'aOnlySound'] =
							!game.settings.finalQuestion[type === 'Question' ? 'qOnlySound' : 'aOnlySound'];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.settings.finalQuestion[
								type === 'Question' ? 'qOnlySound' : 'aOnlySound'
							]
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{:else if isResult}
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.result[(type.toLowerCase() + 'Mute') as 'winMute' | 'tieMute' | 'lossMute']
							? 'Unmuted'
							: 'Muted')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.result[
						(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
					]}
					onclick={() => {
						game.result[(type.toLowerCase() + 'Mute') as 'winMute' | 'tieMute' | 'lossMute'] =
							!game.result[(type.toLowerCase() + 'Mute') as 'winMute' | 'tieMute' | 'lossMute'];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result[
								(type.toLowerCase() + 'Mute') as 'winMute' | 'tieMute' | 'lossMute'
							]
								? 'volume-off'
								: 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.result[(type.toLowerCase() + 'Loop') as 'winLoop' | 'tieLoop' | 'lossLoop']
							? 'Not Looping'
							: 'Looping')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.result[
						(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
					]}
					onclick={() => {
						game.result[(type.toLowerCase() + 'Loop') as 'winLoop' | 'tieLoop' | 'lossLoop'] =
							!game.result[(type.toLowerCase() + 'Loop') as 'winLoop' | 'tieLoop' | 'lossLoop'];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result[
								(type.toLowerCase() + 'Loop') as 'winLoop' | 'tieLoop' | 'lossLoop'
							]
								? 'repeat-on'
								: 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.result[
							(type.toLowerCase() + 'OnlySound') as
								| 'winOnlySound'
								| 'tieOnlySound'
								| 'lossOnlySound'
						]
							? 'Video & Sound'
							: 'Only Sound')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.result[
						(type.toLowerCase() + 'IsVideo') as 'winIsVideo' | 'tieIsVideo' | 'lossIsVideo'
					]}
					onclick={() => {
						game.result[
							(type.toLowerCase() + 'OnlySound') as
								| 'winOnlySound'
								| 'tieOnlySound'
								| 'lossOnlySound'
						] =
							!game.result[
								(type.toLowerCase() + 'OnlySound') as
									| 'winOnlySound'
									| 'tieOnlySound'
									| 'lossOnlySound'
							];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.result[
								(type.toLowerCase() + 'OnlySound') as
									| 'winOnlySound'
									| 'tieOnlySound'
									| 'lossOnlySound'
							]
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{:else}
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.categories[cId].questions[qId][type === 'Question' ? 'qMute' : 'aMute']
							? 'Unmuted'
							: 'Muted')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.categories[cId].questions[qId][
						type === 'Question' ? 'qIsVideo' : 'aIsVideo'
					]}
					onclick={() => {
						game.categories[cId].questions[qId][type === 'Question' ? 'qMute' : 'aMute'] =
							!game.categories[cId].questions[qId][type === 'Question' ? 'qMute' : 'aMute'];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId][
								type === 'Question' ? 'qMute' : 'aMute'
							]
								? 'volume-off'
								: 'volume-up'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.categories[cId].questions[qId][type === 'Question' ? 'qLoop' : 'aLoop']
							? 'Not Looping'
							: 'Looping')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.categories[cId].questions[qId][
						type === 'Question' ? 'qIsVideo' : 'aIsVideo'
					]}
					onclick={() => {
						game.categories[cId].questions[qId][type === 'Question' ? 'qLoop' : 'aLoop'] =
							!game.categories[cId].questions[qId][type === 'Question' ? 'qLoop' : 'aLoop'];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId][
								type === 'Question' ? 'qLoop' : 'aLoop'
							]
								? 'repeat-on'
								: 'repeat'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
				<Button
					type="button"
					className="media-btn"
					title={'Switch to ' +
						(game.categories[cId].questions[qId][type === 'Question' ? 'qOnlySound' : 'aOnlySound']
							? 'Video & Sound'
							: 'Only Sound')}
					tooltip={true}
					tooltipPlacement="bottom"
					disabled={!game.categories[cId].questions[qId][
						type === 'Question' ? 'qIsVideo' : 'aIsVideo'
					]}
					onclick={() => {
						game.categories[cId].questions[qId][type === 'Question' ? 'qOnlySound' : 'aOnlySound'] =
							!game.categories[cId].questions[qId][
								type === 'Question' ? 'qOnlySound' : 'aOnlySound'
							];
					}}
				>
					{#snippet content()}
						<iconify-icon
							icon="material-symbols:{game.categories[cId].questions[qId][
								type === 'Question' ? 'qOnlySound' : 'aOnlySound'
							]
								? 'music-video'
								: 'hangout-video'}-rounded"
							width="1.5rem"
						></iconify-icon>
					{/snippet}
				</Button>
			{/if}
		</div>
	</div>
	{#if type === 'Question'}
		<div class="timer-input-container">
			{#if isFinal}
				<Checkbox
					id={getInputId() + '-timer-checkbox'}
					className="timer-checkbox"
					title="Toggle an individual timer for this question"
					tooltip={true}
					disabled={!game.settings.enableFinal}
					bind:checked={game.settings.finalQuestion.enableTimer}
				>
					{#snippet content()}Individual Question Timer{/snippet}
				</Checkbox>
				<NumberInput
					id={getInputId() + '-timer-input'}
					className="timer-input"
					title="Timer Duration (s)"
					min={MIN_TIMER_DURATION}
					max={MAX_TIMER_DURATION}
					disabled={!game.settings.finalQuestion.enableTimer || !game.settings.enableFinal}
					bind:value={game.settings.finalQuestion.timerDuration}
				/>
			{:else}
				<Checkbox
					id={getInputId() + '-timer-checkbox'}
					className="timer-checkbox"
					title="Toggle an individual timer for this question"
					tooltip={true}
					bind:checked={game.categories[cId].questions[qId].enableTimer}
				>
					{#snippet content()}Individual Question Timer{/snippet}
				</Checkbox>
				<NumberInput
					id={getInputId() + '-timer-input'}
					className="timer-input"
					title="Timer Duration (s)"
					min={MIN_TIMER_DURATION}
					max={MAX_TIMER_DURATION}
					disabled={!game.categories[cId].questions[qId].enableTimer}
					bind:value={game.categories[cId].questions[qId].timerDuration}
				/>
			{/if}
		</div>
	{/if}
</div>
