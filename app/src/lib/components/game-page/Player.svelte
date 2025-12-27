<script lang="ts">
	import { onMount } from 'svelte';
	import Button from '../Button.svelte';

	interface Props {
		className: string;
	}

	let { className }: Props = $props();

	let player: YT.Player | null = null;
	let playerState = $state<number>(-1);
	let playerElapsed = $state<number>(0);
	let playerDuration = $state<number>(0);
	let playerProgress = $state<number>(0);

	function createPlayer() {
		player = new window.YT.Player(className, {
			events: {
				onReady: () => {
					playerDuration = player ? player.getDuration() : 0;
					animate();
				},
				onStateChange: (e) => {
					playerState = e.data;
				}
			}
		});
	}

	function togglePlayer(player: YT.Player | null) {
		if (!player) return;

		if (playerState === 1) {
			player.pauseVideo();
		} else {
			player.playVideo();
		}
	}

	function getPlayerInfo(state: number) {
		switch (state) {
			case -1:
				return {
					title: 'Play',
					icon: 'material-symbols:play-arrow-rounded'
				};
			case 0:
				return {
					title: 'Replay',
					icon: 'material-symbols:replay-rounded'
				};
			case 1:
				return {
					title: 'Pause',
					icon: 'material-symbols:pause-rounded'
				};
			case 2:
				return {
					title: 'Play',
					icon: 'material-symbols:play-arrow-rounded'
				};
			case 3:
				return {
					title: 'Buffering',
					icon: 'line-md:loading-twotone-loop'
				};
			case 5:
				return {
					title: 'Replay',
					icon: 'material-symbols:replay-rounded'
				};
			default:
				return {
					title: 'Loading',
					icon: 'line-md:loading-twotone-loop'
				};
		}
	}

	function animate() {
		playerElapsed = playerState == 0 ? playerDuration : player ? player.getCurrentTime() : 0;
		playerProgress = playerState == 0 ? 100 : Math.min((playerElapsed / playerDuration) * 100, 100);
		requestAnimationFrame(animate);
	}

	onMount(() => {
		if (window.YT && window.YT.Player) {
			createPlayer();
			return;
		}

		window.onYouTubeIframeAPIReady = () => {
			createPlayer();
		};

		const tag = document.createElement('script');
		tag.src = 'https://www.youtube.com/iframe_api';
		document.body.appendChild(tag);
	});
</script>

<div class="player">
	<Button
		type="button"
		className="player__btn"
		title={getPlayerInfo(playerState).title}
		onclick={() => {
			togglePlayer(player);
		}}
	>
		{#snippet content()}
			<iconify-icon icon={getPlayerInfo(playerState).icon} width="2rem"></iconify-icon>
		{/snippet}
	</Button>
	<div class="player__progress">
        <div class="player__progress-bar">
            <div class="player__progress-bar--fill" style="width: {playerProgress}%"></div>
        </div>
	</div>
	<div class="player__timer">
		{Math.floor(playerElapsed / 60) + ':' + Math.floor(playerElapsed % 60).toString().padStart(2, '0') + ' / ' +
		Math.floor(playerDuration / 60) + ':' + Math.floor(playerDuration % 60).toString().padStart(2, '0')}
	</div>
</div>
