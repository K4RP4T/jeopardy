<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import { type Question } from '$lib/classes/question.svelte';
	import { type SelectedQuestionGame as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { type DailyDouble } from '$lib/classes/dailyDouble.svelte';
	import playSound from '$lib/utils/playSound';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		column: Category;
		cIndex: number;
		selectedQuestion: SelectedQuestion;
		dailyDouble: DailyDouble;
		score: number;
		isQuestionModalHidden: boolean;
		preloadedImages: Map<string, HTMLImageElement>;
	}

	let {
		game,
		column,
		cIndex,
		selectedQuestion,
		dailyDouble,
		score = $bindable<number>(),
		isQuestionModalHidden = $bindable<boolean>(),
		preloadedImages
	}: Props = $props();

	const dailyDoubleSFX = '/audio/dailydouble.mp3';

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game.get()));
		localStorage.setItem('score', score.toString());
	}

	function loadQuestion(question: Question, qIndex: number) {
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

		selectedQuestion.set({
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
		});

		if (selectedQuestion.dailyDouble) {
			selectedQuestion.value *= 2;
			selectedQuestion.q = `Daily Double!\n${selectedQuestion.q}`;
			playSound(dailyDoubleSFX);
		}

		// Use preloaded images if available
		if (!selectedQuestion.qIsVideo && selectedQuestion.qUrl) {
			const img = preloadedImages.get(selectedQuestion.qUrl);
			selectedQuestion.qUrl = img ? img.src : selectedQuestion.qUrl;
		}
		if (!selectedQuestion.aIsVideo && selectedQuestion.aUrl) {
			const img = preloadedImages.get(selectedQuestion.aUrl);
			selectedQuestion.aUrl = img ? img.src : selectedQuestion.aUrl;
		}

		isQuestionModalHidden = false;
	}
</script>

<div class="game-column">
	<div class="category" title="Category">{column.category}</div>
	<div class="question-list">
		{#each column.questions as question, qIndex (qIndex)}
			<Button
				type="button"
				className="question-button question-button--{qIndex}"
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
					loadQuestion(question, qIndex);
				}}
			>
				{#snippet content()}
					${dailyDouble.cId === cIndex && dailyDouble.qId === qIndex && question.solved !== 0
						? question.value * 2
						: question.value}
				{/snippet}
			</Button>
		{/each}
	</div>
</div>
