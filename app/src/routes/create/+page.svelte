<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import loadFile from '$lib/utils/loadFile';
	import valueToColor from '$lib/utils/valueToColor';

	const categoryTemplate = {
		category: '',
		questions: [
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
				value: 600,
				q: '',
				a: '',
				qUrl: '',
				aUrl: '',
				qIsVideo: false,
				aIsVideo: false
			},
			{
				solved: 0,
				value: 800,
				q: '',
				a: '',
				qUrl: '',
				aUrl: '',
				qIsVideo: false,
				aIsVideo: false
			},
			{
				solved: 0,
				value: 1000,
				q: '',
				a: '',
				qUrl: '',
				aUrl: '',
				qIsVideo: false,
				aIsVideo: false
			}
		]
	};

	let game = $state<Game>({
		name: '',
		columns: [categoryTemplate],
		winUrl: '',
		tieUrl: '',
		lossUrl: '',
		winIsVideo: false,
		tieIsVideo: false,
		lossIsVideo: false
	});

	interface SelectedQuestion {
		category: string;
		value: number;
		cId: number;
		qId: number;
	}

	let selectedQuestion = $state<SelectedQuestion>({
		category: '',
		value: 0,
		cId: 0,
		qId: 0
	});

	const options = [
		{ id: 0, value: 200 },
		{ id: 1, value: 400 },
		{ id: 2, value: 600 },
		{ id: 3, value: 800 },
		{ id: 4, value: 1000 }
	];
	let selectedId = $state<number>(-1);

	let isQuestionModalHidden = $state<boolean>(true);
	let fileInput = $state<HTMLInputElement | null>(null);

	function hideQuestionModal() {
		isQuestionModalHidden = true;
		selectedQuestion = {
			category: '',
			value: 0,
			cId: 0,
			qId: 0
		};
	}

	function selectFile() {
		if (!fileInput) {
			alert('Something went wrong. Please try again.');
			return;
		}
		fileInput.click();
	}

	function loadGame(onLoad: boolean) {
		const gameData = localStorage.getItem('create');
		if (!gameData) {
			if (!onLoad) alert('Failed loading the game.');
			return;
		}

		const parsedGame: Game = JSON.parse(gameData);
		if (!parsedGame || !Array.isArray(parsedGame.columns)) {
			if (!onLoad) alert('Invalid JSON format. Please ensure the JSON file is correct.');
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

		localStorage.removeItem('create');
	}

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game));
	}

	$effect.pre(() => {
		loadGame(true);
	});
</script>

<Modal
	bind:isHidden={isQuestionModalHidden}
	hide={hideQuestionModal}
	--header-color={`var(--${valueToColor(selectedQuestion.value, false)})`}
	--header-color-bg={`var(--${valueToColor(selectedQuestion.value, false)}-bg)`}
	--modal-color-bg="var(--body-light)"
