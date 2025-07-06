<h1>JEOPARDY</h1>
<div class="main-buttons">
	<a href="/create">Create Game</a>
	<a href="/load">Load Game</a>
</div>

<style>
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
        border: 0.25rem solid var(--text);
		border-radius: 1rem;
        color: var(--text);
        background-color: var(--background);
        transition: color 0.3s, background-color 0.3s, border-color 0.3s;
	}

    a:hover {
        color: var(--text-hover);
        background-color: var(--background-hover);
        border-color: var(--text-hover);
    }
</style>
