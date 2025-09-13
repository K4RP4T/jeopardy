<script lang="ts">
	import { goto } from '$app/navigation';
	import { Game } from '$lib/classes/game.svelte';
	import { SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import playSound from '$lib/utils/playSound';
	import valueToColor from '$lib/utils/valueToColor';

	let game = $state<Game>({
		name: '',
		columns: [],
		winUrl: '',
		tieUrl: '',
		lossUrl: '',
		winIsVideo: false,
		tieIsVideo: false,
		lossIsVideo: false
	});
	let score = $state<number>(0);
	let selectedQuestion = $state<SelectedQuestion>({
		category: '',
		solved: 0,
		value: 0,
		q: '',
		a: '',
		qUrl: '',
		aUrl: '',
		qIsVideo: false,
		aIsVideo: false,
		cId: 0,
		qId: 0,
		dailyDouble: false
	});
	let isQuestionModalHidden = $state<boolean>(true);
	let isScoreModalHidden = $state<boolean>(true);
	let dailyDouble = $state<{
		cId: number;
		qId: number;
	}>({
		cId: -1,
		qId: -1
	});

	const correctSFX = '/audio/correct.wav';
	const wrongSFX = '/audio/wrong.wav';
	const winSFX = '/audio/win.mp3';
	const lossSFX = '/audio/loss.wav';
	const dailyDoubleSFX = '/audio/dailydouble.mp3';

	const embedUrl = (url: string): string => {
		try {
			const urlObj = new URL(url);
			if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtu.be') {
				return (
					'https://www.youtube.com/embed/' +
					(urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop() || '')
				);
			}
		} catch {
			return '';
		}
		return '';
	};

	function hideQuestionModal() {
		isQuestionModalHidden = true;
		selectedQuestion = {
			category: '',
			solved: 0,
			value: 0,
			q: '',
			a: '',
			qUrl: '',
			aUrl: '',
			qIsVideo: false,
			aIsVideo: false,
			cId: 0,
			qId: 0,
			dailyDouble: false
		};

		if (
			game.columns.every((column) => column.questions.every((question) => question.solved !== 0))
		) {
			if (score > 0) playSound(winSFX);
			if (score < 0) playSound(lossSFX);
			isScoreModalHidden = false;
		}
	}

	function endGame() {
		isScoreModalHidden = true;
		localStorage.removeItem('game');
		localStorage.removeItem('score');
		localStorage.removeItem('dailyDouble');
		goto('/');
	}

	function autosave() {
		localStorage.setItem('game', JSON.stringify(game));
		localStorage.setItem('score', score.toString());
	}

	$effect.pre(() => {
		const gameData = localStorage.getItem('game');
		const savedScore = localStorage.getItem('score');
		const dailyDoubleData = localStorage.getItem('dailyDouble');
		if (!gameData || !savedScore || !dailyDoubleData) {
			alert('Failed loading the game.');
			goto('/');
			return;
		}

		const parsedGame: Game = JSON.parse(gameData);
		if (!parsedGame || !parsedGame.name || !Array.isArray(parsedGame.columns)) {
			alert('Invalid game JSON format. Please ensure the JSON file is correct.');
			goto('/');
			return;
		}

		const parsedDailyDouble = JSON.parse(dailyDoubleData);
		if (
			!parsedDailyDouble ||
			typeof parsedDailyDouble.cId !== 'number' ||
			typeof parsedDailyDouble.qId !== 'number'
		) {
			alert('Invalid daily double format.');
			goto('/');
			return;
		}

		game = parsedGame;
		score = parseInt(savedScore, 10);
		dailyDouble = parsedDailyDouble;
	});
</script>

<Modal
	bind:isHidden={isScoreModalHidden}
	hide={() => endGame()}
	--header-color={`var(--${score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})`}
	--header-color-bg={`var(--${score < 0 ? 'loss-bg' : score > 0 ? 'win-bg' : 'background-dark'})`}
