<script lang="ts">
	let {
		size = '1rem',
		fill = 'currentColor',
		d
	}: { size?: string; fill?: string; d: string } = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
	><path {fill} {d} /></svg
>
