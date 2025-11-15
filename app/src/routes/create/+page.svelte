<script lang="ts">
	import { Game, MAX_CATEGORIES } from '$lib/classes/game.svelte';
	import { SelectedCategory } from '$lib/classes/selectedCategory.svelte';
	import Header from '$lib/components/create-page/Header.svelte';
	import Category from '$lib/components/create-page/Category.svelte';
	import URLInput from '$lib/components/create-page/URLInput.svelte';
	import Footer from '$lib/components/create-page/Footer.svelte';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/create-page/Input.svelte';
	import { blur } from 'svelte/transition';
	import { flip } from 'svelte/animate';

	const game = new Game();
	const selectedCategory = new SelectedCategory();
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
						{selectedCategory}
						bind:selectedId
						bind:isQuestionModalHidden
					/>
				</div>
			{/each}
		</aside>
		<main class="create-page__main">
			{#each selectedCategory.questions as question, qIndex}
				<div class="question-answer-pair" transition:blur={{ duration: 300 }}>
					<div class="question-value question-value--{qIndex}">${question.value}</div>
					<Input {game} cId={selectedId} qId={qIndex} type="question" />
					<Input {game} cId={selectedId} qId={qIndex} type="answer" />
				</div>
			{/each}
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
