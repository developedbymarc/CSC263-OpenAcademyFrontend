<script lang="ts">
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import { resolve } from '$app/paths';
</script>

<div class="flex flex-direction-column gap-1">
	<LinkButton class="button-outline button-flat" href={resolve('/(private)/dashboard')}>
		Dashboard
	</LinkButton>
	<LinkButton class="button-outline button-flat" href={resolve('/(private)/dashboard/admins')}>
		<i class="fa-solid fa-user-shield"></i>
		Manage admins
	</LinkButton>
</div>
