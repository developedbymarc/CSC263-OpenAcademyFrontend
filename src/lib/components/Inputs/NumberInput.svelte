<script lang="ts">
	import type { NumberInputProps } from '#lib/types/components/types.ts';
	import { capitalize } from '#lib/utils/utils.ts';
	import './styles.css';

	let {
		value = $bindable(0),
		label,
		name,
		errors,
		placeholder,
		hideLabel,
		min,
		max,
		step,
		...rest
	}: NumberInputProps = $props();
</script>

<div class="inpt-container flex flex-direction-column">
	<label data-hide={hideLabel ?? false} for="{name}-inpt">{label}</label>
	<input id="{name}-inpt" {name} type="number" {placeholder} {min} {max} {step} {...rest} bind:value />
	{#if errors}
		<ul class="inpt-container__errors">
			{#each errors as error, idx (idx)}
				<li>{capitalize(error)}</li>
			{/each}
		</ul>
	{/if}
</div>
