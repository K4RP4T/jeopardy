<script lang="ts">
	interface Props {
		score: number;
	}

	let { score = $bindable<number>() }: Props = $props();

	function autosave() {
		localStorage.setItem('score', score.toString());
	}
</script>

<button
	class="subtract-button"
	title="Subtract 100"
	onclick={() => {
		score -= 100;
		autosave();
	}}>-$100</button
>
<h1 title="Score" style="color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})">
	{score < 0 ? score.toString()[0] + '$' + score.toString().slice(1) : '$' + score}
</h1>
<button
	class="add-button"
	title="Add 100"
	onclick={() => {
		score += 100;
		autosave();
	}}>+$100</button
>

<style>
	.subtract-button,
	.add-button {
		padding: 0.75rem 1.5rem;
		font-weight: 700;
		background-color: var(--background-dark);
	}

	.subtract-button {
		color: var(--loss);
	}

	.subtract-button:hover {
		color: var(--loss-hover);
	}

	.add-button {
		color: var(--win);
	}

	.add-button:hover {
		color: var(--win-hover);
	}

	.subtract-button:hover,
	.add-button:hover {
		background-color: var(--background-light);
	}
</style>
