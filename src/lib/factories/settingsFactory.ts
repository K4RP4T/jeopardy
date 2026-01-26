import { type SettingsData } from "$lib/classes/settings.svelte";
import questionFactory from "./questionFactory";

const settingsFactory = (): SettingsData => ({
    name: '',
    author: '',
    logo: '',
    enableScoreModification: false,
    enableHints: false,
    revealHints: true,
    enableTimer: false,
    timerDuration: 60,
    revealTimer: true,
    enableDouble: true,
    doubleCount: 1,
    revealDouble: false,
    enableFinal: false,
    finalCategory: '',
    finalQuestion: questionFactory(0)
});

export default settingsFactory;