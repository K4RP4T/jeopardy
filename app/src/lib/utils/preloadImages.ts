import type { GameData } from '$lib/classes/game.svelte';

const preloadedImages: Map<string, HTMLImageElement> = new Map();

export default function preloadImages(parsedGame: GameData): Map<string, HTMLImageElement> {
    function preloadImage(url: string): Promise<HTMLImageElement> {
        return new Promise((resolve, reject) => {
            if (preloadedImages.has(url)) return resolve(preloadedImages.get(url)!);
            const img = new Image();
            img.src = url;
            img.onload = () => {
                preloadedImages.set(url, img);
                resolve(img);
            };
            img.onerror = () => reject();
        });
    }

    parsedGame.categories.forEach((category) =>
        category.questions.forEach((question) => {
            if (!question.qIsVideo && question.qUrl) {
                preloadImage(question.qUrl).catch(() => {
                    console.error(`Failed to preload question image: ${question.qUrl}`);
                });
            }
            if (!question.aIsVideo && question.aUrl) {
                preloadImage(question.aUrl).catch(() => {
                    console.error(`Failed to preload answer image: ${question.aUrl}`);
                });
            }
        })
    );

    if (!parsedGame.result.winIsVideo && parsedGame.result.winUrl) {
        preloadImage(parsedGame.result.winUrl).catch(() => {
            console.error(`Failed to preload win image: ${parsedGame.result.winUrl}`);
        });
    }
    if (!parsedGame.result.tieIsVideo && parsedGame.result.tieUrl) {
        preloadImage(parsedGame.result.tieUrl).catch(() => {
            console.error(`Failed to preload tie image: ${parsedGame.result.tieUrl}`);
        });
    }
    if (!parsedGame.result.lossIsVideo && parsedGame.result.lossUrl) {
        preloadImage(parsedGame.result.lossUrl).catch(() => {
            console.error(`Failed to preload loss image: ${parsedGame.result.lossUrl}`);
        });
    }
    if (!parsedGame.settings.finalQuestion.qIsVideo && parsedGame.settings.finalQuestion.qUrl) {
        preloadImage(parsedGame.settings.finalQuestion.qUrl).catch(() => {
            console.error(
                `Failed to preload final question image: ${parsedGame.settings.finalQuestion.qUrl}`
            );
        });
    }
    if (!parsedGame.settings.finalQuestion.aIsVideo && parsedGame.settings.finalQuestion.aUrl) {
        preloadImage(parsedGame.settings.finalQuestion.aUrl).catch(() => {
            console.error(
                `Failed to preload final answer image: ${parsedGame.settings.finalQuestion.aUrl}`
            );
        });
    }

    return preloadedImages;
}
