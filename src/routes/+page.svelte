<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import loadFile from '$lib/utils/loadFile';
	import jeopardyLogo from '$lib/assets/jeopardy-logo.png';
	import Button from '$lib/components/Button.svelte';

	let fileInput = $state<HTMLInputElement | null>(null);
	let isGameStarted = $state<boolean>(false);
	let selectedTheme = $state<string>('');

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	function selectTheme(theme: string) {
		document.documentElement.setAttribute('data-theme', theme);
		localStorage.setItem('theme', theme);
		selectedTheme = theme;
	}

	onMount(() => {
		const gameData = localStorage.getItem('game');
		if (gameData) {
			isGameStarted = true;
		}

		const theme = localStorage.getItem('theme') || 'blue';
		selectedTheme = theme;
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
		<div class="main-page__themes">
			<Button type="button" className={selectedTheme === 'red' ? 'active' : ''} title="Red Theme" onclick={() => selectTheme('red')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:health-cross-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'amber' ? 'active' : ''} title="Amber Theme" onclick={() => selectTheme('amber')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:volcano-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'orange' ? 'active' : ''} title="Orange Theme" onclick={() => selectTheme('orange')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:mode-heat-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'yellow' ? 'active' : ''} title="Yellow Theme" onclick={() => selectTheme('yellow')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:star-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'green' ? 'active' : ''} title="Green Theme" onclick={() => selectTheme('green')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:eco-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'jade' ? 'active' : ''} title="Jade Theme" onclick={() => selectTheme('jade')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:pill-outline" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'teal' ? 'active' : ''} title="Teal Theme" onclick={() => selectTheme('teal')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:diamond-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'azure' ? 'active' : ''} title="Azure Theme" onclick={() => selectTheme('azure')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:ac-unit-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'blue' ? 'active' : ''} title="Blue Theme" onclick={() => selectTheme('blue')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:water-drop-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'violet' ? 'active' : ''} title="Violet Theme" onclick={() => selectTheme('violet')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:science-outline" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'purple' ? 'active' : ''} title="Purple Theme" onclick={() => selectTheme('purple')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:spa-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className={selectedTheme === 'pink' ? 'active' : ''} title="Pink Theme" onclick={() => selectTheme('pink')}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:favorite-outline-rounded" width="4rem"></iconify-icon>
				{/snippet}
			</Button>
		</div>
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
