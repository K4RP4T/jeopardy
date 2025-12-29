<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import Button from '../Button.svelte';

	interface Props {
		className: string;
		title: string;
		url: string;
		onlySound: boolean;
		loop: boolean;
		start: number;
		end: number;
	}

	let { className, title, url, onlySound, loop, start, end }: Props = $props();

	let player: YT.Player | null = null;
	let playerState = $state<number>(-1);
	let playerElapsed = $state<number>(0);
	let playerDuration = $state<number>(0);
	let playerProgress = $state<number>(0);

	function createPlayer() {
		player = new window.YT.Player(className, {
			events: {
				onReady: () => {
					if (!player) return;

					player.seekTo(start, true);

					const duration = player.getDuration();

					if (end > start && end > duration) {
						playerDuration = duration - start;
					} else if (end > start && end <= duration) {
						playerDuration = end - start;
					} else if (start >= duration || (end <= start && end > 0)) {
						playerDuration = 0;
					} else {
						playerDuration = duration;
					}

					if (playerDuration <= 0) {
						playerDuration = 0;
						player.destroy();
						player = null;
						return;
					}

					if (onlySound) animate();

					control();
				},
				onStateChange: (e) => {
					playerState = e.data;

					if (playerState === 1) {
						requestAnimationFrame(control);
					}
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

	function animate() {
		if (!player) return;

		const playerTime = player.getCurrentTime();

		if (playerTime < start) {
			playerElapsed = 0;
		} else if (playerState === 0 || (end > start && playerTime > end)) {
			playerElapsed = playerDuration;
		} else {
			playerElapsed = playerTime - start;
		}

		playerProgress =
			playerState === 0 ? 100 : Math.min((playerElapsed / playerDuration) * 100, 100);
		requestAnimationFrame(animate);
	}

	function control() {
		if (!player || playerState !== 1) return;

		const playerTime = player.getCurrentTime();

		if (playerTime < start) {
			player.seekTo(start, true);
		} else if (end > start && playerTime > end) {
			loop ? player.seekTo(start, true) : player.stopVideo();
		}

		requestAnimationFrame(control);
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

	onDestroy(() => {
		if (player) {
			player.destroy();
			player = null;
		}
	});
</script>

<iframe
	id={className}
	src={url}
	{title}
	allowfullscreen
	allow="autoplay"
	style={onlySound ? 'width: 0; height: 0;' : ''}
></iframe>
{#if onlySound}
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
			{Math.floor(playerElapsed / 60) +
				':' +
				Math.floor(playerElapsed % 60)
					.toString()
					.padStart(2, '0') +
				' / ' +
				Math.floor(playerDuration / 60) +
				':' +
				Math.floor(playerDuration % 60)
					.toString()
					.padStart(2, '0')}
		</div>
	</div>
{/if}
