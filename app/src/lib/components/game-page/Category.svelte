<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import { type SelectedQuestionGame as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { type DailyDouble } from '$lib/classes/dailyDouble.svelte';
	import playSound from '$lib/utils/playSound';

	interface Props {
		game: Game;
		column: Category;
		cIndex: number;
		score: number;
		selectedQuestion: SelectedQuestion;
		isQuestionModalHidden: boolean;
		dailyDouble: DailyDouble;
		preloadedImages: Map<string, HTMLImageElement>;
	}

	let {
		game,
		column,
		cIndex,
		score = $bindable<number>(),
		selectedQuestion = $bindable<SelectedQuestion>(),
		isQuestionModalHidden = $bindable<boolean>(),
		dailyDouble,
		preloadedImages
	}: Props = $props();

	const dailyDoubleSFX = '/audio/dailydouble.mp3';

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game));
		localStorage.setItem('score', score.toString());
	}
</script>

<div class="game-column">
	<div class="category" title="Category">{column.category}</div>
	<div class="question-list">
		{#each column.questions as question, qIndex (qIndex)}
			<button
				class="question-button question-button-{qIndex}"
				style={(question.solved !== 0
					? 'background-color: var(--background-dark); opacity: 0.5;' +
						(cIndex === dailyDouble.cId && qIndex === dailyDouble.qId
							? 'box-shadow: inset 0 0 50px 5px var(--gold);'
							: 'box-shadow: none;')
					: '') +
					(question.solved === -1
						? 'color: var(--loss);'
						: question.solved === 1
							? 'color: var(--win);'
							: '')}
				title={question.value.toString()}
				onclick={() => {
					if (question.solved !== 0) {
						let multiplier = 1;

						if (cIndex === dailyDouble.cId && qIndex === dailyDouble.qId) {
							multiplier = 2;
						}

						if (question.solved === 1) {
							score -= question.value * multiplier;
						} else {
							score += question.value * multiplier;
						}

						question.solved = 0;
						autosave();
					}

					selectedQuestion = {
						category: column.category,
						solved: question.solved,
						value: question.value,
						q: question.q,
						a: question.a,
						qUrl: question.qUrl,
						aUrl: question.aUrl,
						qIsVideo: question.qIsVideo,
						aIsVideo: question.aIsVideo,
						cId: cIndex,
						qId: qIndex,
						dailyDouble: cIndex === dailyDouble.cId && qIndex === dailyDouble.qId
					};

					if (selectedQuestion.dailyDouble) {
						selectedQuestion.value *= 2;
						selectedQuestion.q = `Daily Double!\n${selectedQuestion.q}`;
						playSound(dailyDoubleSFX);
					}

					// Use preloaded images if available
					if (!selectedQuestion.qIsVideo && selectedQuestion.qUrl) {
						const qImg = preloadedImages.get(selectedQuestion.qUrl);
						selectedQuestion.qUrl = qImg ? qImg.src : selectedQuestion.qUrl;
					}
					if (!selectedQuestion.aIsVideo && selectedQuestion.aUrl) {
						const aImg = preloadedImages.get(selectedQuestion.aUrl);
						selectedQuestion.aUrl = aImg ? aImg.src : selectedQuestion.aUrl;
					}

					isQuestionModalHidden = false;
				}}
				>${dailyDouble.cId === cIndex && dailyDouble.qId === qIndex && question.solved !== 0
					? question.value * 2
					: question.value}</button
			>
		{/each}
	</div>
</div>

<style>
	.game-column {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: min(22%, calc(88% / var(--columns)));
	}

	.question-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.category {
		display: flex;
		flex-wrap: wrap;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-size: 2rem;
		font-weight: 500;
		padding: 0.25rem;
		height: calc(2.5rem + 2.5rem * var(--columns));
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-color: var(--background-light);
		box-shadow: inset 0 0 100px 10px var(--background-dark);
		overflow: hidden;
		overflow-wrap: anywhere;
	}
</style>
