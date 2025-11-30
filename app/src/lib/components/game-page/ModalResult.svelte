<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import embedUrl from '$lib/utils/embedUrl';

	interface Props {
		game: Game;
		score: number;
	}

	let { game, score }: Props = $props();

	const winUrl = game.result.winIsVideo
		? embedUrl(game.result.winUrl, game.result.winMute, game.result.winLoop)
		: game.result.winUrl;
	const tieUrl = game.result.tieIsVideo
		? embedUrl(game.result.tieUrl, game.result.tieMute, game.result.tieLoop)
		: game.result.tieUrl;
	const lossUrl = game.result.lossIsVideo
		? embedUrl(game.result.lossUrl, game.result.lossMute, game.result.lossLoop)
		: game.result.lossUrl;

	const scoreString = score.toString();
	const scoreDisplay = score < 0 ? scoreString[0] + '$' + scoreString.slice(1) : '$' + scoreString;
</script>

{#if score > 0}
	<span class="modal__text win">{game.result.win ? game.result.win : 'YOU WIN!'}</span>
	<span class="modal__text win score">{scoreDisplay}</span>
	{#if game.result.winUrl}
		{#if game.result.winIsVideo && winUrl}
			<div class="modal__video">
				<iframe src={winUrl} title="Win video" allowfullscreen allow="autoplay"></iframe>
			</div>
		{:else}
			<div class="modal__image">
				<img src={winUrl} alt="Win img" />
			</div>
		{/if}
	{/if}
{:else if score === 0}
	<span class="modal__text tie">{game.result.tie ? game.result.tie : 'YOU... TIE?'}</span>
	<span class="modal__text tie score">{scoreDisplay}</span>
	{#if game.result.tieUrl}
		{#if game.result.tieIsVideo && tieUrl}
			<div class="modal__video">
				<iframe src={tieUrl} title="Tie video" allowfullscreen allow="autoplay"></iframe>
			</div>
		{:else}
			<div class="modal__image">
				<img src={tieUrl} alt="Tie img" />
			</div>
		{/if}
	{/if}
{:else if score < 0}
	<span class="modal__text loss">{game.result.loss ? game.result.loss : 'YOU LOSE!'}</span>
	<span class="modal__text loss score">{scoreDisplay}</span>
	{#if game.result.lossUrl}
		{#if game.result.lossIsVideo && lossUrl}
			<div class="modal__video">
				<iframe src={lossUrl} title="Loss video" allowfullscreen allow="autoplay"></iframe>
			</div>
		{:else}
			<div class="modal__image">
				<img src={lossUrl} alt="Loss img" />
			</div>
		{/if}
	{/if}
{/if}
