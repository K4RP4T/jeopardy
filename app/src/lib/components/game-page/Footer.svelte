<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type DailyDouble } from '$lib/classes/dailyDouble.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		dailyDouble: DailyDouble;
		score: number;
	}

	let { game, dailyDouble, score = $bindable<number>() }: Props = $props();

	function restartGame() {
		if (confirm('Are you sure you want to restart the game?')) {
			game.categories.forEach((category) => {
				category.questions.forEach((question) => {
					question.solved = 0;
				});
			});

			score = 0;

			dailyDouble.set({
				cId: Math.floor(Math.random() * game.categories.length),
				qId: Math.floor(Math.random() * 5)
			});

			localStorage.setItem('game', JSON.stringify(game.get()));
			localStorage.setItem('score', '0');
			localStorage.setItem('dailyDouble', JSON.stringify(dailyDouble.get()));
		}
	}
</script>

<Button type="button" className="game-page" title="Restart Game" onclick={restartGame}>
	{#snippet content()}Restart{/snippet}
</Button>
<Button type="link" className="game-page" title="Main Menu" href="/">
	{#snippet content()}Main Menu{/snippet}
</Button>
