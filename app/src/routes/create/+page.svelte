<script lang="ts">
	import { Game, MAX_CATEGORIES } from '$lib/classes/game.svelte';
	import Header from '$lib/components/create-page/Header.svelte';
	import Category from '$lib/components/create-page/Category.svelte';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/create-page/Input.svelte';
	import { blur } from 'svelte/transition';
	import { flip } from 'svelte/animate';
	import QuestionControls from '$lib/components/create-page/QuestionControls.svelte';

	const game = new Game();
	let selectedId = $state<number>(-1);
	let isQuestionModalHidden = $state<boolean>(true);
	let fileInput = $state<HTMLInputElement | null>(null);

	function autosave() {
		localStorage.setItem('create', JSON.stringify(game.get()));
	}

	function addCategory() {
		if (!game.addCategory()) {
			alert(`You can only have up to ${MAX_CATEGORIES} categories.`);
			return;
		}
		autosave();
	}
</script>

<svelte:head>
	<title>Jeopardy! - Creator</title>
</svelte:head>

<div class="create-page">
	<div class="create-page__grid">
		<aside class="create-page__buttons">
			<Button
				type="button"
				className="add-btn"
				title="Add Category"
				disabled={game.categories.length >= MAX_CATEGORIES}
				onclick={addCategory}
			>
				{#snippet content()}
					<iconify-icon icon="material-symbols:add-2-rounded" width="1.5rem"></iconify-icon>
				{/snippet}
			</Button>
			<Button type="button" className="settings-btn" title="Open Settings" onclick={() => {}}>
				{#snippet content()}
					<iconify-icon icon="material-symbols:settings-rounded" width="1.5rem"></iconify-icon>
				{/snippet}
			</Button>
		</aside>
		<header class="create-page__header">
			<Header {game} />
		</header>
		<aside class="create-page__categories">
			{#each game.categories as category, cIndex (category)}
				<div class="category-container" transition:blur={{ duration: 300 }} animate:flip={{ duration: 300 }}>
					<Category
						{game}
						bind:category={game.categories[cIndex]}
						{cIndex}
						bind:selectedId
						bind:isQuestionModalHidden
					/>
				</div>
			{/each}
		</aside>
		<main class="create-page__main">
			{#if selectedId !== -1}
				<div class="question-container" transition:blur={{ duration: 300 }}>
					<div class="question-values">
						{#each game.categories[selectedId].questions as question, qIndex (question)}
							<div class="question-value question-value--{qIndex}">${question.value}</div>
						{/each}
					</div>
					<div class="question-inputs">
						{#each game.categories[selectedId].questions as question, qIndex (question)}
							<div class="question-answer-pair" animate:flip={{ duration: 300 }}>
								<Input {game} cId={selectedId} qId={qIndex} type="question" />
								<Input {game} cId={selectedId} qId={qIndex} type="answer" />
								<QuestionControls {game} cId={selectedId} qId={qIndex} />
							</div>
						{/each}
					</div>
				</div>
			{/if}
		</main>
		<!-- <section class="images-header">
			<URLInput {game} type="win" />
			<URLInput {game} type="tie" />
			<URLInput {game} type="loss" />
		</section> -->
		<!-- <footer class="footer-buttons">
			<Footer {game} {fileInput} />
		</footer> -->
	</div>
</div>
