<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import loadFile from '$lib/utils/loadFile';
	import jeopardyLogo from '$lib/assets/jeopardy-logo.png';
	import Button from '$lib/components/Button.svelte';

	let fileInput = $state<HTMLInputElement | null>(null);
	let isGameStarted = $state<boolean>(false);

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	onMount(() => {
		const gameData = localStorage.getItem('game');
		if (gameData) {
			isGameStarted = true;
		}
	});
</script>

<svelte:head>
	<title>Jeopardy!</title>
</svelte:head>

<main class="container">
	<img src={jeopardyLogo} alt="Jeopardy!" />
	<div class="main-buttons">
		<a title="Create Game" href="/create">Create</a>
		<button title="Play Game" onclick={() => selectFile()}>Play</button>
		<input
			id="load-game-input"
			type="file"
			accept=".json"
			bind:this={fileInput}
			onchange={async (e) => {
				if (await loadFile(e, 'root')) goto('/game');
			}}
		/>
		{#if isGameStarted}
			<a title="Resume Game" href="/game">Resume</a>
		{/if}
	</div>
</main>

<style lang="scss">
	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: stretch;
	}

	img {
		margin-bottom: 4rem;
	}

	.main-buttons {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: stretch;
		gap: 2rem;

		a,
		button {
			font-size: 2.5rem;
			padding: 1rem 2rem;
			background-color: var(--background-light);
			box-shadow: inset 0 0 50px 10px var(--background-dark);

			&:hover {
				box-shadow: none;
			}
		}
	}

	#load-game-input {
		display: none;
	}
</style>
