<script lang="ts">
	import Checkbox from '$lib/components/Checkbox.svelte';
	import Input from '$lib/components/Input.svelte';
	import NumberInput from '$lib/components/NumberInput.svelte';
	import GameInput from './GameInput.svelte';
	import type { Game } from '$lib/classes/game.svelte';
	import { MIN_TIMER_DURATION, MAX_TIMER_DURATION, MAX_INPUT_LENGTH } from '$lib/utils/constants';
	import Button from '../Button.svelte';
	import previewQuestion from '$lib/utils/previewQuestion';
	import type { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';

	interface Props {
		game: Game;
		isSettingsModalHidden: boolean;
		isQuestionModalHidden: boolean;
		selectedQuestion: SelectedQuestion;
	}

	let {
		game,
		isSettingsModalHidden = $bindable<boolean>(),
		isQuestionModalHidden = $bindable<boolean>(),
		selectedQuestion
	}: Props = $props();
</script>

<div class="settings">
	<div class="settings__row">
		<Input
			type="text"
			id="author-input"
			className="settings__input"
			title="Author Name"
			label={true}
			maxlength={MAX_INPUT_LENGTH}
			bind:value={game.settings.author}
		/>
		<Input
			type="text"
			id="logo-input"
			className="settings__input"
			title="Logo Image URL"
			label={true}
			bind:value={game.settings.logo}
		/>
	</div>
	<div class="settings__row">
		<div class="settings__column">
			<Checkbox
				id="final-checkbox"
				className="settings__checkbox"
				title="Final Jeopardy is the last question of the game.<br>It has a unique category, and its value equals the player's current score.<br>The player can choose to go all in or decline to answer."
				tooltip={true}
				bind:checked={game.settings.enableFinal}
			>
				{#snippet content()}Final Jeopardy{/snippet}
			</Checkbox>
		</div>
		<div class="input__wrapper">
			<Input
				type="text"
				id="final-category-input"
				className="settings__input"
				title="Final Category"
				label={true}
				maxlength={MAX_INPUT_LENGTH}
				disabled={!game.settings.enableFinal}
				bind:value={game.settings.finalCategory}
			/>
			<Button
				type="button"
				className="preview-btn"
				title="Preview final question"
				tooltip={true}
				tooltipPlacement="right"
				disabled={!game.settings.enableFinal}
				onclick={() => {
					isSettingsModalHidden = true;
					previewQuestion(game, -1, -1, true, selectedQuestion);
					isQuestionModalHidden = false;
				}}
			>
				{#snippet content()}
					<iconify-icon icon="material-symbols:search-rounded" width="1.5rem"></iconify-icon>
				{/snippet}
			</Button>
		</div>
	</div>
	<div class="settings__row">
		<GameInput {game} cId={-1} qId={-1} type="Question" isFinal={true} isResult={false} />
		<GameInput {game} cId={-1} qId={-1} type="Answer" isFinal={true} isResult={false} />
	</div>
	<div class="settings__row">
		<div class="settings__column">
			<Checkbox
				id="score-checkbox"
				className="settings__checkbox"
				title="Toggle the ability to modify player score during the game"
				tooltip={true}
				bind:checked={game.settings.enableScoreModification}
			>
				{#snippet content()}Score Modification{/snippet}
			</Checkbox>
			<Checkbox
				id="hints-checkbox"
				className="settings__checkbox"
				title="Feature not yet implemented"
				tooltip={true}
				bind:checked={game.settings.enableHints}
				disabled={true}
			>
				{#snippet content()}Hints{/snippet}
			</Checkbox>
			<Checkbox
				id="reveal-hints-checkbox"
				className="settings__checkbox"
				title="Feature not yet implemented"
				tooltip={true}
				bind:checked={game.settings.revealHints}
				disabled={!game.settings.enableHints}
			>
				{#snippet content()}Show Hint Icons{/snippet}
			</Checkbox>
		</div>
		<div class="settings__column">
			<Checkbox
				id="double-checkbox"
				className="settings__checkbox"
				title="Toggle randomly chosen questions with double the value"
				tooltip={true}
				bind:checked={game.settings.enableDouble}
			>
				{#snippet content()}Double Jeopardy{/snippet}
			</Checkbox>
			<NumberInput
				id="double-input"
				className="settings__input"
				title="Doubles Count"
				min={0}
				max={Math.max(game.categories.length * 5, 0)}
				disabled={!game.settings.enableDouble}
				bind:value={game.settings.doubleCount}
			/>
			<Checkbox
				id="reveal-double-checkbox"
				className="settings__checkbox"
				title="Reveal Double Jeopardy questions before they are answered"
				tooltip={true}
				bind:checked={game.settings.revealDouble}
				disabled={!game.settings.enableDouble}
			>
				{#snippet content()}Show Double Jeopardy{/snippet}
			</Checkbox>
		</div>
		<div class="settings__column">
			<Checkbox
				id="timer-checkbox"
				className="settings__checkbox"
				title="Toggle a global timer for each question"
				tooltip={true}
				bind:checked={game.settings.enableTimer}
			>
				{#snippet content()}Global Question Timer{/snippet}
			</Checkbox>
			<NumberInput
				id="timer-input"
				className="settings__input"
				title="Timer Duration (s)"
				min={MIN_TIMER_DURATION}
				max={MAX_TIMER_DURATION}
				disabled={!game.settings.enableTimer}
				bind:value={game.settings.timerDuration}
			/>
			<Checkbox
				id="reveal-timer-checkbox"
				className="settings__checkbox"
				title="Reveal icons on questions that have a set timer"
				tooltip={true}
				bind:checked={game.settings.revealTimer}
			>
				{#snippet content()}Show Timer Icons{/snippet}
			</Checkbox>
		</div>
	</div>
	<div class="settings__row">
		<GameInput {game} cId={-1} qId={-1} type="Win" isFinal={false} isResult={true} />
		<GameInput {game} cId={-1} qId={-1} type="Tie" isFinal={false} isResult={true} />
		<GameInput {game} cId={-1} qId={-1} type="Loss" isFinal={false} isResult={true} />
	</div>
</div>
