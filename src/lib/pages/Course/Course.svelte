<script lang="ts">
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';
	import Button from '#lib/components/Button/Button.svelte';
	import { resolve } from '$app/paths';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import TextAreaInput from '#lib/components/Inputs/TextAreaInput.svelte';
	import TextInput from '#lib/components/Inputs/TextInput.svelte';
	import type { ICourseDetail } from '#lib/types/entities/course.ts';
	import type { CourseProgressDto } from '#lib/api/models/CourseProgressDto.ts';

	let {
		course,
		progress = null,
		progressError = null,
		canViewStudentProgress = false,
		canRequestCertificate = false,
		actionData = null,
		certificateHtml,
		certificateError = null
	}: {
		course: ICourseDetail;
		progress?: CourseProgressDto | null;
		progressError?: string | null;
		canViewStudentProgress?: boolean;
		canRequestCertificate?: boolean;
		actionData?: {
			courseStatus?: string;
			courseActionError?: string;
			courseActionSuccess?: string;
		} | null;
		certificateHtml?: string;
		certificateError?: string | null;
	} = $props();

	let certificatePending = $state(false);
	let courseActionPending = $state<string | null>(null);
	const asNumber = (value: unknown) => Number(value);
	const firstLesson = $derived(
		[...course.modules]
			.sort((a, b) => a.order - b.order)
			.flatMap((m) => [...m.lessons].sort((a, b) => a.order - b.order))[0]
	);
</script>

