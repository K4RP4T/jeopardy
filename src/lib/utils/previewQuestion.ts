import type { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
import type { Game } from '$lib/classes/game.svelte';

export default function previewQuestion(game: Game, cId: number, qId: number, isFinal: boolean, selectedQuestion: SelectedQuestion) {
    selectedQuestion.set({
        ...(isFinal ? game.settings.finalQuestion : game.categories[cId].questions[qId]),
        category: isFinal ? game.settings.finalCategory : game.categories[cId].title,
        solved: 0,
        cId: cId,
        qId: qId,
        double: false,
        enableTimer: false,
        timerDuration: 0,
        timerElapsed: 0,
        timerRunning: false,
        isFinal: isFinal
    });
}