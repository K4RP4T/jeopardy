<script lang="ts">
	import { Game } from '$lib/classes/game.svelte';
	import { SelectedQuestionCreate as SelectedQuestion } from '$lib/classes/selectedQuestion.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import CreatePageHeader from '$lib/components/CreatePageHeader.svelte';
	import CreatePageCategory from '$lib/components/CreatePageCategory.svelte';
	import CreatePageURLInput from '$lib/components/CreatePageURLInput.svelte';
	import CreatePageFooter from '$lib/components/CreatePageFooter.svelte';
	import valueToColor from '$lib/utils/valueToColor';
	import categoryTemplate from '$lib/utils/categoryTemplate';
	import questionValues from '$lib/utils/questionValues';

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

	let selectedQuestion = $state<SelectedQuestion>({
		category: '',
		value: 0,
		cId: 0,
		qId: 0
	});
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

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game));
	}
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
			{#each questionValues as option}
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
	<header class="game-header">
		<CreatePageHeader bind:game />
	</header>
	<main class="game-grid" style="--columns: {game.columns.length}">
		{#each game.columns as _, cIndex (cIndex)}
			<CreatePageCategory
				bind:game
				bind:column={game.columns[cIndex]}
				index={cIndex}
				bind:selectedQuestion
				bind:selectedId
				bind:isQuestionModalHidden
			/>
		{/each}
	</main>
	<section class="images-header">
		<CreatePageURLInput bind:game type="win" />
		<CreatePageURLInput bind:game type="tie" />
		<CreatePageURLInput bind:game type="loss" />
	</section>
	<footer class="footer-buttons">
		<CreatePageFooter bind:game {fileInput} />
	</footer>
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

	.game-header {
		display: flex;
		flex-direction: row;
		width: 63rem;
	}

	.game-grid {
		display: flex;
		flex-direction: row;
		justify-content: center;
		gap: 1rem;
		width: 88%;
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

	select {
		border-radius: 0.5rem;
		padding: 0.5rem;
		font-size: 1.5rem;
		font-weight: 700;
		box-shadow: none !important;
		transition:
			color 0.3s,
			background-color 0.3s;
	}

	option {
		font-size: 1.5rem;
		font-weight: 700;
	}

	.images-header {
		display: flex;
		flex-direction: column;
		width: 63rem;
	}
</style>
