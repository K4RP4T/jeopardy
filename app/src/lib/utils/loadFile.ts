import { Game, type GameData } from '$lib/classes/game.svelte';
import { DailyDouble } from '$lib/classes/dailyDouble.svelte';
import convertJson from './convertJson';
import compareJson from './compareJson';
import downloadJson from './downloadJson';

export default function loadFile(e: Event, source: 'root' | 'create'): Promise<boolean> {
    return new Promise((resolve) => {
        const input = e.target as HTMLInputElement;
        if (!input.files || input.files.length === 0) {
            alert('No file selected. Please try again.');
            return resolve(false);
        }

        const file = input.files[0];
        if (file.type !== 'application/json') {
            alert('Invalid file type. Please select a JSON file.');
            return resolve(false);
        }

        const reader = new FileReader();

        reader.onload = async (e) => {
            try {
                const contents = e.target?.result;

                if (typeof contents !== 'string') {
                    alert('Error reading file. Please ensure it is a valid JSON file.');
                    return resolve(false);
                }

                const parsedContents: GameData = JSON.parse(contents);
                const convertedContents: GameData = await convertJson(parsedContents);
                
                const game: Game = new Game();
                game.set(convertedContents);
                
                if (!game || !game.name || !game.result || !Array.isArray(game.categories)) {
                    alert('Invalid JSON format. Please ensure the JSON file is correct.');
                    return resolve(false);
                }
                
                if (!compareJson(JSON.parse(contents), convertedContents)) {
                    if (confirm('The JSON file was in an old format and has been converted to the new format. Do you want to download the converted file?')) {
                        downloadJson(game);
                    }
                }

                if (source === 'root') {
                    const dailyDouble = new DailyDouble();
                    dailyDouble.set({
                        cId: Math.floor(Math.random() * game.categories.length),
                        qId: Math.floor(Math.random() * 5)
                    });

                    localStorage.setItem('game', JSON.stringify(game.get()));
                    localStorage.setItem('score', '0');
                    localStorage.setItem('dailyDouble', JSON.stringify(dailyDouble.get()));
                } else if (source === 'create') {
                    localStorage.setItem('create', JSON.stringify(game.get()));
                }

                return resolve(true);
            } catch (error) {
                console.error(error);
                alert('Error parsing JSON file. Please ensure it is a valid JSON.');
                return resolve(false);
            }
        };

        reader.onerror = () => {
            alert('Error reading file. Please try again.');
            return resolve(false);
        };

        reader.readAsText(file);
    });
}