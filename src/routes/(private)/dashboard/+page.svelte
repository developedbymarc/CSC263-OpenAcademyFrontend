<script lang="ts">
	import Admin from '#lib/pages/Dashboard/Admin.svelte';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import { resolve } from '$app/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

{#if data.isAdmin}
	<Admin
		report={data.report}
		reportError={data.reportError}
		reportFrom={data.reportFrom}
		reportTo={data.reportTo}
	/>
{:else}
	<section class="flex flex-direction-column gap-1">
		<h2>Welcome{data.firstName ? `, ${data.firstName}` : ''}</h2>
		<p>Your learning dashboard is ready.</p>
		<p>Open an enrolled course to view module progress and complete lessons or quizzes.</p>
		<LinkButton href={resolve('/explore')}>Explore courses</LinkButton>
	</section>
{/if}