>
	{#snippet icon()}
		<select
			id="question-value-select"
			class="question-button-{selectedId}"
			bind:value={selectedId}
			onchange={() => {
				const current = game.columns[selectedQuestion.cId].questions[selectedQuestion.qId];
				const target = game.columns[selectedQuestion.cId].questions[selectedId];
				game.columns[selectedQuestion.cId].questions[selectedQuestion.qId] = {
					...target,
					value: current.value
				};
				game.columns[selectedQuestion.cId].questions[selectedId] = {
					...current,
					value: target.value
				};

				selectedQuestion.value = target.value;
				selectedQuestion.qId = selectedId;

				autosave();
			}}
		>
			{#each options as option}
				<option class="question-button-{option.id}" value={option.id}>${option.value}</option>
			{/each}
		</select>
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		<div class="question">
			<textarea
				id="question-input"
				class="game-input question-input"
				title="Question"
				autocomplete="off"
				placeholder="Question"
				bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].q}
				onfocusout={() => {
					autosave();
				}}
			></textarea>
			<div class="url-input-container">
				<input
					id="question-image-input"
					class="game-input url-input"
					title="Question {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId]
						.qIsVideo
						? 'YT Video'
						: 'Image'} URL"
					type="text"
					autocomplete="off"
					placeholder="Question {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId]
						.qIsVideo
						? 'YT Video'
						: 'Image'} URL"
					bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].qUrl}
					onfocusout={() => {
						autosave();
					}}
				/>
				<button
					class="url-button"
					title="Toggle Media Type"
					aria-label="Toggle Media Type"
					onclick={() => {
						game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo =
							!game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].qIsVideo;
						autosave();
					}}
					><iconify-icon
						icon="material-symbols:{game.columns[selectedQuestion.cId].questions[
							selectedQuestion.qId
						].qIsVideo
							? 'videocam'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				</button>
			</div>
		</div>
		<div class="answer">
			<textarea
				id="answer-input"
				class="game-input answer-input"
				title="Answer"
				autocomplete="off"
				placeholder="Answer"
				bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].a}
				onfocusout={() => {
					autosave();
				}}
			></textarea>
			<div class="url-input-container">
				<input
					id="answer-image-input"
					class="game-input url-input"
					title="Answer {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo
						? 'YT Video'
						: 'Image'} URL"
					type="text"
					autocomplete="off"
					placeholder="Answer {game.columns[selectedQuestion.cId].questions[selectedQuestion.qId]
						.aIsVideo
						? 'YT Video'
						: 'Image'} URL"
					bind:value={game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aUrl}
					onfocusout={() => {
						autosave();
					}}
				/>
				<button
					class="url-button"
					title="Toggle Media Type"
					aria-label="Toggle Media Type"
					onclick={() => {
						game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo =
							!game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].aIsVideo;
						autosave();
					}}
					><iconify-icon
						icon="material-symbols:{game.columns[selectedQuestion.cId].questions[
							selectedQuestion.qId
						].aIsVideo
							? 'videocam'
							: 'imagesmode'}-rounded"
						width="1.5rem"
					></iconify-icon>
				</button>
			</div>
		</div>
	{/snippet}
	{#snippet footer()}
		<button
			class="modal-button"
			title="Done"
			onclick={() => {
				hideQuestionModal();
			}}>Done</button
		>
	{/snippet}
</Modal>

<div class="container">
	<div class="game-header">
		<input
			id="name-input"
			class="game-input"
			title="Game Name"
			autocomplete="off"
			maxlength="60"
			placeholder="Game Name"
			bind:value={game.name}
			onfocusout={() => {
				autosave();
			}}
		/>
		<button
			class="add-column-button"
			title="Add Column"
			aria-label="Add Column"
			disabled={game.columns.length >= 8}
			onclick={() => {
				if (game.columns.length >= 8) {
					alert('You can only have up to 8 columns.');
					return;
				}
				game.columns.push(categoryTemplate);
				autosave();
			}}><iconify-icon icon="material-symbols:add-2-rounded" width="1.5rem"></iconify-icon></button
		>
	</div>
	<div class="game-grid" style="--columns: {game.columns.length}">
		{#each game.columns as column, cIndex (cIndex)}
			<div class="game-column">
				<div class="column-buttons">
					<button
						class="left-column-button"
						title="Move Column Left"
						aria-label="Move Column Left"
						disabled={cIndex === 0}
						onclick={() => {
							if (cIndex === 0) {
								alert('You cannot move the first column left.');
								return;
							}
							game.columns.splice(cIndex - 1, 2, game.columns[cIndex], game.columns[cIndex - 1]);
							autosave();
						}}
						><iconify-icon icon="material-symbols:arrow-left-alt-rounded" width="1.5rem"
						></iconify-icon>
					</button>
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
							autosave();
						}}
						><iconify-icon icon="material-symbols:close-rounded" width="1.5rem"></iconify-icon>
					</button>
					<button
						class="right-column-button"
						title="Move Column Right"
						aria-label="Move Column Right"
						disabled={cIndex === game.columns.length - 1}
						onclick={() => {
							if (cIndex === game.columns.length - 1) {
								alert('You cannot move the last column right.');
								return;
							}
							game.columns.splice(cIndex, 2, game.columns[cIndex + 1], game.columns[cIndex]);
							autosave();
						}}
						><iconify-icon icon="material-symbols:arrow-right-alt-rounded" width="1.5rem"
						></iconify-icon>
					</button>
				</div>
				<div class="column-header">
					<textarea
						id="category-input-{cIndex}"
						class="game-input category-input"
						title="Category"
						autocomplete="off"
						maxlength="60"
						placeholder="Category"
						bind:value={column.category}
						onfocusout={() => {
							autosave();
						}}
					></textarea>
				</div>
				<div class="question-list">
					{#each column.questions as question, qIndex (qIndex)}
						<button
							class="question-button question-button-{(question.q || question.qUrl) &&
							(question.a || question.aUrl)
								? qIndex
								: ''}"
							class:filled={question.q}
							title={question.value.toString()}
							onclick={() => {
								selectedQuestion = {
									category: column.category,
									value: question.value,
									cId: cIndex,
									qId: qIndex
								};
								selectedId = qIndex;
								isQuestionModalHidden = false;
							}}>{question.q ? question.q : '$' + question.value}</button
						>
					{/each}
				</div>
			</div>
		{/each}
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
				onfocusout={() => {
					autosave();
				}}
			/>
			<button
				class="url-button win"
				title="Toggle Media Type"
				aria-label="Toggle Media Type"
				onclick={() => {
					game.winIsVideo = !game.winIsVideo;
					autosave();
				}}
				><iconify-icon
					icon="material-symbols:{game.winIsVideo ? 'videocam' : 'imagesmode'}-rounded"
					width="1.5rem"
				></iconify-icon>
			</button>
		</div>
		<div class="url-input-container">
			<input
				id="tie-image-input"
				class="game-input url-input"
				title="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
				type="text"
				autocomplete="off"
				placeholder="Tie {game.tieIsVideo ? 'YT Video' : 'Image'} URL"
				bind:value={game.tieUrl}
				onfocusout={() => {
					autosave();
				}}
			/>
			<button
				class="url-button tie"
				title="Toggle Media Type"
				aria-label="Toggle Media Type"
				onclick={() => {
					game.tieIsVideo = !game.tieIsVideo;
					autosave();
				}}
				><iconify-icon
					icon="material-symbols:{game.tieIsVideo ? 'videocam' : 'imagesmode'}-rounded"
					width="1.5rem"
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
				onfocusout={() => {
					autosave();
				}}
			/>
			<button
				class="url-button loss"
				title="Toggle Media Type"
				aria-label="Toggle Media Type"
				onclick={() => {
					game.lossIsVideo = !game.lossIsVideo;
					autosave();
				}}
				><iconify-icon
					icon="material-symbols:{game.lossIsVideo ? 'videocam' : 'imagesmode'}-rounded"
					width="1.5rem"
				></iconify-icon>
			</button>
		</div>
	</div>
	<div class="main-buttons">
		<button
			title="Save Game"
			onclick={() => {
				if (!game.name) {
					alert('Please name the game.');
					return;
				}
				downloadJson();
			}}
		>
			Save
		</button>
		<button title="Load Game" onclick={() => selectFile()}>Load</button>
		<input
			id="load-game-input"
			type="file"
			accept=".json"
			bind:this={fileInput}
			onchange={async (e) => {
				if (await loadFile(e, 'create')) loadGame(false);
			}}
		/>
		<button
			title="Clear Game"
			onclick={() => {
				if (!confirm('Are you sure you want to clear all data? This action cannot be undone.'))
					return;
				game = {
					name: '',
					columns: [categoryTemplate],
					winUrl: '',
					tieUrl: '',
					lossUrl: '',
					winIsVideo: false,
					tieIsVideo: false,
					lossIsVideo: false
				};
				localStorage.removeItem('create');
			}}>Clear</button
		>
		<a title="Main Menu" href="/">Main Menu</a>
	</div>
