import { Question } from './question.svelte'
import questionTemplate from '$lib/utils/questionTemplate';
import questionValues from '$lib/utils/questionValues';

export interface CategoryData {
    category: string;
    questions: Question[];
}

export class Category {
    category: string;
    questions: Question[];

    constructor() {
        this.category = $state<string>('');
        this.questions = $state<Question[]>(
            questionValues.map(q => questionTemplate(q.value))
        );
    }
}