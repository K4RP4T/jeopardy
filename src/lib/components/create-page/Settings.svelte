<script lang="ts">
	import Checkbox from '$lib/components/Checkbox.svelte';
	import Input from '$lib/components/Input.svelte';
	import NumberInput from '$lib/components/NumberInput.svelte';
	import ResultInput from './ResultInput.svelte';
	import FinalInput from './FinalInput.svelte';
	import type { Game } from '$lib/classes/game.svelte';
	import { MIN_TIMER_DURATION, MAX_TIMER_DURATION, MAX_INPUT_LENGTH } from '$lib/utils/constants';

	interface Props {
		game: Game;
	}

	let { game }: Props = $props();
</script>

<div class="settings">
	<div class="settings__row">
		<Input
			type="text"
			id="author-input"
			className="settings__input"
			title="Author Name"
			maxlength={MAX_INPUT_LENGTH}
			bind:value={game.settings.author}
		/>
		<Input
			type="text"
			id="logo-input"
			className="settings__input"
			title="Logo Image URL"
			bind:value={game.settings.logo}
		/>
	</div>
	<div class="settings__row">
		<div class="settings__column">
			<Checkbox
				id="final-checkbox"
				className="settings__checkbox"
				title="Toggle Final Jeopardy"
				bind:checked={game.settings.enableFinal}
			>
				{#snippet content()}Final Jeopardy{/snippet}
			</Checkbox>
		</div>
		<Input
			type="text"
			id="final-category-input"
			className="settings__input"
			title="Final Category"
			maxlength={MAX_INPUT_LENGTH}
			disabled={!game.settings.enableFinal}
			bind:value={game.settings.finalCategory}
		/>
	</div>
	<div class="settings__row">
		<FinalInput {game} type="question" />
		<FinalInput {game} type="answer" />
	</div>
	<div class="settings__row">
		<div class="settings__column">
			<Checkbox
				id="score-checkbox"
				className="settings__checkbox"
				title="Toggle Score Modification"
				bind:checked={game.settings.enableScoreModification}
			>
				{#snippet content()}Score Modification{/snippet}
			</Checkbox>
			<Checkbox
				id="hints-checkbox"
				className="settings__checkbox"
				title="Toggle Hints"
				bind:checked={game.settings.enableHints}
				disabled={true}
			>
				{#snippet content()}Hints{/snippet}
			</Checkbox>
		</div>
		<div class="settings__column">
			<Checkbox
				id="double-checkbox"
				className="settings__checkbox"
				title="Toggle Double Jeopardy"
				disabled={game.categories.length === 0}
				bind:checked={game.settings.enableDouble}
				onchange={() => {
					if (game.settings.enableDouble) {
						game.settings.doubleCount = 1;
					} else {
						game.settings.doubleCount = 0;
					}
				}}
			>
				{#snippet content()}Double Jeopardy{/snippet}
			</Checkbox>
			<NumberInput
				id="double-input"
				className="settings__input"
				title="Doubles Count"
				min={1}
				max={Math.max(game.categories.length * 5, 1)}
				disabled={!game.settings.enableDouble}
				bind:value={game.settings.doubleCount}
			/>
		</div>
		<div class="settings__column">
			<Checkbox
				id="timer-checkbox"
				className="settings__checkbox"
				title="Toggle Global Question Timer"
				bind:checked={game.settings.enableTimer}
				onchange={() => {
					if (game.settings.enableTimer) {
						game.settings.timerDuration = 60;
					} else {
						game.settings.timerDuration = 0;
					}
				}}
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
		</div>
	</div>
	<div class="settings__row">
		<ResultInput {game} type="win" />
		<ResultInput {game} type="tie" />
		<ResultInput {game} type="loss" />
	</div>
</div>
