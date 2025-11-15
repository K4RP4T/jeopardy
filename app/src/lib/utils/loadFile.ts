import { Game } from '$lib/classes/game.svelte';
import { DailyDouble } from '$lib/classes/dailyDouble.svelte';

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

        reader.onload = (e) => {
            let contents = e.target?.result;
            if (typeof contents !== 'string') {
                alert('Error reading file. Please ensure it is a valid JSON file.');
                return resolve(false);
            }

            // convert old format to new format
            contents = contents.replaceAll('"columns":', '"categories":').replaceAll('"category":', '"title":');

            try {
                const game: Game = new Game();
                game.set(JSON.parse(contents));

                if (!game || !game.name || !Array.isArray(game.categories)) {
                    alert('Invalid JSON format. Please ensure the JSON file is correct.');
                    return resolve(false);
                }

                // convert old question values to new ones
                if (game.categories[0]?.questions[0]?.value === 100) {
                    game.categories.forEach((category) => {
                        category.questions.forEach((question) => {
                            question.value *= 2;
                        });
                    });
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