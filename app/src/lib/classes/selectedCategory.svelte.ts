import { Question } from "./question.svelte";

export interface SelectedCategoryData {
    questions: Question[];
}

export class SelectedCategory {
    questions: Question[];

    constructor() {
        this.questions = $state<Question[]>([]);
    }

    reset(): void {
        this.questions = [];
    }

    set({ questions }: SelectedCategoryData): void {
        this.questions = questions;
    }

    get(): SelectedCategoryData {
        return {
            questions: this.questions
        };
    }
}