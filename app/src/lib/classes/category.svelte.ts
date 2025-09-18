import { Question } from './question.svelte'
import questionTemplate from '$lib/utils/questionTemplate';

export interface CategoryData {
    category: string;
    questions: Question[];
}

export class Category {
    category: string;
    questions: Question[];

    constructor() {
        this.category = $state<string>('');
        this.questions = $state<Question[]>(Array.from([200, 400, 600, 800, 1000]).map(value => questionTemplate(value)));
    }
}