>
	{#snippet icon()}
		<iconify-icon
			icon="material-symbols:sentiment-{score < 0
				? 'sad'
				: score > 0
					? 'excited'
					: 'neutral'}-rounded"
			width="2rem"
		></iconify-icon>
	{/snippet}
	{#snippet header()}
		<span>{game.name}</span>
	{/snippet}
	{#snippet content()}
		<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
			>{score < 0 ? 'YOU LOSE!' : score > 0 ? 'YOU WIN!' : 'TIE...?'}</span
		>
		<span style="font-weight: 700; color: var(--{score < 0 ? 'loss' : score > 0 ? 'win' : 'text'})"
			>{score < 0 ? score.toString()[0] + '$' + score.toString().slice(1) : '$' + score}</span
		>
		{#if score > 0 && game.winUrl}
			{#if game.winIsVideo && embedUrl(game.winUrl)}
				<iframe
					title="Win"
					src={embedUrl(game.winUrl) + '?autoplay=1'}
					allowfullscreen
					allow="autoplay"
					style="width: 54rem; aspect-ratio: 16/9; border: none;"
				></iframe>
			{:else}
				<img src={game.winUrl} alt="Win" style="max-width: 100%; max-height: 65vh;" />
			{/if}
		{:else if score == 0 && game.tieUrl}
			{#if game.tieIsVideo && embedUrl(game.tieUrl)}
				<iframe
					title="Tie"
					src={embedUrl(game.tieUrl) + '?autoplay=1'}
					allowfullscreen
					allow="autoplay"
					style="width: 54rem; aspect-ratio: 16/9; border: none;"
				></iframe>
			{:else}
				<img src={game.tieUrl} alt="Tie" style="max-width: 100%; max-height: 65vh;" />
			{/if}
		{:else if score < 0 && game.lossUrl}
			{#if game.lossIsVideo && embedUrl(game.lossUrl)}
				<iframe
					title="Loss"
					src={embedUrl(game.lossUrl) + '?autoplay=1'}
					allowfullscreen
					allow="autoplay"
					style="width: 54rem; aspect-ratio: 16/9; border: none;"
				></iframe>
			{:else}
				<img src={game.lossUrl} alt="Loss" style="max-width: 100%; max-height: 65vh;" />
			{/if}
		{/if}
	{/snippet}
	{#snippet footer()}
		<button class="modal-button" title="Main Menu" onclick={() => endGame()}>Main Menu</button>
	{/snippet}
</Modal>

<Modal
	bind:isHidden={isQuestionModalHidden}
	hide={hideQuestionModal}
	--header-color={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value, selectedQuestion.dailyDouble) : selectedQuestion.solved === 1 ? 'win' : 'loss'})`}
	--header-color-bg={`var(--${selectedQuestion.solved === 0 ? valueToColor(selectedQuestion.value, selectedQuestion.dailyDouble) : selectedQuestion.solved === 1 ? 'win' : 'loss'}-bg)`}
	--modal-shadow={selectedQuestion.dailyDouble ? '0 0 5rem 1rem var(--gold)' : 'none'}
	--modal-text={selectedQuestion.dailyDouble ? 'var(--gold)' : 'var(--text)'}
	--overlay-color-bg={selectedQuestion.dailyDouble ? 'var(--gold-overlay)' : 'rgba(0, 0, 0, 0.75)'}
>
	{#snippet icon()}
		<span>
			{selectedQuestion.solved === -1 ? '-' : selectedQuestion.solved === 1 ? '+' : ''}
			${selectedQuestion.value}
		</span>
	{/snippet}
	{#snippet header()}
		<span>{selectedQuestion.category}</span>
	{/snippet}
	{#snippet content()}
		{#if selectedQuestion.solved === 0}
			<span>{selectedQuestion.q}</span>
			{#if selectedQuestion.qUrl}
				{#if selectedQuestion.qIsVideo && embedUrl(selectedQuestion.qUrl)}
					<iframe
						title="Visualization of the question"
						src={embedUrl(selectedQuestion.qUrl) + '?autoplay=1'}
						allowfullscreen
						allow="autoplay"
						style="width: 54rem; aspect-ratio: 16/9; border: none;"
					></iframe>
				{:else}
					<img
						src={selectedQuestion.qUrl}
						alt="Visualization of the question"
						style="max-width: 100%; max-height: 65vh;"
					/>
				{/if}
			{/if}
		{:else}
			<span>{selectedQuestion.a}</span>
			{#if selectedQuestion.aUrl}
				{#if selectedQuestion.aIsVideo && embedUrl(selectedQuestion.aUrl)}
					<iframe
						title="Visualization of the answer"
						src={embedUrl(selectedQuestion.aUrl) + '?autoplay=1'}
						allowfullscreen
						allow="autoplay"
						style="width: 54rem; aspect-ratio: 16/9; border: none;"
					></iframe>
				{:else}
					<img
						src={selectedQuestion.aUrl}
						alt="Visualization of the answer"
						style="max-width: 100%; max-height: 65vh;"
					/>
				{/if}
			{/if}
		{/if}
	{/snippet}
	{#snippet footer()}
		{#if selectedQuestion.solved === 0}
			<button
				class="modal-button correct"
				title="Correct!"
				disabled={selectedQuestion.solved !== 0}
				onclick={() => {
					if (selectedQuestion.solved !== 0) return;
					playSound(correctSFX);
					game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].solved = 1;
					selectedQuestion.solved = 1;
					score += selectedQuestion.value;
					autosave();
				}}>Correct!</button
			>
			<button
				class="modal-button wrong"
				title="Wrong!"
				disabled={selectedQuestion.solved !== 0}
				onclick={() => {
					if (selectedQuestion.solved !== 0) return;
					playSound(wrongSFX);
					game.columns[selectedQuestion.cId].questions[selectedQuestion.qId].solved = -1;
					selectedQuestion.solved = -1;
					score -= selectedQuestion.value;
					autosave();
				}}>Wrong!</button
			>
		{:else}
			<button
				class="modal-button"
				title="Continue"
				onclick={() => {
					hideQuestionModal();
				}}>Continue</button
			>
		{/if}
	{/snippet}
</Modal>

<div class="container">
	<header>
		<h1>{game.name}</h1>
	</header>
	<main class="game-grid" style="--columns: {game.columns.length}">
		{#each game.columns as column, cIndex (cIndex)}
			<div class="game-column">
				<div class="category" title="Category">{column.category}</div>
				<div class="question-list">
					{#each column.questions as question, qIndex (qIndex)}
						<button
							class="question-button question-button-{qIndex}"
							style={(question.solved !== 0
								? 'background-color: var(--background-dark); opacity: 0.5;'
								: '') +
								(question.solved === -1
									? 'color: var(--loss);'
									: question.solved === 1
										? 'color: var(--win);'
										: '')}
							title={question.value.toString()}
							onclick={() => {
								if (question.solved !== 0) {
									let multiplier = 1;

									if (cIndex === dailyDouble.cId && qIndex === dailyDouble.qId) {
										multiplier = 2;
									}

									if (question.solved === 1) {
										score -= question.value * multiplier;
									} else {
										score += question.value * multiplier;
									}

									question.solved = 0;
									autosave();
								}

								selectedQuestion = {
									category: column.category,
									solved: question.solved,
									value: question.value,
									q: question.q,
									a: question.a,
									qUrl: question.qUrl,
									aUrl: question.aUrl,
									qIsVideo: question.qIsVideo,
									aIsVideo: question.aIsVideo,
									cId: cIndex,
									qId: qIndex,
									dailyDouble: cIndex === dailyDouble.cId && qIndex === dailyDouble.qId
								};

								if (selectedQuestion.dailyDouble) {
									selectedQuestion.value *= 2;
									selectedQuestion.q = `Daily Double!\n\n${selectedQuestion.q}`;
									playSound(dailyDoubleSFX);
								}

								isQuestionModalHidden = false;
							}}
							>${dailyDouble.cId === cIndex && dailyDouble.qId === qIndex && question.solved !== 0
								? question.value * 2
								: question.value}</button
						>
					{/each}
				</div>
			</div>
		{/each}
	</main>
	<section class="score-buttons">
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
	</section>
	<footer class="main-buttons">
		<button
			class="main-button"
			title="Restart Game"
			onclick={() => {
				if (confirm('Are you sure you want to restart the game?')) {
					game.columns.forEach((column) => {
						column.questions.forEach((question) => {
							question.solved = 0;
						});
					});

					score = 0;

					dailyDouble = {
						cId: Math.floor(Math.random() * game.columns.length),
						qId: Math.floor(Math.random() * 5)
					};

					localStorage.setItem('game', JSON.stringify(game));
					localStorage.setItem('score', '0');
					localStorage.setItem('dailyDouble', JSON.stringify(dailyDouble));
				}
			}}>Restart</button
		>
		<a title="Main Menu" href="/">Main Menu</a>
	</footer>
</div>

<style>
	iconify-icon {
		width: 2rem;
		height: 2rem;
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

	h1 {
		font-weight: 700;
		font-size: 3rem;
		margin: 0;
		text-align: center;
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

	.question-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.category {
		display: flex;
		flex-wrap: wrap;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-size: 2rem;
		font-weight: 500;
		padding: 0.25rem;
		height: calc(2.5rem + 2.5rem * var(--columns));
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-color: var(--background-light);
		box-shadow: inset 0 0 100px 10px var(--background-dark);
		overflow: hidden;
		overflow-wrap: anywhere;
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
			box-shadow 0.3s,
			scale 0.3s;
	}

	button:hover {
		color: var(--text);
		background-color: var(--background-light);
		scale: 1.1;
	}

	button:disabled,
	button:disabled:hover {
		cursor: default;
		opacity: 0.5;
		color: var(--text);
		background-color: var(--background-dark);
		scale: 1;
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
		background-color: var(--body-dark);
		scale: 1;
	}

	.modal-button:first-child {
		border-bottom-left-radius: 0.5rem;
	}

	.modal-button:last-child {
		border-bottom-right-radius: 0.5rem;
	}

	.modal-button.correct {
		color: var(--win);
		background-color: var(--win-bg);
	}

	.modal-button.correct:hover {
		color: var(--win-hover);
		background-color: var(--win-bg-hover);
	}

	.modal-button.wrong {
		color: var(--loss);
		background-color: var(--loss-bg);
	}

	.modal-button.wrong:hover {
		color: var(--loss-hover);
		background-color: var(--loss-bg-hover);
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

	.question-button-0 {
		color: var(--blue);
		background-color: var(--blue-bg);
		box-shadow: inset 0 0 50px -15px var(--blue);
	}

	.question-button-0:hover {
		color: var(--blue-hover);
		background-color: var(--blue-bg-hover);
		box-shadow: none;
	}

	.question-button-1 {
		color: var(--green);
		background-color: var(--green-bg);
		box-shadow: inset 0 0 50px -15px var(--green);
	}

	.question-button-1:hover {
		color: var(--green-hover);
		background-color: var(--green-bg-hover);
		box-shadow: none;
	}

	.question-button-2 {
		color: var(--yellow);
		background-color: var(--yellow-bg);
		box-shadow: inset 0 0 50px -15px var(--yellow);
	}

	.question-button-2:hover {
		color: var(--yellow-hover);
		background-color: var(--yellow-bg-hover);
		box-shadow: none;
	}

	.question-button-3 {
		color: var(--orange);
		background-color: var(--orange-bg);
		box-shadow: inset 0 0 50px -15px var(--orange);
	}

	.question-button-3:hover {
		color: var(--orange-hover);
		background-color: var(--orange-bg-hover);
		box-shadow: none;
	}

	.question-button-4 {
		color: var(--red);
		background-color: var(--red-bg);
		box-shadow: inset 0 0 50px -15px var(--red);
	}

	.question-button-4:hover {
		color: var(--red-hover);
		background-color: var(--red-bg-hover);
		box-shadow: none;
	}

	.score-buttons {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		margin-top: 2rem;
		gap: 1rem;
		width: 40rem;
	}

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

	.main-buttons {
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		width: 40rem;
	}

	a,
	.main-button {
		flex: 1;
		text-decoration: none;
		text-align: center;
		font-size: 2rem;
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 0.5rem;
		color: var(--text);
		background-color: var(--background-light);
		box-shadow: inset 0 0 35px 0 var(--background-dark);
		transition:
			color 0.3s,
			box-shadow 0.3s,
			scale 0.3s;
	}

	a:hover,
	.main-button:hover {
		color: var(--text-hover);
		box-shadow: none;
		background-color: var(--background-light);
		scale: 1.1;
	}
</style>
