<script lang="ts">
	import type { Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		score: number;
	}

	let { game, score = $bindable<number>() }: Props = $props();

	function autosave() {
		localStorage.setItem('score', score.toString());
	}
</script>

{#if game.settings.enableScoreModification}
	<Button
		type="button"
		className="subtract-button"
		title="Subtract 100"
		onclick={() => {
			score -= 100;
			autosave();
		}}
	>
		{#snippet content()}
			-$100
		{/snippet}
	</Button>
{/if}
<h1 title="Score" style="color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})">
	{score < 0 ? score.toString()[0] + '$' + score.toString().slice(1) : '$' + score}
</h1>
{#if game.settings.enableScoreModification}
	<Button
		type="button"
		className="add-button"
		title="Add 100"
		onclick={() => {
			score += 100;
			autosave();
		}}
	>
		{#snippet content()}
			+$100
		{/snippet}
	</Button>
{/if}
