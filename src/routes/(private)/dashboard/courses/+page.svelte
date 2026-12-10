<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';

	let { data, form } = $props();
	const asNumber = (value: unknown) => Number(value);
</script>

<section class="flex flex-direction-column gap-1">
	<h2>Course management</h2>
	<form method="GET" class="flex gap-0-5">
		<label for="course-search">Search courses</label>
		<input id="course-search" type="search" name="search" value={data.search} />
		<Button type="submit">Search</Button>
	</form>
	{#if data.loadError}<p class="clr-error" role="alert">
			Could not load courses: {data.loadError}
		</p>{/if}
	{#if form?.error}<p class="clr-error" role="status">{form.error}</p>{/if}
	{#if form?.success}<p class="clr-accent" role="status">{form.success}</p>{/if}
	{#each data.courses?.items ?? [] as course (course.courseId)}
		<Card class="flex flex-direction-column gap-0-5">
			<div class="flex align-items-center justify-content-space-between">
				<div>
					<h3>{course.title}</h3>
					<p class="clr-muted">
						Instructor: {course.instructorName} · status {asNumber(course.status)}
					</p>
					<p class="clr-muted">
						{asNumber(course.activeEnrollmentCount)} active enrollments · {asNumber(
							course.moduleCount
						)} modules · {asNumber(course.lessonCount)} lessons · {asNumber(course.openReportCount)} open
						reports
					</p>
				</div>
			</div>
			<form method="POST" action="?/setStatus" use:enhance class="flex align-items-center gap-0-5">
				<input type="hidden" name="courseId" value={course.courseId} />
				<label
					>Status code <input
						name="status"
						type="number"
						step="1"
						value={asNumber(course.status)}
						required
					/></label
				>
				<label>Reason <input name="reason" maxlength="500" /></label>
				<Button type="submit">Update status</Button>
			</form>
		</Card>
	{:else}
		<p class="clr-muted">No courses match this search.</p>
	{/each}
	{#if data.courses}
		<div class="flex align-items-center gap-1">
			<p class="clr-muted fs1">
				Showing {data.courses.items.length} of {asNumber(data.courses.totalCount)} courses (page
				{data.page}).
			</p>
			{#if data.page > 1}
				<a href="?search={encodeURIComponent(data.search)}&page={data.page - 1}">Previous</a>
			{/if}
			{#if data.page * asNumber(data.courses.pageSize) < asNumber(data.courses.totalCount)}
				<a href="?search={encodeURIComponent(data.search)}&page={data.page + 1}">Next</a>
			{/if}
		</div>
	{/if}
</section>
