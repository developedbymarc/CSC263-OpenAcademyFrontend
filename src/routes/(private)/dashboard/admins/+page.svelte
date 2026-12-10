<script lang="ts">
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import StaffForm from '#lib/pages/Dashboard/StaffForm.svelte';
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';

	let { data, form } = $props();
	let pendingAdminId = $state<string | null>(null);
</script>

<section class="flex flex-direction-column gap-1">
	<h2>Admin management</h2>
	<p class="clr-muted">Create and manage administrator accounts.</p>
	{#if data.loadError}
		<p class="clr-error" role="alert">Could not load administrators: {data.loadError}</p>
	{/if}
	{#if form?.error}
		<p class="clr-error" role="alert">{form.error}</p>
	{/if}
	{#if form?.success}
		<p class="clr-accent" role="status">{form.success}</p>
	{/if}

	<section class="flex flex-direction-column gap-0-5">
		<h3>Administrators</h3>
		{#each data.admins ?? [] as admin (admin.userId)}
			<Card class="flex align-items-center justify-content-space-between gap-1">
				<p>
					<strong>{admin.firstName} {admin.lastName}</strong>
					<span class="clr-muted">· {admin.email}</span>
				</p>
				<form
					method="POST"
					action="?/deleteAdmin"
					use:enhanceWithPending={(pending) =>
						(pendingAdminId = pending ? admin.userId : null)}
				>
					<input type="hidden" name="adminId" value={admin.userId} />
					<Button
						type="submit"
						loading={pendingAdminId === admin.userId}
						accent="error"
						class="button-outline button-flat"
					>
						Remove admin
					</Button>
				</form>
			</Card>
		{:else}
			{#if !data.loadError}
				<p class="clr-muted">No admin accounts found.</p>
			{/if}
		{/each}
	</section>

	<StaffForm data={data.adminForm} action="?/createAdmin" title="Create admin" />
</section>
