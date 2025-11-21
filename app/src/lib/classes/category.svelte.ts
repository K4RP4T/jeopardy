import { Question } from './question.svelte'
import questionTemplate from '$lib/templates/questionTemplate';
import questionValues from '$lib/templates/questionValues';

export interface CategoryData {
    title: string;
    questions: Question[];
}

export class Category {
    title: string;
    questions: Question[];

    constructor() {
        this.title = $state<string>('');
        this.questions = $state<Question[]>(
            questionValues.map(q => questionTemplate(q.value))
        );
    }
}