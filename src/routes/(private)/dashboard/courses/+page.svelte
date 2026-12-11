<script lang="ts">
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import SelectInput from '#lib/components/Inputs/SelectInput.svelte';
	import TextInput from '#lib/components/Inputs/TextInput.svelte';
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';

	let { data, form } = $props();
	let statusUpdatePending = $state<string | null>(null);
	let searchPending = $state(false);
	const courseStatuses = ['Draft', 'Published', 'ModerationHold'];
	$effect(() => {
		if (data.search !== undefined && data.page > 0) searchPending = false;
	});
	const asNumber = (value: unknown) => Number(value);
	const actionHref = (action: string) => {
		const params = new URLSearchParams({ search: data.search, page: String(data.page) });
		if (data.selectedCourse) params.set('courseId', data.selectedCourse.courseId);
		return `?/${action}&${params.toString()}`;
	};
</script>

<section class="flex flex-direction-column gap-1">
	<h2>Course management</h2>
	<form method="GET" class="dashboard-filter-form" onsubmit={() => (searchPending = true)}>
		<TextInput label="Search courses" type="search" name="search" value={data.search} />
		<Button type="submit" loading={searchPending}>Search</Button>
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
						Instructor: {course.instructorName} · status {course.status}
					</p>
					<p class="clr-muted">
						{asNumber(course.activeEnrollmentCount)} active enrollments · {asNumber(
							course.moduleCount
						)} modules · {asNumber(course.lessonCount)} lessons · {asNumber(course.openReportCount)} open
						reports
					</p>
					<a
						href="?search={encodeURIComponent(data.search)}&page={data.page}&courseId={encodeURIComponent(
							course.courseId
						)}"
					>Manage module and lesson status</a>
				</div>
			</div>
			<form
				method="POST"
				action={actionHref('setStatus')}
				use:enhanceWithPending={(pending) =>
					(statusUpdatePending = pending ? course.courseId : null)}
				class="dashboard-course-status-form"
			>
				<input type="hidden" name="courseId" value={course.courseId} />
				<SelectInput
					label="Status"
					id="course-status-{course.courseId}"
					name="status"
					value={course.status}
					options={courseStatuses}
					containerClass="flex-direction-column"
				/>
				<TextInput label="Reason" name="reason" type="text" maxlength={500} />
				<Button type="submit" loading={statusUpdatePending === course.courseId}>Update status</Button>
			</form>
		</Card>
	{:else}
		<p class="clr-muted">No courses match this search.</p>
	{/each}
	{#if data.componentsLoadError}
		<p class="clr-error" role="alert">
			Could not load course components: {data.componentsLoadError}
		</p>
	{/if}
	{#if data.selectedCourse}
		<section class="flex flex-direction-column gap-1">
			<div>
				<h3>Components for {data.selectedCourse.title}</h3>
				<p class="clr-muted">
					Open moderation reports block publishing or restoring a component. A module is visible only
					when its course is published; a lesson also requires its module to be published.
				</p>
			</div>
			{#each data.selectedCourse.modules as module (module.id)}
				<Card class="flex flex-direction-column gap-1">
					<h4>{module.title} · {module.status}</h4>
					<form
						method="POST"
						action={actionHref('setModuleStatus')}
						use:enhanceWithPending={(pending) =>
							(statusUpdatePending = pending ? `module-${module.id}` : null)}
						class="dashboard-course-status-form"
					>
						<input type="hidden" name="moduleId" value={module.id} />
						<SelectInput
							label="Module status"
							id="module-status-{module.id}"
							name="status"
							value={module.status}
							options={courseStatuses}
							containerClass="flex-direction-column"
						/>
						<TextInput label="Audit reason" name="reason" type="text" maxlength={500} />
						<Button
							type="submit"
							loading={statusUpdatePending === `module-${module.id}`}
						>Update module status</Button>
					</form>
					{#each module.lessons as lesson (lesson.id)}
						<div class="flex flex-direction-column gap-0-5">
							<h5>{lesson.title} · {lesson.status}</h5>
							<form
								method="POST"
								action={actionHref('setLessonStatus')}
								use:enhanceWithPending={(pending) =>
									(statusUpdatePending = pending ? `lesson-${lesson.id}` : null)}
								class="dashboard-course-status-form"
							>
								<input type="hidden" name="lessonId" value={lesson.id} />
								<SelectInput
									label="Lesson status"
									id="lesson-status-{lesson.id}"
									name="status"
									value={lesson.status}
									options={courseStatuses}
									containerClass="flex-direction-column"
								/>
								<TextInput label="Audit reason" name="reason" type="text" maxlength={500} />
								<Button
									type="submit"
									loading={statusUpdatePending === `lesson-${lesson.id}`}
								>Update lesson status</Button>
							</form>
						</div>
					{:else}
						<p class="clr-muted">No lessons in this module.</p>
					{/each}
				</Card>
			{:else}
				<p class="clr-muted">This course has no modules.</p>
			{/each}
		</section>
	{/if}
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
