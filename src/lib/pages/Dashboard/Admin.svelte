<script lang="ts">
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import TextInput from '#lib/components/Inputs/TextInput.svelte';
	import type { AdminPlatformReportDto } from '#lib/api/models/AdminPlatformReportDto.ts';
	import { resolve } from '$app/paths';

	let {
		report,
		reportError,
		reportFrom,
		reportTo
	}: {
		report: AdminPlatformReportDto | null;
		reportError: string | null;
		reportFrom: string;
		reportTo: string;
	} = $props();
	const asNumber = (value: unknown) => Number(value);
	let reportPending = $state(false);
	$effect(() => {
		if (report !== null || reportError !== null || reportFrom || reportTo) {
			reportPending = false;
		}
	});
</script>

<section class="flex flex-direction-column gap-1">
	<header class="flex align-items-center justify-content-space-between">
		<div>
			<h2>Platform overview</h2>
			<p class="clr-muted">Platform activity and usage report.</p>
		</div>
		<div class="flex gap-0-5">
			<LinkButton href={resolve('/(private)/dashboard/users')}>Manage users</LinkButton>
			<LinkButton href={resolve('/(private)/dashboard/courses')}>Manage courses</LinkButton>
		</div>
	</header>
	<form method="GET" class="flex align-items-center gap-0-5" onsubmit={() => (reportPending = true)}>
		<TextInput label="From" type="date" name="from" value={reportFrom} required />
		<TextInput label="To" type="date" name="to" value={reportTo} required />
		<Button type="submit" loading={reportPending}>Update report</Button>
	</form>

	{#if reportError}
		<p class="clr-error" role="alert">Reports could not be loaded: {reportError}</p>
	{:else if report}
		<div class="admin-metrics">
			<Card
				><p class="clr-muted">Users</p>
				<strong>{asNumber(report.totalUsers)}</strong>
				<p>+{asNumber(report.newUsers)} in period</p></Card
			>
			<Card
				><p class="clr-muted">Courses</p>
				<strong>{asNumber(report.totalCourses)}</strong>
				<p>+{asNumber(report.newCourses)} in period</p></Card
			>
			<Card
				><p class="clr-muted">Enrollments</p>
				<strong>{asNumber(report.totalEnrollments)}</strong>
				<p>+{asNumber(report.newEnrollments)} in period</p></Card
			>
			<Card
				><p class="clr-muted">Lesson completions</p>
				<strong>{asNumber(report.totalLessonCompletions)}</strong>
				<p>{asNumber(report.lessonCompletions)} in period</p></Card
			>
			<Card
				><p class="clr-muted">Quiz attempts</p>
				<strong>{asNumber(report.totalQuizAttempts)}</strong>
				<p>{asNumber(report.quizAttempts)} in period</p></Card
			>
			<Card
				><p class="clr-muted">Open reports</p>
				<strong>{asNumber(report.openReports)}</strong>
				<p>{asNumber(report.newReports)} new in period</p></Card
			>
			<Card
				><p class="clr-muted">Total reports</p>
				<strong>{asNumber(report.totalReports)}</strong>
				<p>{asNumber(report.auditEvents)} audit events in period</p></Card
			>
		</div>

		<section class="flex flex-direction-column gap-0-5">
			<div class="flex align-items-center justify-content-space-between">
				<h3>Recent platform activity</h3>
				<LinkButton
					class="button-outline button-flat"
					href={resolve('/(private)/dashboard/moderation')}>Review moderation</LinkButton
				>
			</div>
			{#each report.recentActivity as activity, index (`${activity.timestamp}-${index}`)}
				<Card class="flex align-items-center justify-content-space-between">
					<div>
						<strong>{activity.action}</strong>
						<p class="clr-muted">{activity.targetType} · {activity.actorEmail ?? 'System'}</p>
					</div>
					<time datetime={new Date(activity.timestamp).toISOString()}
						>{new Date(activity.timestamp).toLocaleString()}</time
					>
				</Card>
			{:else}
				<p class="clr-muted">No recent activity in this period.</p>
			{/each}
		</section>

		<div class="admin-breakdowns">
			{#each [{ title: 'Users by role', values: report.usersByRole }, { title: 'Users by status', values: report.usersByStatus }, { title: 'Courses by status', values: report.coursesByStatus }, { title: 'Enrollments by status', values: report.enrollmentsByStatus }, { title: 'Reports by status', values: report.reportsByStatus }, { title: 'Activity by action', values: report.activityByAction }] as breakdown (breakdown.title)}
				<Card class="flex flex-direction-column gap-0-5">
					<h3>{breakdown.title}</h3>
					{#each breakdown.values as item (item.name)}
						<div class="flex align-items-center justify-content-space-between">
							<span>{item.name}</span><strong>{asNumber(item.count)}</strong>
						</div>
					{:else}
						<p class="clr-muted">No data.</p>
					{/each}
				</Card>
			{/each}
		</div>
	{:else}
		<p class="clr-muted">No report data is available.</p>
	{/if}
</section>

<style>
	.admin-metrics,
	.admin-breakdowns {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
		gap: 1rem;
	}

	.admin-metrics strong {
		font-size: 1.75rem;
	}
</style>