<article class="flex flex-direction-column gap-1-5">
	<h2>{course.title}</h2>
	<p>{course.description}</p>
	{#if course.categories.length > 0}
		<p class="clr-muted fs1">{course.categories.map((c) => c.name).join(' · ')}</p>
	{/if}

	{#if canViewStudentProgress}
		<section class="course-management flex flex-direction-column gap-1">
			<h3>Manage course</h3>
			{#if actionData?.courseStatus}
				<p>
					Status:
					<span
						class="course-status-badge"
						class:published={actionData.courseStatus === 'Published'}
					>
						{actionData.courseStatus}
					</span>
				</p>
			{/if}
			{#if actionData?.courseActionError}
				<p class="clr-error" role="alert">{actionData.courseActionError}</p>
			{/if}
			{#if actionData?.courseActionSuccess}
				<p class="clr-accent" role="status">{actionData.courseActionSuccess}</p>
			{/if}
			<form
				method="POST"
				action="?/updateCourse"
				use:enhanceWithPending={(pending) => (courseActionPending = pending ? 'update' : null)}
				class="flex flex-direction-column gap-1"
			>
				{#each course.categories as category (category.id)}
					<input type="hidden" name="categoryIds" value={category.id} />
				{/each}
				<TextInput label="Course title" name="title" type="text" value={course.title} required />
				<TextAreaInput
					label="Course description"
					name="description"
					value={course.description}
					required
				/>
				<div>
					<Button type="submit" loading={courseActionPending === 'update'}
						>Save course details</Button
					>
				</div>
			</form>
			<form
				method="POST"
				action="?/addModule"
				use:enhanceWithPending={(pending) => (courseActionPending = pending ? 'add-module' : null)}
				class="flex flex-direction-column gap-1"
			>
				<h4>Add module</h4>
				<input type="hidden" name="order" value={course.modules.length} />
				<TextInput label="Module title" name="title" type="text" required />
				<TextAreaInput label="Module description" name="description" required />
				<div>
					<Button type="submit" loading={courseActionPending === 'add-module'}>Add module</Button>
				</div>
			</form>
			<div class="flex gap-1">
				<form
					method="POST"
					action="?/publishCourse"
					use:enhanceWithPending={(pending) => (courseActionPending = pending ? 'publish' : null)}
				>
					<Button type="submit" loading={courseActionPending === 'publish'}>Publish course</Button>
				</form>
				<form
					method="POST"
					action="?/unpublishCourse"
					use:enhanceWithPending={(pending) => (courseActionPending = pending ? 'unpublish' : null)}
				>
					<Button
						type="submit"
						loading={courseActionPending === 'unpublish'}
						class="button-outline button-flat">Return to draft</Button
					>
				</form>
				<form
					method="POST"
					action="?/deleteCourse"
					onsubmit={(event) => {
						if (!confirm('Delete this course and all its content?')) event.preventDefault();
					}}
					use:enhanceWithPending={(pending) => (courseActionPending = pending ? 'delete' : null)}
				>
					<Button
						type="submit"
						loading={courseActionPending === 'delete'}
						accent="error"
						class="button-outline button-flat">Delete course</Button
					>
				</form>
			</div>
		</section>
	{/if}

	{#if progress}
		<section class="flex flex-direction-column gap-0-5" aria-label="Course progress">
			<h3>Your progress</h3>
			<p>
				{asNumber(progress.completedLessons)} of {asNumber(progress.totalLessons)} lessons · {asNumber(
					progress.completionPercentage
				)}% complete
			</p>
			<progress
				value={asNumber(progress.completionPercentage)}
				max="100"
				aria-label="Course completion"
			></progress>
			{#each progress.modules as module (module.moduleId)}
				<p class="clr-muted fs1">
					{module.moduleTitle}: {asNumber(module.completedLessons)}/{asNumber(module.totalLessons)} lessons
					· {asNumber(module.completionPercentage)}%
				</p>
				<ul class="flex flex-direction-column gap-0-5">
					{#each module.lessons as lesson (lesson.lessonId)}
						<li>
							{#if lesson.isCompleted}
								<i class="fa-solid fa-circle-check clr-accent" aria-label="Completed"></i>
							{:else}
								<i class="fa-regular fa-circle clr-muted" aria-label="Not completed"></i>
							{/if}
							{lesson.lessonTitle}
						</li>
					{/each}
				</ul>
			{/each}
		</section>
	{:else if progressError}
		<p class="clr-muted" role="status">Progress could not be loaded: {progressError}</p>
	{/if}
	{#if canRequestCertificate}
		<section class="flex flex-direction-column gap-0-5">
			<p class="clr-muted">Certificates are issued only when the backend confirms course eligibility.</p>
			<form
				method="POST"
				action="?/certificate"
				use:enhanceWithPending={(pending) => (certificatePending = pending)}
			>
				<Button type="submit" loading={certificatePending}>Request certificate</Button>
			</form>
		</section>
	{/if}
	{#if certificateError}<p class="clr-error" role="alert">{certificateError}</p>{/if}
	{#if certificateHtml}
		<iframe
			title="Course certificate"
			srcdoc={certificateHtml}
			sandbox=""
			referrerpolicy="no-referrer"
			class="course-certificate"
		></iframe>
	{/if}

	{#if firstLesson}
		<div>
			<LinkButton
				href={resolve('/(private)/courses/[courseId]/lessons/[lessonId]', {
					courseId: course.id,
					lessonId: firstLesson.id
				})}
			>
				Start first lesson
			</LinkButton>
		</div>
	{/if}

	{#each [...course.modules].sort((a, b) => a.order - b.order) as module (module.id)}
		<section class="flex flex-direction-column gap-0-5">
			<h3>{module.title} - Quizzes</h3>
			{#if canViewStudentProgress}
				<form
					method="POST"
					action="?/addLesson"
					use:enhanceWithPending={(pending) =>
						(courseActionPending = pending ? `add-lesson-${module.id}` : null)}
					class="flex flex-direction-column gap-1"
				>
					<h4>Add lesson</h4>
					<input type="hidden" name="moduleId" value={module.id} />
					<input type="hidden" name="order" value={module.lessons.length} />
					<TextInput label="Lesson title" name="title" type="text" required />
					<TextAreaInput label="Lesson description" name="description" required />
					<TextAreaInput label="Lesson content" name="content" required />
					<div>
						<Button type="submit" loading={courseActionPending === `add-lesson-${module.id}`}
							>Add lesson</Button
						>
					</div>
				</form>
			{/if}
			{#each module.quizzes as quiz (quiz.id)}
				<LinkButton
					class="button-outline button-flat"
					href={resolve('/(private)/courses/[courseId]/modules/[moduleId]/quizzes/[quizId]', {
						courseId: course.id,
						moduleId: module.id,
						quizId: quiz.id
					})}
				>
					{quiz.title}
				</LinkButton>
			{/each}
			{#if canViewStudentProgress}
				<LinkButton
					class="button-outline button-flat"
					href={resolve('/(private)/courses/[courseId]/modules/[moduleId]/quizzes', {
						courseId: course.id,
						moduleId: module.id
					})}
				>
					{module.quizzes.length ? 'Manage quizzes' : 'Create a quiz'}
				</LinkButton>
			{/if}
		</section>
	{/each}
	{#if canViewStudentProgress}
		<LinkButton href={resolve('/(private)/courses/[courseId]/progress', { courseId: course.id })}
			>View student completion rates</LinkButton
		>
	{/if}
</article>

<style>
	.course-certificate {
		width: 100%;
		min-height: 36rem;
		border: var(--globBorderThickness) solid var(--bgOverlay);
		border-radius: var(--globBorderRadius);
	}

	.course-management {
		padding: 1rem;
		border: var(--globBorderThickness) solid var(--bgOverlay);
		border-radius: var(--globBorderRadius);
	}

	.course-status-badge {
		display: inline-block;
		padding: 0.15rem 0.5rem;
		border: var(--globBorderThickness) solid var(--bgOverlay);
		border-radius: var(--globBorderRadius);
		font-size: var(--fs1);
	}

	.course-status-badge.published {
		color: var(--accent);
	}
</style>
