import { Question } from './question.svelte';
import questionFactory from '$lib/factories/questionFactory';

export interface SettingsData {
    name: string;
    author: string;
    logo: string;
    enableScoreModification: boolean;
    enableHints: boolean;
    revealHints: boolean;
    enableTimer: boolean;
    timerDuration: number;
    revealTimer: boolean;
    enableDouble: boolean;
    doubleCount: number;
    revealDouble: boolean;
    enableFinal: boolean;
    finalCategory: string;
    finalQuestion: Question;
}

export class Settings {
    name: string;
    author: string;
    logo: string;
    enableScoreModification: boolean;
    enableHints: boolean;
    revealHints: boolean;
    enableTimer: boolean;
    timerDuration: number;
    revealTimer: boolean;
    enableDouble: boolean;
    doubleCount: number;
    revealDouble: boolean;
    enableFinal: boolean;
    finalCategory: string;
    finalQuestion: Question;

    constructor() {
        this.name = $state<string>('');
        this.author = $state<string>('');
        this.logo = $state<string>('');
        this.enableScoreModification = $state<boolean>(false);
        this.enableHints = $state<boolean>(false);
        this.revealHints = $state<boolean>(true);
        this.enableTimer = $state<boolean>(false);
        this.timerDuration = $state<number>(0);
        this.revealTimer = $state<boolean>(true);
        this.enableDouble = $state<boolean>(true);
        this.doubleCount = $state<number>(1);
        this.revealDouble = $state<boolean>(false);
        this.enableFinal = $state<boolean>(false);
        this.finalCategory = $state<string>('');
        this.finalQuestion = $state<Question>(questionFactory(0));
    }
}