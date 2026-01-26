<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Category } from '$lib/classes/category.svelte';
	import { type Question } from '$lib/classes/question.svelte';
	import { type SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import { type Double } from '$lib/classes/double.svelte';
	import playSound from '$lib/utils/playSound';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		category: Category;
		cIndex: number;
		selectedQuestion: SelectedQuestion;
		double: Double;
		score: number;
		isQuestionModalHidden: boolean;
		preloadedImages: Map<string, HTMLImageElement>;
	}

	let {
		game,
		category,
		cIndex,
		selectedQuestion,
		double,
		score = $bindable<number>(),
		isQuestionModalHidden = $bindable<boolean>(),
		preloadedImages
	}: Props = $props();

	const doubleSFX = '/audio/double.mp3';

	function loadQuestion(question: Question, qIndex: number) {
		if (question.solved !== 0) {
			let multiplier = 1;

			if (double.doubles.some((d) => d.cId === cIndex && d.qId === qIndex)) {
				multiplier = 2;
			}

			if (question.solved === 1) {
				score -= question.value * multiplier;
			} else {
				score += question.value * multiplier;
			}

			question.solved = 0;
		}

		selectedQuestion.set({
			category: category.title,
			solved: question.solved,
			value: question.value,
			q: question.q,
			qUrl: question.qUrl,
			qIsVideo: question.qIsVideo,
			qOnlySound: question.qOnlySound,
			qMute: question.qMute,
			qLoop: question.qLoop,
			qStart: question.qStart,
			qEnd: question.qEnd,
			a: question.a,
			aUrl: question.aUrl,
			aIsVideo: question.aIsVideo,
			aOnlySound: question.aOnlySound,
			aMute: question.aMute,
			aLoop: question.aLoop,
			aStart: question.aStart,
			aEnd: question.aEnd,
			cId: cIndex,
			qId: qIndex,
			double: double.doubles.some((d) => d.cId === cIndex && d.qId === qIndex),
			enableTimer: question.enableTimer || game.settings.enableTimer,
			timerDuration: question.enableTimer ? question.timerDuration : game.settings.timerDuration,
			timerElapsed: 0,
			timerRunning: question.enableTimer || game.settings.enableTimer,
			isFinal: false
		});

		if (selectedQuestion.double) {
			selectedQuestion.value *= 2;
			playSound(doubleSFX);
		}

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

<div class="game-category">
	<div class="category">
		{category.title ? category.title.trim().replaceAll('\n', ' ') : `Category ${cIndex + 1}`}
	</div>
	<ol class="question-list">
		{#each category.questions as question, qIndex (qIndex)}
			<li class="question-item">
				<Button
					type="button"
					className="question-button question-button--{qIndex}
						{question.solved !== 0 ? 'question-button--solved' : ''}
						{question.solved === 1 ? 'win' : ''}
						{question.solved === -1 ? 'loss' : ''}
						{game.settings.revealDouble ? 'question-button--revealed' : ''}
						{double.doubles.some((d) => d.cId === cIndex && d.qId === qIndex) ? 'rainbow' : ''}"
					title={'$' + question.value.toString() + ' question'}
					onclick={() => {
						loadQuestion(question, qIndex);
					}}
				>
					{#snippet content()}
						${double.doubles.some((d) => d.cId === cIndex && d.qId === qIndex) &&
						question.solved !== 0
							? question.value * 2
							: question.value}
					{/snippet}
				</Button>
				{#if (question.enableTimer || game.settings.enableTimer) && game.settings.revealTimer}
					<span
						class="badge badge--{qIndex}
						{question.solved !== 0 ? 'badge--solved' : ''}
						{double.doubles.some((d) => d.cId === cIndex && d.qId === qIndex) ? 'rainbow' : ''}"
					>
						{question.enableTimer ? question.timerDuration : game.settings.timerDuration}s
					</span>
				{/if}
			</li>
		{/each}
	</ol>
</div>
