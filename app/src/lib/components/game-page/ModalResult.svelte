<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import embedUrl from '$lib/utils/embedUrl';

	interface Props {
		game: Game;
		score: number;
	}

	let { game, score }: Props = $props();

	const winUrl = game.result.winIsVideo ? embedUrl(game.result.winUrl, game.result.winMute, game.result.winLoop) : game.result.winUrl;
	const tieUrl = game.result.tieIsVideo ? embedUrl(game.result.tieUrl, game.result.tieMute, game.result.tieLoop) : game.result.tieUrl;
	const lossUrl = game.result.lossIsVideo ? embedUrl(game.result.lossUrl, game.result.lossMute, game.result.lossLoop) : game.result.lossUrl;
</script>

<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
	>{score < 0 ? 'YOU LOSE!' : score > 0 ? 'YOU WIN!' : 'TIE...?'}</span
>
<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
	>{score < 0 ? score.toString()[0] + '$' + score.toString().slice(1) : '$' + score}</span
>
{#if score > 0 && game.result.winUrl}
	{#if game.result.winIsVideo && winUrl}
		<iframe
			title="Win"
			src={winUrl}
			allowfullscreen
			allow="autoplay"
			style="width: 54rem; aspect-ratio: 16/9; border: none;"
		></iframe>
	{:else}
		<img src={winUrl} alt="Win" style="max-width: 100%; max-height: 65vh;" />
	{/if}
{:else if score === 0 && game.result.tieUrl}
	{#if game.result.tieIsVideo && tieUrl}
		<iframe
			title="Tie"
			src={tieUrl}
			allowfullscreen
			allow="autoplay"
			style="width: 54rem; aspect-ratio: 16/9; border: none;"
		></iframe>
	{:else}
		<img src={tieUrl} alt="Tie" style="max-width: 100%; max-height: 65vh;" />
	{/if}
{:else if score < 0 && game.result.lossUrl}
	{#if game.result.lossIsVideo && lossUrl}
		<iframe
			title="Loss"
			src={lossUrl}
			allowfullscreen
			allow="autoplay"
			style="width: 54rem; aspect-ratio: 16/9; border: none;"
		></iframe>
	{:else}
		<img src={lossUrl} alt="Loss" style="max-width: 100%; max-height: 65vh;" />
	{/if}
{/if}
