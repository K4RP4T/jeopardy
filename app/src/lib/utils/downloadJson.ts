import { Game } from '$lib/classes/game.svelte';

export default function downloadJson(game: Game): void {
    const blob = new Blob([JSON.stringify(game.get())], {
        type: 'application/json;charset=utf-8;'
    });

    const element = document.createElement('a');
    element.href = URL.createObjectURL(blob);

    const gameName = game.settings.name?.trim().replace(/[^A-Za-z0-9_-]/gi, '-') || 'game';
    const gameAuthor = game.settings.author?.trim().replace(/[^A-Za-z0-9_-]/gi, '-') || '';
    const fileName = `${gameName}${gameAuthor ? `_${gameAuthor}` : ''}`;
    element.setAttribute('download', `${fileName}.jeopardy.json`);
    
    element.style.display = 'none';
    document.body.appendChild(element);

    element.click();

    document.body.removeChild(element);
    URL.revokeObjectURL(element.href);
}   