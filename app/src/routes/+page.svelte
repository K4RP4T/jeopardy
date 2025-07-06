<div class="container">
	<h1>Jeopardy!</h1>
	<div class="main-buttons">
		<a title="Create Game" href="/create">Create Game</a>
		<a title="Load Game" href="/load">Load Game</a>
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

	a {
		text-decoration: none;
		font-weight: 500;
		padding: 1rem 2rem;
		border: 0.2rem solid var(--text);
		border-radius: 1rem;
		color: var(--text);
		background-color: var(--background);
		transition:
			color 0.3s,
			background-color 0.3s,
			border-color 0.3s,
			scale 0.3s;
	}

	a:hover {
		color: var(--text-hover);
		background-color: var(--background-hover);
		border-color: var(--text-hover);
		scale: 1.1;
	}
</style>
