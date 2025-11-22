import { Question } from './question.svelte';
import questionTemplate from '$lib/templates/questionTemplate';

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

    constructor() {
        this.enableScoreModification = $state<boolean>(false);
        this.enableHints = $state<boolean>(false);
        this.enableTimer = $state<boolean>(false);
        this.timerDuration = $state<number>(60);
        this.enableDouble = $state<boolean>(true);
        this.doubleCount = $state<number>(1);
        this.enableFinal = $state<boolean>(false);
        this.finalCategory = $state<string>('');
        this.finalQuestion = $state<Question>(questionTemplate(0));
    }
}