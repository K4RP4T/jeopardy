import { Game } from '$lib/classes/game.svelte';

export default function downloadJson(game: Game): void {
    const blob = new Blob([JSON.stringify(game.get())], {
        type: 'application/json;charset=utf-8;'
    });

    const element = document.createElement('a');
    element.href = URL.createObjectURL(blob);
    element.setAttribute('download', game.settings.name ? `${game.settings.name}.json` : 'jeopardy.json');

    element.style.display = 'none';
    document.body.appendChild(element);

    element.click();

    document.body.removeChild(element);
    URL.revokeObjectURL(element.href);
}