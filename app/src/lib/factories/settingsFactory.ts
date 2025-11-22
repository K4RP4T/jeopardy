import { type SettingsData } from "$lib/classes/settings.svelte";
import questionFactory from "./questionFactory";

const settingsFactory = (): SettingsData => ({
    enableScoreModification: false,
    enableHints: false,
    enableTimer: false,
    timerDuration: 60,
    enableDouble: true,
    doubleCount: 1,
    enableFinal: false,
    finalCategory: '',
    finalQuestion: questionFactory(0)
});

export default settingsFactory;