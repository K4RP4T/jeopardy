<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import embedUrl from '$lib/utils/embedUrl';

	interface Props {
		game: Game;
		score: number;
	}

	let { game, score }: Props = $props();
</script>

<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
	>{score < 0 ? 'YOU LOSE!' : score > 0 ? 'YOU WIN!' : 'TIE...?'}</span
>
<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
	>{score < 0 ? score.toString()[0] + '$' + score.toString().slice(1) : '$' + score}</span
>
{#if score > 0 && game.winUrl}
	{#if game.winIsVideo && embedUrl(game.winUrl)}
		<iframe
			title="Win"
			src={embedUrl(game.winUrl) + '?autoplay=1'}
			allowfullscreen
			allow="autoplay"
			style="width: 54rem; aspect-ratio: 16/9; border: none;"
		></iframe>
	{:else}
		<img src={game.winUrl} alt="Win" style="max-width: 100%; max-height: 65vh;" />
	{/if}
{:else if score === 0 && game.tieUrl}
	{#if game.tieIsVideo && embedUrl(game.tieUrl)}
		<iframe
			title="Tie"
			src={embedUrl(game.tieUrl) + '?autoplay=1'}
			allowfullscreen
			allow="autoplay"
			style="width: 54rem; aspect-ratio: 16/9; border: none;"
		></iframe>
	{:else}
		<img src={game.tieUrl} alt="Tie" style="max-width: 100%; max-height: 65vh;" />
	{/if}
{:else if score < 0 && game.lossUrl}
	{#if game.lossIsVideo && embedUrl(game.lossUrl)}
		<iframe
			title="Loss"
			src={embedUrl(game.lossUrl) + '?autoplay=1'}
			allowfullscreen
			allow="autoplay"
			style="width: 54rem; aspect-ratio: 16/9; border: none;"
		></iframe>
	{:else}
		<img src={game.lossUrl} alt="Loss" style="max-width: 100%; max-height: 65vh;" />
	{/if}
{/if}
