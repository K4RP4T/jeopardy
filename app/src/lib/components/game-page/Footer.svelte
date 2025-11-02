<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import { type DailyDouble } from '$lib/classes/dailyDouble.svelte';

	interface Props {
		game: Game;
		dailyDouble: DailyDouble;
		score: number;
	}

	let { game, dailyDouble, score = $bindable<number>() }: Props = $props();
</script>

<button
	title="Restart Game"
	onclick={() => {
		if (confirm('Are you sure you want to restart the game?')) {
			game.columns.forEach((column) => {
				column.questions.forEach((question) => {
					question.solved = 0;
				});
			});

			score = 0;

			dailyDouble.set({
				cId: Math.floor(Math.random() * game.columns.length),
				qId: Math.floor(Math.random() * 5)
			});

			localStorage.setItem('game', JSON.stringify(game.get()));
			localStorage.setItem('score', '0');
			localStorage.setItem('dailyDouble', JSON.stringify(dailyDouble.get()));
		}
	}}>Restart</button
>
<a title="Main Menu" href="/">Main Menu</a>

<style lang="scss">
	a,
	button {
		font-size: 2rem;
	}
</style>
