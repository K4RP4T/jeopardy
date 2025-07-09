<script lang="ts">
	import { goto } from '$app/navigation';
	import { type Game } from '$lib/types/game';
	import loadFile from '$lib/utils/loadFile';

	let game: Game = $state({
		name: '',
		columns: [
			{
				category: '',
				questions: [
					{
						solved: 0,
						value: 100,
						q: '',
						a: '',
						qUrl: '',
						aUrl: '',
						qIsVideo: false,
						aIsVideo: false
					},
					{
						solved: 0,
						value: 200,
						q: '',
						a: '',
						qUrl: '',
						aUrl: '',
						qIsVideo: false,
						aIsVideo: false
					},
					{
						solved: 0,
						value: 300,
						q: '',
						a: '',
						qUrl: '',
						aUrl: '',
						qIsVideo: false,
						aIsVideo: false
					},
					{
						solved: 0,
						value: 400,
						q: '',
						a: '',
						qUrl: '',
						aUrl: '',
						qIsVideo: false,
						aIsVideo: false
					},
					{
						solved: 0,
						value: 500,
						q: '',
						a: '',
						qUrl: '',
						aUrl: '',
						qIsVideo: false,
						aIsVideo: false
					}
				]
			}
		],
		winUrl: '',
		lossUrl: '',
		winIsVideo: false,
		lossIsVideo: false
	});

	let fileInput = $state<HTMLInputElement | null>(null);

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	function loadGame() {
		const gameData = localStorage.getItem('game');
		if (!gameData) {
			alert('Failed loading the game.');
			goto('/');
			return;
		}

		const parsedGame: Game = JSON.parse(gameData);
		if (!parsedGame || !parsedGame.name || !Array.isArray(parsedGame.columns)) {
			alert('Invalid JSON format. Please ensure the JSON file is correct.');
			goto('/');
			return;
		}

		game = parsedGame;
	}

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
	<div class="header-container">
		<div class="game-header">
			<textarea
				id="name-input"
				title="Game Name"
				autocomplete="off"
				maxlength="60"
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
							{
								solved: 0,
								value: 100,
								q: '',
								a: '',
								qUrl: '',
								aUrl: '',
								qIsVideo: false,
								aIsVideo: false
							},
							{
								solved: 0,
								value: 200,
								q: '',
								a: '',
								qUrl: '',
								aUrl: '',
								qIsVideo: false,
								aIsVideo: false
							},
							{
								solved: 0,
								value: 300,
								q: '',
								a: '',
								qUrl: '',
								aUrl: '',
								qIsVideo: false,
								aIsVideo: false
							},
							{
								solved: 0,
								value: 400,
								q: '',
								a: '',
								qUrl: '',
								aUrl: '',
								qIsVideo: false,
								aIsVideo: false
							},
							{
								solved: 0,
								value: 500,
								q: '',
								a: '',
								qUrl: '',
								aUrl: '',
								qIsVideo: false,
								aIsVideo: false
							}
						]
					});
				}}
				><iconify-icon icon="material-symbols:add-2-rounded" width="1.25rem"></iconify-icon></button
			>
		</div>
		<div class="images-header">
			<div class="url-input-container">
				<input
					id="win-image-input"
					class="game-input url-input"
					title="Win {game.winIsVideo ? 'YT Video' : 'Image'} URL"
					type="text"
					autocomplete="off"
					placeholder="Win {game.winIsVideo ? 'YT Video' : 'Image'} URL"
					bind:value={game.winUrl}
				/>
				<button
					class="url-button win"
					title="Toggle Media Type"
					aria-label="Toggle Media Type"
					onclick={() => {
						game.winIsVideo = !game.winIsVideo;
					}}
					><iconify-icon
						icon="material-symbols:{game.winIsVideo ? 'videocam' : 'imagesmode'}-rounded"
						width="1.25rem"
					></iconify-icon>
				</button>
			</div>
			<div class="url-input-container">
				<input
					id="loss-image-input"
					class="game-input url-input"
					title="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
					type="text"
					autocomplete="off"
					placeholder="Loss {game.lossIsVideo ? 'YT Video' : 'Image'} URL"
					bind:value={game.lossUrl}
				/>
				<button
					class="url-button loss"
					title="Toggle Media Type"
					aria-label="Toggle Media Type"
					onclick={() => {
						game.lossIsVideo = !game.lossIsVideo;
					}}
					><iconify-icon
						icon="material-symbols:{game.lossIsVideo ? 'videocam' : 'imagesmode'}-rounded"
						width="1.25rem"
					></iconify-icon>
				</button>
			</div>
		</div>
	</div>
	<div class="game-grid">
		{#each game.columns as column, cIndex (cIndex)}
			<div class="game-column">
				<div class="column-header">
					<textarea
						id="category-input-{cIndex}"
						class="game-input category-input"
						title="Category"
						autocomplete="off"
						maxlength="60"
						placeholder="Category"
						bind:value={column.category}
					></textarea>
					<button
						class="delete-column-button"
						title="Delete Column"
						aria-label="Delete Column"
						disabled={game.columns.length <= 1}
						onclick={() => {
							if (game.columns.length <= 1) {
								alert('You cannot have less than one column.');
								return;
							}
							game.columns.splice(cIndex, 1);
						}}
						><iconify-icon icon="material-symbols:close-rounded" width="1.25rem"></iconify-icon>
					</button>
				</div>
				<div class="item-list">
					{#each column.questions as question, qIndex (qIndex)}
						<div class="item-section">
							<div class="question">
								<textarea
									id="question-input-{cIndex}-{qIndex}"
									class="game-input question-input"
									title="{question.value} Question"
									autocomplete="off"
									placeholder="{question.value} Question"
									bind:value={question.q}
								></textarea>
								<div class="url-input-container">
									<input
										id="question-image-input-{cIndex}-{qIndex}"
										class="game-input url-input"
										title="{question.value} Question {question.qIsVideo ? 'YT Video' : 'Image'} URL"
										type="text"
										autocomplete="off"
										placeholder="{question.value} Question {question.qIsVideo
											? 'YT Video'
											: 'Image'} URL"
										bind:value={question.qUrl}
									/>
									<button
										class="url-button"
										title="Toggle Media Type"
										aria-label="Toggle Media Type"
										onclick={() => {
											question.qIsVideo = !question.qIsVideo;
										}}
										><iconify-icon
											icon="material-symbols:{question.qIsVideo
												? 'videocam'
												: 'imagesmode'}-rounded"
											width="1.25rem"
										></iconify-icon>
									</button>
								</div>
							</div>
							<div class="answer">
								<textarea
									id="answer-input-{cIndex}-{qIndex}"
									class="game-input answer-input"
									title="{question.value} Answer"
									autocomplete="off"
									placeholder="{question.value} Answer"
									bind:value={question.a}
								></textarea>
								<div class="url-input-container">
									<input
										id="answer-image-input-{cIndex}-{qIndex}"
										class="game-input url-input"
										title="{question.value} Answer {question.aIsVideo ? 'YT Video' : 'Image'} URL"
										type="text"
										autocomplete="off"
										placeholder="{question.value} Answer {question.aIsVideo
											? 'YT Video'
											: 'Image'} URL"
										bind:value={question.aUrl}
									/>
									<button
										class="url-button"
										title="Toggle Media Type"
										aria-label="Toggle Media Type"
										onclick={() => {
											question.aIsVideo = !question.aIsVideo;
										}}
										><iconify-icon
											icon="material-symbols:{question.aIsVideo
												? 'videocam'
												: 'imagesmode'}-rounded"
											width="1.25rem"
										></iconify-icon>
									</button>
								</div>
							</div>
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
		<button class="save-game-button" title="Load Game" onclick={() => selectFile()}
			>Load Game</button
		>
		<input
			id="load-game-input"
			type="file"
			accept=".json"
			bind:this={fileInput}
			onchange={async (e) => {
				if (await loadFile(e)) loadGame();
			}}
		/>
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
		padding: 2rem 0;
	}

	#name-input {
		font-size: 1.25rem;
		width: 40rem;
		padding: 0.5rem;
		border: 0.2rem solid var(--text);
		border-right: 0.1rem solid var(--text);
		border-radius: 1rem 0 0 1rem;
		color: var(--text);
		background-color: var(--background);
		resize: vertical;
		min-height: 1.6rem;
	}

	.header-container {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.game-header {
		display: flex;
		flex-direction: row;
	}

	.images-header {
		display: flex;
		flex-direction: column;
	}

	#win-image-input {
		border-radius: 1rem 0 0 0;
		border-bottom: 0.05rem solid var(--text);
	}

	#loss-image-input {
		border-radius: 0 0 0 1rem;
		border-top: 0.05rem solid var(--text);
	}

	#win-image-input,
	#loss-image-input {
		flex: 1;
	}

	.add-column-button {
		font-size: 1.25rem;
		border: 0.2rem solid var(--text);
		border-left: 0.1rem solid var(--text);
		border-radius: 0 1rem 1rem 0;
	}

	.game-grid {
		display: flex;
		flex-direction: row;
		gap: 2rem;
		margin: auto;
		padding: 0 4rem;
	}

	.game-column {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: 20rem;
	}

	.column-header {
		display: flex;
		flex-direction: row;
	}

	.column-header .game-input {
		flex: 1;
	}

	.item-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.item-section {
		display: flex;
		flex-direction: column;
	}

	.question,
	.answer {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.game-input {
		font-size: 0.75rem;
		padding: 0.5rem;
		border: 0.1rem solid var(--text);
		border-radius: 1rem 0 0 1rem;
		color: var(--text);
		background-color: var(--background);
		resize: vertical;
		min-height: 1.6rem;
	}

	.category-input {
		border-right: 0.05rem solid var(--text);
	}

	.question-input {
		border-radius: 1rem 0 0 0;
		border-bottom: none;
	}

	.answer-input {
		border-radius: 0;
		border-top: none;
		border-bottom: none;
	}

	.url-input {
		flex: 1;
		border-radius: 0;
		border-right: 0.05rem solid var(--text);
		min-height: unset;
	}

	.answer .url-input {
		border-radius: 0 0 0 1rem;
	}

	.url-button {
		border-left: 0.05rem solid var(--text);
		border-radius: 0;
	}

	.url-button.win {
		border-radius: 0 1rem 0 0;
		border-bottom: 0.05rem solid var(--text);
	}

	.url-button.loss {
		border-radius: 0 0 1rem 0;
		border-top: 0.05rem solid var(--text);
	}

	.answer .url-button {
		border-radius: 0 0 1rem 0;
	}

	.url-input-container {
		display: flex;
		flex-direction: row;
		align-items: stretch;
	}

	button {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		font-size: 0.75rem;
		padding: 0.5rem;
		border: 0.1rem solid var(--text);
		border-left: 0.05rem solid var(--text);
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

	button:disabled,
	button:disabled:hover {
		cursor: not-allowed;
		opacity: 0.5;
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

	#load-game-input {
		display: none;
	}
</style>
