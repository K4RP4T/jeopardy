<script lang="ts">
	import { onMount } from 'svelte';
	import { type SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import embedUrl from '$lib/utils/embedUrl';
	import Button from '../Button.svelte';

	interface Props {
		selectedQuestion: SelectedQuestion;
	}

	let { selectedQuestion }: Props = $props();

	const qUrl = selectedQuestion.qIsVideo
		? embedUrl(selectedQuestion.qUrl, selectedQuestion.qMute, selectedQuestion.qLoop)
		: selectedQuestion.qUrl;
	const aUrl = selectedQuestion.aIsVideo
		? embedUrl(selectedQuestion.aUrl, selectedQuestion.aMute, selectedQuestion.aLoop)
		: selectedQuestion.aUrl;

	let qPlayer: YT.Player | null = null;
	let qPlayerState = $state<number>(-1);

	let aPlayer: YT.Player | null = null;
	let aPlayerState = $state<number>(-1);

	function createPlayers() {
		qPlayer = new window.YT.Player('question-player', {
			events: {
				onReady: () => {
					qPlayerState = qPlayer ? qPlayer.getPlayerState() : -1;
				}
			}
		});
		
		aPlayer = new window.YT.Player('answer-player', {
			events: {
				onReady: () => {
					aPlayerState = aPlayer ? aPlayer.getPlayerState() : -1;
				}
			}
		});
	}
	
	function togglePlayer(player: YT.Player | null) {
		if (!player) return -1;
		
		if (player.getPlayerState() === 1) {
			player.pauseVideo();
			return 2;
		} else {
			player.playVideo();
			return 1;
		}
	}
	
	onMount(() => {
		if (window.YT && window.YT.Player) {
			createPlayers();
			return;
		}

		window.onYouTubeIframeAPIReady = () => {
			createPlayers();
		};

		const tag = document.createElement('script');
		tag.src = 'https://www.youtube.com/iframe_api';
		document.body.appendChild(tag);
	});
</script>

{#if selectedQuestion.solved === 0}
	<span class="modal__text">{selectedQuestion.q}</span>
	{#if selectedQuestion.qUrl}
		{#if selectedQuestion.qIsVideo && qUrl}
			<div class="modal__video">
				<iframe
					id="question-player"
					src={qUrl}
					title="Question video"
					allowfullscreen
					allow="autoplay"
					style={selectedQuestion.qOnlySound ? 'width: 0; height: 0;' : ''}
				></iframe>
				{#if selectedQuestion.qOnlySound}
					<Button
						type="button"
						className="play-pause-btn"
						title={[1, 3].includes(qPlayerState) ? 'Pause' : 'Play'}
						onclick={() => {
							qPlayerState = togglePlayer(qPlayer);
						}}
					>
						{#snippet content()}
							<iconify-icon
								icon={[1, 3].includes(qPlayerState)
									? 'material-symbols:pause-rounded'
									: 'material-symbols:play-arrow-rounded'}
								width="1.5rem"
							></iconify-icon>
						{/snippet}
					</Button>
				{/if}
			</div>
		{:else}
			<div class="modal__image">
				<img src={qUrl} alt="Question img" />
			</div>
		{/if}
	{/if}
{:else}
	<span class="modal__text">{selectedQuestion.a}</span>
	{#if selectedQuestion.aUrl}
		{#if selectedQuestion.aIsVideo && aUrl}
			<div class="modal__video">
				<iframe
					id="answer-player"
					src={aUrl}
					title="Answer video"
					allowfullscreen
					allow="autoplay"
					style={selectedQuestion.aOnlySound ? 'width: 0; height: 0;' : ''}
				></iframe>
				{#if selectedQuestion.aOnlySound}
					<Button
						type="button"
						className="play-pause-btn"
						title={[1, 3].includes(aPlayerState) ? 'Pause' : 'Play'}
						onclick={() => {
							aPlayerState = togglePlayer(aPlayer);
						}}
					>
						{#snippet content()}
							<iconify-icon
								icon={[1, 3].includes(aPlayerState)
									? 'material-symbols:pause-rounded'
									: 'material-symbols:play-arrow-rounded'}
								width="1.5rem"
							></iconify-icon>
						{/snippet}
					</Button>
				{/if}
			</div>
		{:else}
			<div class="modal__image">
				<img src={aUrl} alt="Answer img" />
			</div>
		{/if}
	{/if}
{/if}
