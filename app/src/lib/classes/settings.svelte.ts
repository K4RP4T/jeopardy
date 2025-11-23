import { Question } from './question.svelte';
import questionFactory from '$lib/factories/questionFactory';

export interface SettingsData {
    enableScoreModification: boolean;
    enableHints: boolean;
    enableTimer: boolean;
    timerDuration: number;
    enableDouble: boolean;
    doubleCount: number;
    enableFinal: boolean;
    finalCategory: string;
    finalQuestion: Question;
    author: string;
}

export class Settings {
    enableScoreModification: boolean;
    enableHints: boolean;
    enableTimer: boolean;
    timerDuration: number;
    enableDouble: boolean;
    doubleCount: number;
    enableFinal: boolean;
    finalCategory: string;
    finalQuestion: Question;
    author: string;

    constructor() {
        this.enableScoreModification = $state<boolean>(false);
        this.enableHints = $state<boolean>(false);
        this.enableTimer = $state<boolean>(false);
        this.timerDuration = $state<number>(0);
        this.enableDouble = $state<boolean>(false);
        this.doubleCount = $state<number>(0);
        this.enableFinal = $state<boolean>(false);
        this.finalCategory = $state<string>('');
        this.finalQuestion = $state<Question>(questionFactory(0));
        this.author = $state<string>('');
    }
}