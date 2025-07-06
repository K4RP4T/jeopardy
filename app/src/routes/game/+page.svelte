<script lang="ts">
	$effect.pre(() => {
		const game = localStorage.getItem('game');
		if (game) {
			console.log('Game loaded from localStorage:', JSON.parse(game));
		}
	});
</script>