</div>

<style>
	iconify-icon {
		width: 1.5rem;
		height: 1.5rem;
	}

	.container {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;
		width: 100%;
		padding: 2rem 0;
	}

	.game-header {
		display: flex;
		flex-direction: row;
		width: 35%;
	}

	#name-input {
		flex: 1;
	}

	.add-column-button,
	.url-button {
		font-size: 1.5rem;
		border-radius: 0 0.5rem 0.5rem 0;
		padding: 0.5rem;
	}

	.column-buttons {
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
	}

	.column-buttons button {
		flex: 1;
		font-size: 1.5rem;
		padding: 0.5rem;
		border-radius: 0;
	}

	.column-buttons button:hover {
		z-index: 1;
	}

	.column-buttons button:first-child {
		border-radius: 0.5rem 0 0 0.5rem;
	}

	.column-buttons button:last-child {
		border-radius: 0 0.5rem 0.5rem 0;
	}

	.game-grid {
		display: flex;
		flex-direction: row;
		justify-content: center;
		gap: 1rem;
		width: 88%;
	}

	.game-column {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: min(22%, calc(88% / var(--columns)));
	}

	.column-header {
		display: flex;
		flex-direction: row;
		height: 8.75rem;
	}

	.column-header .game-input {
		flex: 1;
	}

	.game-input {
		font-size: 1.5rem;
		padding: 0.5rem;
		border: none;
		border-radius: 0.5rem 0 0 0.5rem;
		color: var(--text);
		background-color: var(--background-dark);
		resize: none;
	}

	.game-input:focus,
	button:focus {
		z-index: 1;
	}

	.category-input {
		border-radius: 0.5rem;
	}

	.question-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	button {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		font-size: 2rem;
		font-weight: 500;
		padding: 1rem;
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-color: var(--background-dark);
		cursor: pointer;
		transition:
			color 0.3s,
			background-color 0.3s,
			scale 0.3s;
	}

	button:hover {
		color: var(--text-hover);
		background-color: var(--background-light);
		scale: 1.1;
	}

	.modal-button {
		flex: 1;
		border-radius: 0;
		padding: 1rem;
		transition:
			color 0.3s,
			background-color 0.3s;
	}

	.modal-button:hover {
		color: var(--text-hover);
		background-color: var(--background-light);
		scale: 1;
	}

	.modal-button:first-child {
		border-bottom-left-radius: 0.5rem;
	}

	.modal-button:last-child {
		border-bottom-right-radius: 0.5rem;
	}

	.question,
	.answer {
		display: flex;
		flex-direction: column;
		width: 100%;
		border-radius: 0.5rem;
		background-color: var(--background-dark);
	}

	.question-input,
	.answer-input {
		border-radius: 0.5rem 0.5rem 0 0;
		height: 8rem;
	}

	#question-image-input,
	#answer-image-input {
		border-radius: 0 0 0 0.5rem;
	}

	.question .url-button,
	.answer .url-button {
		border-radius: 0 0 0.5rem 0;
	}

	.images-header {
		display: flex;
		flex-direction: column;
		width: 35%;
	}

	.url-input {
		flex: 1;
		border-radius: 0;
	}

	.url-button.win {
		border-radius: 0 0.5rem 0 0;
	}

	.url-button.tie {
		border-radius: 0;
	}

	.url-button.loss {
		border-radius: 0 0 0.5rem 0;
	}

	.url-input-container {
		display: flex;
		flex-direction: row;
		align-items: stretch;
	}

	#win-image-input {
		border-radius: 0.5rem 0 0 0;
	}

	#loss-image-input {
		border-radius: 0 0 0 0.5rem;
	}

	.main-buttons {
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		width: 35%;
	}

	.main-buttons button,
	.main-buttons a {
		flex: 1;
		text-decoration: none;
		text-align: center;
		font-size: 1.5rem;
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-image: radial-gradient(var(--background-light), var(--background-dark));
		transition:
			color 0.3s,
			scale 0.3s;
	}

	.main-buttons button:hover,
	.main-buttons a:hover {
		color: var(--text-hover);
		background-image: none;
		background-color: var(--background-light);
		scale: 1.1;
	}

	button:disabled,
	button:disabled:hover {
		cursor: not-allowed;
		opacity: 0.5;
		color: var(--text);
		background-image: none;
		background-color: var(--background-dark);
		scale: 1;
	}

	.question-button {
		display: inline-block;
		text-align: center;
		text-overflow: ellipsis;
		overflow: hidden;
		white-space: normal;
		width: 100%;
		font-weight: 700;
		height: 5.5rem;
	}

	.question-button:hover {
		scale: 1.05;
	}

	.question-button.filled {
		font-size: 1rem;
		padding: 0.25rem;
	}

	.question-button-0 {
		color: var(--blue);
		background-color: var(--blue-bg);
	}

	.question-button-0:hover {
		color: var(--blue-hover);
		background-color: var(--blue-bg-hover);
	}

	select.question-button-0 {
		border: 2px solid var(--blue);
	}

	.question-button-1 {
		color: var(--green);
		background-color: var(--green-bg);
	}

	.question-button-1:hover {
		color: var(--green-hover);
		background-color: var(--green-bg-hover);
	}

	select.question-button-1 {
		border: 2px solid var(--green);
	}

	.question-button-2 {
		color: var(--yellow);
		background-color: var(--yellow-bg);
	}

	.question-button-2:hover {
		color: var(--yellow-hover);
		background-color: var(--yellow-bg-hover);
	}

	select.question-button-2 {
		border: 2px solid var(--yellow);
	}

	.question-button-3 {
		color: var(--orange);
		background-color: var(--orange-bg);
	}

	.question-button-3:hover {
		color: var(--orange-hover);
		background-color: var(--orange-bg-hover);
	}

	select.question-button-3 {
		border: 2px solid var(--orange);
	}

	.question-button-4 {
		color: var(--red);
		background-color: var(--red-bg);
	}

	.question-button-4:hover {
		color: var(--red-hover);
		background-color: var(--red-bg-hover);
	}

	select.question-button-4 {
		border: 2px solid var(--red);
	}

	select {
		border-radius: 0.5rem;
		padding: 0.5rem;
		font-size: 1.5rem;
		font-weight: 700;
		transition:
			color 0.3s,
			background-color 0.3s;
	}

	option {
		font-size: 1.5rem;
		font-weight: 700;
	}

	#load-game-input {
		display: none;
	}
</style>
