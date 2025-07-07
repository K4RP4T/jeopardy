<script lang="ts">
	import { goto } from '$app/navigation';
	import { type Game } from '$lib/game';

	let game: Game = $state({ name: '', columns: [] });

	function downloadJson() {
		const blob = new Blob([JSON.stringify(game)], { type: 'application/json;charset=utf-8;' });

		const element = document.createElement('a');
		element.href = URL.createObjectURL(blob);
		element.setAttribute('download', game.name ? `${game.name}.json` : 'jeopardy.json');

		element.style.display = 'none';
		document.body.appendChild(element);

		element.click();

		document.body.removeChild(element);
		URL.revokeObjectURL(element.href);
	}
</script>

<div class="container">
	<div class="game-header">
		<textarea
			id="name-input"
			title="Game Name"
			autocomplete="off"
			maxlength="64"
			rows="1"
			placeholder="Game Name"
			bind:value={game.name}
		></textarea>
		<button
			class="add-column-button"
			title="Add Column"
			aria-label="Add Column"
			disabled={game.columns.length >= 10}
			onclick={() => {
				if (game.columns.length >= 10) {
					alert('You can only have up to 10 columns.');
					return;
				}
				game.columns.push({
					category: '',
					questions: [
						{ value: 100, text: '', answer: '' },
						{ value: 200, text: '', answer: '' },
						{ value: 300, text: '', answer: '' },
						{ value: 400, text: '', answer: '' },
						{ value: 500, text: '', answer: '' }
					]
				});
			}}
			><svg xmlns="http://www.w3.org/2000/svg" width="1.25rem" height="1.25rem" viewBox="0 0 24 24"
				><path
					fill="currentColor"
					d="M12 21q-.425 0-.712-.288T11 20v-7H4q-.425 0-.712-.288T3 12t.288-.712T4 11h7V4q0-.425.288-.712T12 3t.713.288T13 4v7h7q.425 0 .713.288T21 12t-.288.713T20 13h-7v7q0 .425-.288.713T12 21"
				/></svg
			></button
		>
	</div>
	<div class="game-grid">
		{#each game.columns as column, cIndex (cIndex)}
			<div class="game-column">
				<div class="column-header">
					<textarea
						id="category-input-{cIndex}"
						class="game-input"
						title="Category"
						autocomplete="off"
						maxlength="64"
						placeholder="Category"
						bind:value={column.category}
					></textarea>
					<button
						class="delete-column-button"
						title="Delete Column"
						aria-label="Delete Column"
						onclick={() => game.columns.splice(cIndex, 1)}
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="1rem" height="1rem" viewBox="0 0 24 24"
							><path
								fill="currentColor"
								d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z"
							/></svg
						>
					</button>
				</div>
				<div class="question-list">
					{#each column.questions as question, qIndex (qIndex)}
						<div class="question-item">
							<textarea
								id="question-input-{cIndex}-{qIndex}"
								class="game-input"
								title="{question.value} Question"
								autocomplete="off"
								placeholder="{question.value} Question"
								bind:value={question.text}
							></textarea>
							<textarea
								id="answer-input-{cIndex}-{qIndex}"
								class="game-input"
								title="{question.value} Answer"
								autocomplete="off"
								placeholder="{question.value} Answer"
								bind:value={question.answer}
							></textarea>
						</div>
					{/each}
				</div>
			</div>
		{/each}
	</div>
	<div class="buttons">
		<button
			class="save-game-button"
			title="Save Game"
			disabled={!game.name || game.columns.length === 0}
			onclick={() => {
				if (!game.name || game.columns.length === 0) {
					alert('Please enter a game name and add at least one column.');
					return;
				}
				downloadJson();
			}}
		>
			Save Game
		</button>
		<a
			title="Main Menu"
			href="/"
			onclick={(e) => {
				if (game.name || game.columns.length > 0) {
					confirm('Are you sure you want to leave? All unsaved progress will be lost.')
						? goto('/')
						: e.preventDefault();
				}
			}}>Main Menu</a
		>
	</div>
</div>

<style>
	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;
		width: 100%;
		padding: 3rem 0;
	}

	#name-input {
		font-size: 1.25rem;
		width: 40rem;
		padding: 0.5rem 0.5rem;
		border: 0.2rem solid var(--text);
		border-radius: 1rem 0 0 1rem;
		color: var(--text);
		background-color: var(--background);
		resize: vertical;
		min-height: 1.6rem;
	}

	.game-header {
		display: flex;
		flex-direction: row;
		gap: 0.5rem;
	}

	.add-column-button {
		font-size: 1.25rem;
		border: 0.2rem solid var(--text);
		border-radius: 0 1rem 1rem 0;
	}

	.game-grid {
		display: flex;
		flex-direction: row;
		gap: 3rem;
		margin: auto;
		padding: 0 4rem 0;
	}

	.game-column {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		width: 20rem;
	}

	.column-header {
		display: flex;
		flex-direction: row;
		gap: 0.5rem;
	}

	.column-header .game-input {
		flex: 1;
	}

	.question-list {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.question-item {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.game-input {
		font-size: 0.75rem;
		padding: 0.5rem 0.5rem;
		border: 0.1rem solid var(--text);
		border-radius: 1rem 0 0 1rem;
		color: var(--text);
		background-color: var(--background);
		resize: vertical;
		min-height: 1.6rem;
	}

	button {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		font-size: 0.75rem;
		padding: 0.5rem 0.5rem;
		border: 0.1rem solid var(--text);
		border-radius: 0 1rem 1rem 0;
		color: var(--text);
		background-color: var(--background);
		cursor: pointer;
		transition:
			color 0.3s,
			background-color 0.3s,
			border-color 0.3s,
			scale 0.3s;
	}

	button:hover {
		color: var(--text-hover);
		background-color: var(--background-hover);
		border-color: var(--text-hover);
		scale: 1.1;
	}

	button:disabled {
		cursor: not-allowed;
		opacity: 0.5;
	}

	button:disabled:hover {
		color: var(--text);
		background-color: var(--background);
		border-color: var(--text);
		scale: 1;
	}

	.buttons {
		display: flex;
		flex-direction: row;
		gap: 1rem;
	}

	.save-game-button {
		font-size: 1.25rem;
		border: 0.2rem solid var(--text);
		border-radius: 1rem;
		padding: 0.75rem 1.5rem;
	}

	a {
		text-decoration: none;
		font-size: 1.25rem;
		padding: 0.75rem 1.5rem;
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

	textarea::-webkit-scrollbar {
		width: 0.5rem;
	}

	::-webkit-scrollbar-track {
		background: var(--background-hover);
		border-radius: 0;
	}

	textarea::-webkit-scrollbar-corner {
		background: var(--background-hover);
		border-radius: 0;
	}

	::-webkit-scrollbar-thumb {
		background: var(--text);
		border-radius: 0;
	}

	::-webkit-scrollbar-thumb:hover {
		background: var(--text-hover);
	}
</style>
