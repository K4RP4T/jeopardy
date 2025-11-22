<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type Double } from '$lib/classes/double.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		double: Double;
		score: number;
	}

	let { game, double, score = $bindable<number>() }: Props = $props();
	function restartGame() {
		if (confirm('Are you sure you want to restart the game?')) {
			game.categories.forEach((category) => {
				category.questions.forEach((question) => {
					question.solved = 0;
				});
			});

			score = 0;

			double.reset(game.settings.enableDouble, game.settings.doubleCount, game.categories.length);

			localStorage.setItem('game', JSON.stringify(game.get()));
			localStorage.setItem('double', JSON.stringify(double.get()));
			localStorage.setItem('score', '0');
		}
	}
</script>

<Button type="button" className="game-page" title="Restart Game" onclick={restartGame}>
	{#snippet content()}Restart{/snippet}
</Button>
<Button type="link" className="game-page" title="Main Menu" href="/">
	{#snippet content()}Main Menu{/snippet}
</Button>
