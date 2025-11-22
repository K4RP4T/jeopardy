import { type SettingsData } from "$lib/classes/settings.svelte";
import questionTemplate from "./questionTemplate";

const settingsTemplate: SettingsData = {
    enableScoreModification: false,
    enableHints: false,
    enableTimer: false,
    timerDuration: 60,
    enableDouble: true,
    doubleCount: 1,
    enableFinal: false,
    finalCategory: '',
    finalQuestion: questionTemplate(0)
};

export default settingsTemplate;