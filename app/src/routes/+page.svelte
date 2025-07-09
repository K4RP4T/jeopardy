<script lang="ts">
	import { goto } from '$app/navigation';
	import loadFile from '$lib/utils/loadFile';

	let fileInput = $state<HTMLInputElement | null>(null);
	let isGameStarted = $state(false);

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

<div class="container">
	<h1>Jeopardy!</h1>
	<div class="main-buttons">
		<a title="Create Game" href="/create">Create Game</a>
		<button title="Play Game" onclick={() => selectFile()}>Play Game</button>
		<input
			id="load-game-input"
			type="file"
			accept=".json"
			bind:this={fileInput}
			onchange={async (e) => {
				if (await loadFile(e)) goto('/game');
			}}
		/>
		{#if isGameStarted}
			<a title="Resume Game" href="/game">Resume Game</a>
		{/if}
	</div>
</div>

<style>
	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	h1 {
		font-weight: 700;
		font-size: 4rem;
		margin-bottom: 4rem;
	}

	.main-buttons {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;
	}

	a,
	button {
		text-decoration: none;
		font-size: 1.5rem;
		font-weight: 500;
		padding: 1rem 2rem;
		border: 0.2rem solid var(--text);
		border-radius: 1rem;
		color: var(--text);
		background-color: var(--background);
		cursor: pointer;
		transition:
			color 0.3s,
			background-color 0.3s,
			border-color 0.3s,
			scale 0.3s;
	}

	a:hover,
	button:hover {
		color: var(--text-hover);
		background-color: var(--background-hover);
		border-color: var(--text-hover);
		scale: 1.1;
	}

	#load-game-input {
		display: none;
	}
</style>
