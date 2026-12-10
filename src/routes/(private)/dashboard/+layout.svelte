<script>
	import '#lib/pages/Dashboard/dashboard.scss';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import AdminAside from '#lib/pages/Dashboard/AdminAside.svelte';
	import CommonAside from '#lib/pages/Dashboard/CommonAside.svelte';
	import RootAside from '#lib/pages/Dashboard/RootAside.svelte';
	import { resolve } from '$app/paths';

	let { children, data } = $props();
</script>

<section class="dashboard-container gap-2">
	<aside class="flex flex-direction-column gap-1">
		<h2>Dashboard</h2>

		{#if data.isAdmin}
			<AdminAside />
		{:else if data.isRoot}
			<RootAside />
		{:else if data.canModerate}
			<LinkButton
				class="button-outline button-flat"
				href={resolve('/(private)/dashboard/moderation')}
			>
				<i class="fa-solid fa-shield-halved"></i>
				Moderation
			</LinkButton>
		{/if}

		<!-- All users no matter the role have this -->
		<CommonAside />
	</aside>
	<div class="dashboard__content">
		{@render children()}
	</div>
</section>

<style>
	@container main (min-width: 120ch) {
		.dashboard-container {
			display: grid;
			grid-template-columns: minmax(12rem, 18%) minmax(0, 1fr);
			align-items: start;
		}
	}
</style>
