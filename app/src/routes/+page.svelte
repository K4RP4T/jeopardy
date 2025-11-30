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

<main class="main-page">
	<img src={jeopardyLogo} alt="Jeopardy!" />
	<div class="main-page__buttons">
		<Button type="link" title="Create Game" href="/create">
			{#snippet content()}
				<iconify-icon icon="material-symbols:build-outline-rounded" width="4rem"
				></iconify-icon>Create
			{/snippet}
		</Button>
		<Button type="button" title="Play Game" onclick={selectFile}>
			{#snippet content()}
				<iconify-icon icon="material-symbols:sports-esports-outline-rounded" width="4rem"></iconify-icon>Play
			{/snippet}
		</Button>
		<Button type="link" title="Resume Game" href="/game" disabled={!isGameStarted}>
			{#snippet content()}
				<iconify-icon icon="material-symbols:resume-outline-rounded" width="4rem"></iconify-icon>Resume
			{/snippet}
		</Button>
	</div>
</main>

<input
	id="load-game-input"
	type="file"
	accept=".jeopardy.json,.json"
	bind:this={fileInput}
	onchange={async (e) => {
		if (await loadFile(e, 'root')) goto('/game');
	}}
/>
