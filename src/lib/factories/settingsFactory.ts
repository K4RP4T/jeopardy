import { type SettingsData } from "$lib/classes/settings.svelte";
import questionFactory from "./questionFactory";

const settingsFactory = (): SettingsData => ({
    name: '',
    author: '',
    logo: '',
    enableScoreModification: false,
    enableHints: false,
    enableTimer: false,
    timerDuration: 60,
    enableDouble: false,
    doubleCount: 0,
    enableFinal: false,
    finalCategory: '',
    finalQuestion: questionFactory(0)
});

export default settingsFactory;