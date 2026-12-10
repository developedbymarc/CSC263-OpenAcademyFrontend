<script lang="ts">
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import SelectInput from '#lib/components/Inputs/SelectInput.svelte';
	import TextInput from '#lib/components/Inputs/TextInput.svelte';
	import StaffForm from '#lib/pages/Dashboard/StaffForm.svelte';
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';

	let { data, form: actionData } = $props();
	let pendingAction = $state<string | null>(null);
	let searchPending = $state(false);
	const userStatuses = ['Active', 'Disabled'];
	$effect(() => {
		if (data.search !== undefined && data.page > 0) searchPending = false;
	});
	const asNumber = (value: unknown) => Number(value);
</script>

{#snippet people(
	list: { userId: string; firstName: string; lastName: string; email: string }[],
	action: string
)}
	<div class="flex flex-direction-column gap-1">
		{#each list as p (p.userId)}
			<Card class="flex align-items-center justify-content-space-between">
				<p>{p.firstName} {p.lastName} <span class="clr-muted">· {p.email}</span></p>
				<form
					method="POST"
					{action}
					use:enhanceWithPending={(pending) =>
						(pendingAction = pending ? `remove-${p.userId}` : null)}
				>
					<input type="hidden" name="id" value={p.userId} />
					<Button
						type="submit"
						loading={pendingAction === `remove-${p.userId}`}
						accent="error"
						class="button-outline button-flat"
					>Remove</Button>
				</form>
			</Card>
		{:else}
			<p class="clr-muted">None yet.</p>
		{/each}
	</div>
{/snippet}

<div class="flex flex-direction-column gap-2">
	<h2>Users</h2>
	{#if data.loadError}<p class="clr-error">{data.loadError}</p>{/if}
	{#if actionData?.error}<p class="clr-error">{actionData.error}</p>{/if}
	{#if actionData?.success}<p class="clr-accent" role="status">{actionData.success}</p>{/if}

	<section class="flex flex-direction-column gap-1">
		<h3>Accounts</h3>
		<form method="GET" class="flex align-items-center gap-0-5" onsubmit={() => (searchPending = true)}>
			<TextInput label="Search users" type="search" name="search" value={data.search} />
			<Button type="submit" loading={searchPending}>Search</Button>
		</form>
		{#each data.accounts?.items ?? [] as account (account.userId)}
			<Card class="flex flex-direction-column gap-0-5">
				<div class="flex align-items-center justify-content-space-between">
					<div>
						<strong>{account.firstName} {account.lastName}</strong>
						<p class="clr-muted">
							{account.email} · {account.roles.join(', ')} · status {account.status}
						</p>
						<p class="clr-muted fs1">
							{asNumber(account.ownedCourseCount)} courses · {asNumber(
								account.activeEnrollmentCount
							)}/{asNumber(account.enrollmentCount)} active enrollments · {asNumber(
								account.openReportCount
							)} open reports
						</p>
						{#if account.statusUpdatedReason}<p class="clr-muted fs1">
								Status note: {account.statusUpdatedReason}
							</p>{/if}
					</div>
				</div>
				{#if account.userId === data.currentUserId || account.roles.some((role) => ['Admin', 'Root'].includes(role))}
					<p class="clr-muted">This account cannot be changed here.</p>
				{:else}
				<div class="flex gap-0-5">
					<form
						method="POST"
						action="?/setUserStatus"
						use:enhanceWithPending={(pending) =>
							(pendingAction = pending ? `status-${account.userId}` : null)}
						class="flex align-items-center gap-0-5"
					>
						<input type="hidden" name="userId" value={account.userId} />
						<SelectInput
							label="Status"
							id="user-status-{account.userId}"
							name="status"
							value={account.status}
							options={userStatuses}
						/>
						<TextInput label="Reason" name="reason" type="text" maxlength={500} />
						<Button type="submit" loading={pendingAction === `status-${account.userId}`}>Update status</Button>
					</form>
					<form
						method="POST"
						action="?/deleteUser"
						use:enhanceWithPending={(pending) =>
							(pendingAction = pending ? `delete-${account.userId}` : null)}
					>
						<input type="hidden" name="userId" value={account.userId} />
						<Button
							type="submit"
							loading={pendingAction === `delete-${account.userId}`}
							accent="error"
							class="button-outline button-flat"
							>Remove account</Button
						>
					</form>
				</div>
				{/if}
			</Card>
		{:else}
			<p class="clr-muted">No matching accounts.</p>
		{/each}
		{#if data.accounts}
			<div class="flex align-items-center gap-1">
				<p class="clr-muted fs1">
					Showing {data.accounts.items.length} of {asNumber(data.accounts.totalCount)} accounts (page
					{data.page}).
				</p>
				{#if data.page > 1}
					<a href="?search={encodeURIComponent(data.search)}&page={data.page - 1}">Previous</a>
				{/if}
				{#if data.page * asNumber(data.accounts.pageSize) < asNumber(data.accounts.totalCount)}
					<a href="?search={encodeURIComponent(data.search)}&page={data.page + 1}">Next</a>
				{/if}
			</div>
		{/if}
	</section>

	<h3>Moderators</h3>
	{@render people(data.moderators, '?/deleteModerator')}
	<StaffForm data={data.moderatorForm} action="?/createModerator" title="Create moderator" />

	{#if data.admins}
		<h3>Admins</h3>
		{@render people(data.admins, '?/deleteAdmin')}
		<StaffForm data={data.adminForm} action="?/createAdmin" title="Create admin" />
	{/if}
</div>
