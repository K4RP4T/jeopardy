<script lang="ts">
	import { type Game } from '$lib/classes/game.svelte';
	import Button from '../Button.svelte';

	interface Props {
		game: Game;
		cId: number;
		qId: number;
	}

	let { game, cId, qId }: Props = $props();

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function moveQuestion(direction: number) {
		game.moveQuestion(cId, qId, direction);
		autosave();
	}

	function deleteQuestion() {
		game.resetQuestion(cId, qId);
		autosave();
	}
</script>

<div class="controls">
	<Button
		type="button"
		className="up-btn"
		title="Move Question Up"
		onclick={() => {
			moveQuestion(-1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="3" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="delete-btn"
		title="Clear Question"
		onclick={deleteQuestion}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:close-rounded" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
	<Button
		type="button"
		className="down-btn"
		title="Move Question Down"
		onclick={() => {
			moveQuestion(1);
		}}
	>
		{#snippet content()}
			<iconify-icon icon="material-symbols:arrow-forward-ios-rounded" rotate="1" width="1.5rem"></iconify-icon>
		{/snippet}
	</Button>
</div>
