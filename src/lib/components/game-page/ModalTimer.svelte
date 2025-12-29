<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		duration: number;
		elapsed: number;
		running: boolean;
		answerQuestion: (correct: boolean) => void;
	}

	let {
		duration,
		elapsed = $bindable<number>(0),
		running = $bindable<boolean>(false),
		answerQuestion
	}: Props = $props();

	let startTime: number;
	let value = $state<number>(0);

	function start() {
		startTime = performance.now();
		animate();
	}

	function animate(now = performance.now()) {
		elapsed = (now - startTime) / 1000;
		value = Math.min((elapsed / duration) * 100, 100);

		if (running && value < 100) {
			requestAnimationFrame(animate);
		} else if (value >= 100) {
			running = false;
			answerQuestion(false);
		}
	}

	onMount(() => {
		start();
	});
</script>

<div class="modal__timer">
	<div class="modal__timer--fill" style="width: {value}%"></div>
</div>
