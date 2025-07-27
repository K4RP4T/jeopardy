import { Question } from './question.svelte'

export class Category {
    category: string;
    questions: Question[];

    constructor() {
        this.category = $state<string>('');
        this.questions = $state<Question[]>([
            new Question(200),
            new Question(400),
            new Question(600),
            new Question(800),
            new Question(1000),
        ]);
    }
}