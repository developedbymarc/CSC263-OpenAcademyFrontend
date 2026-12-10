<script lang="ts">
	import type { RadioInputProps } from '#lib/types/components/types.ts';
	import './styles.css';

	let {
		label,
		name,
		value,
		group = $bindable(null),
		required = false,
		disabled = false,
		id = `${name}-${value}`
	}: RadioInputProps = $props();
</script>

<div class="inpt-container">
	<div class="inpt-radio">
		<input {id} {name} {value} type="radio" {required} {disabled} bind:group />
		<label for={id}>{label}</label>
	</div>
</div>
