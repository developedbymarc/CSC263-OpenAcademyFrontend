<script lang="ts">
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import TextAreaInput from '#lib/components/Inputs/TextAreaInput.svelte';
	import TextInput from '#lib/components/Inputs/TextInput.svelte';
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';

	let { data, form } = $props();
	let pendingAction = $state<string | null>(null);
	const asNumber = (value: unknown) => Number(value);
	const pendingFor = (action: string) => (pending: boolean) => {
		pendingAction = pending ? action : null;
	};
</script>

<section class="flex flex-direction-column gap-1">
	<h2>Content moderation</h2>
	<p class="clr-muted">Review flagged cases, document decisions, and track escalations.</p>
	{#if data.loadError}<p class="clr-error" role="alert">
			Some moderation data could not be loaded: {data.loadError}
		</p>{/if}
	{#if form?.error}<p class="clr-error" role="status">{form.error}</p>{/if}
	{#if form?.success}<p class="clr-accent" role="status">{form.success}</p>{/if}

	<section class="flex flex-direction-column gap-0-5">
		<h3>Banned words</h3>
		<p class="clr-muted">Words added here are used by the backend automoderation filter.</p>
		{#if data.bannedWordsLoadError}
			<p class="clr-error" role="alert">Could not load banned words: {data.bannedWordsLoadError}</p>
		{/if}
		<form
			method="POST"
			action="?/addBannedWord"
			use:enhanceWithPending={(pending) => (pendingAction = pending ? 'add-banned-word' : null)}
			class="flex align-items-end gap-1"
		>
			<TextInput label="Word or phrase" name="word" type="text" required />
			<Button type="submit" loading={pendingAction === 'add-banned-word'}>Add banned word</Button>
		</form>
		<ul class="flex flex-direction-column gap-0-5">
			{#each data.bannedWords as bannedWord (asNumber(bannedWord.id))}
				<li class="flex align-items-center gap-1">
					<span>{bannedWord.word}</span>
					<form
						method="POST"
						action="?/deleteBannedWord"
						use:enhanceWithPending={(pending) =>
							(pendingAction = pending ? `delete-word-${asNumber(bannedWord.id)}` : null)}
					>
						<input type="hidden" name="wordId" value={asNumber(bannedWord.id)} />
						<Button
							type="submit"
							loading={pendingAction === `delete-word-${asNumber(bannedWord.id)}`}
							accent="error"
							class="button-outline button-flat">Remove</Button
						>
					</form>
				</li>
			{:else}
				<li class="clr-muted">No banned words have been added.</li>
			{/each}
		</ul>
	</section>

	<section class="flex flex-direction-column gap-0-5">
		<h3>Flagged case alerts</h3>
		{#each data.alerts as alert (alert.id)}
			<Card class="dashboard-activity-row">
				<div>
					<strong>{alert.contentType ?? 'Content'} flagged</strong>
					<p class="clr-muted">
						Case {asNumber(alert.reportId)} · content {alert.contentId ?? 'unknown'} · {new Date(
							alert.createdAt
						).toLocaleString()}
					</p>
					<p>{alert.readAt ? 'Read' : 'Unread'}</p>
				</div>
				{#if !alert.readAt}
					<form
						method="POST"
						action="?/markRead"
						use:enhanceWithPending={pendingFor(`read-${alert.id}`)}
					>
						<input type="hidden" name="alertId" value={asNumber(alert.id)} />
						<Button
							type="submit"
							loading={pendingAction === `read-${alert.id}`}
							class="button-outline button-flat"
						>Mark read</Button>
					</form>
				{/if}
			</Card>
		{:else}
			<p class="clr-muted">No moderation alerts.</p>
		{/each}
	</section>

	<section class="flex flex-direction-column gap-0-5">
		<h3>Cases</h3>
		{#each data.reports as report (report.id)}
			<Card class="flex flex-direction-column gap-0-5">
				<div class="flex align-items-center justify-content-space-between">
					<div>
						<strong
							>Case {asNumber(report.id)} · {report.contentType ?? 'Content'}
							{report.contentId ?? ''}</strong
						>
						<p class="clr-muted">
							Reported {new Date(report.createdAt).toLocaleString()} · reason {report.reason}
						</p>
						{#if report.description}<p>{report.description}</p>{/if}
						<p class="clr-muted">
							{report.closedAt
								? `Resolved ${new Date(report.closedAt).toLocaleString()}: ${report.closureNote ?? ''}`
								: report.elevatedToId
									? `Escalated to admin ${report.elevatedToId}`
									: report.assignedToId
										? `Assigned to ${report.assignedToId}`
										: 'Unassigned'}
						</p>
					</div>
				</div>
				{#if !report.closedAt}
					<div class="flex flex-direction-column gap-0-5">
						{#if !data.isAdmin && !report.assignedToId}
							<form
								method="POST"
								action="?/claim"
								use:enhanceWithPending={pendingFor(`claim-${report.id}`)}
							>
								<input type="hidden" name="reportId" value={asNumber(report.id)} />
								<Button
									type="submit"
									loading={pendingAction === `claim-${report.id}`}
									class="button-outline button-flat"
								>Claim case</Button>
							</form>
						{/if}
						<form
							method="POST"
							action="?/resolve"
							use:enhanceWithPending={pendingFor(`resolve-${report.id}`)}
							class="dashboard-decision-form flex flex-direction-column gap-0-5"
						>
							<input type="hidden" name="reportId" value={asNumber(report.id)} />
							<div class="dashboard-decision inpt-container flex flex-direction-column">
								<label for="decision-{report.id}">Decision</label>
								<select id="decision-{report.id}" name="reason" required>
									<option value="" disabled selected>Select a decision</option>
									<option value="Resolved">Resolved</option>
									<option value="Spam">Spam</option>
									<option value="Other">Other</option>
								</select>
							</div>
							<TextAreaInput
								label="Decision note"
								name="note"
								rows={2}
								required={data.isAdmin}
								maxlength={2000}
							/>
							<div><Button type="submit" loading={pendingAction === `resolve-${report.id}`}>Document decision and resolve</Button></div>
						</form>
						{#if !data.isAdmin}
							<form
								method="POST"
								action="?/escalate"
								use:enhanceWithPending={pendingFor(`escalate-${report.id}`)}
								class="dashboard-escalation-form"
							>
								<input type="hidden" name="reportId" value={asNumber(report.id)} />
								<TextInput
									label="Escalate to admin ID"
									name="adminId"
									type="text"
									required
								/>
								<Button
									type="submit"
									loading={pendingAction === `escalate-${report.id}`}
									class="button-outline button-flat"
								>Escalate</Button>
							</form>
						{/if}
					</div>
				{/if}
			</Card>
		{:else}
			<p class="clr-muted">No flagged cases are waiting for review.</p>
		{/each}
	</section>
</section>
