<script lang="ts">
	import { goto } from '$app/navigation';
	import loadFile from '$lib/utils/loadFile';
	import jeopardyLogo from '$lib/assets/jeopardy-logo.png';

	let fileInput = $state<HTMLInputElement | null>(null);
	let isGameStarted = $state<boolean>(false);

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	$effect.pre(() => {
		const gameData = localStorage.getItem('game');
		if (gameData) {
			isGameStarted = true;
		}
	});
</script>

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

<style>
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
	}

	a,
	button {
		text-decoration: none;
		text-align: center;
		font-size: 2.5rem;
		font-weight: 500;
		padding: 1rem 2rem;
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-color: var(--background-light);
		box-shadow: inset 0 0 50px 10px var(--background-dark);
		cursor: pointer;
		transition:
			color 0.3s,
			box-shadow 0.3s,
			scale 0.3s;
	}

	a:hover,
	button:hover {
		color: var(--text-hover);
		box-shadow: none;
		scale: 1.1;
	}

	#load-game-input {
		display: none;
	}
</style>
