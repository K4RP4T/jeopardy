// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import { type GameData } from "$lib/classes/game.svelte";
import { type ResultData } from "$lib/classes/result.svelte";
import { type SettingsData } from "$lib/classes/settings.svelte";
import { type QuestionData } from "$lib/classes/question.svelte";
import resultTemplate from "$lib/templates/resultTemplate";
import settingsTemplate from "$lib/templates/settingsTemplate";
import questionTemplate from "$lib/templates/questionTemplate";

export default async function convertJson(data: GameData): Promise<GameData> {
    if ("columns" in data) {
        data.categories = data.columns;
        delete data.columns;
    }

    const result: ResultData = resultTemplate;
    for (const key of Object.keys(result)) {
        if (key in data) {
            result[key] = data[key];
            delete data[key];
        } else if (data.result && key in data.result) {
            result[key] = data.result[key];
        }
    }
    data.result = result;

    const settings: SettingsData = settingsTemplate;
    for (const key of Object.keys(settings)) {
        if (data.settings && key in data.settings) {
            settings[key] = data.settings[key];
        }
    }
    data.settings = settings;

    data.categories.forEach((c, i) => {
        if ("category" in c) {
            c.title = c.category;
            delete c.category;
        }

        c.questions.forEach((q, j) => {
            const value = (j + 1) * 200;
            const question: QuestionData = questionTemplate(value);

            for (const key of Object.keys(question)) {
                if (key in q && key !== "value") {
                    question[key] = q[key];
                }
            }

            data.categories[i].questions[j] = question;
        });
    });

    return data;
}
