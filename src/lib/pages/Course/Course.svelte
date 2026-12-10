<script lang="ts">
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';
	import Button from '#lib/components/Button/Button.svelte';
	import { resolve } from '$app/paths';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import type { ICourseDetail } from '#lib/types/entities/course.ts';
	import type { CourseProgressDto } from '#lib/api/models/CourseProgressDto.ts';

	let {
		course,
		progress = null,
		progressError = null,
		canViewStudentProgress = false,
		certificateHtml,
		certificateError = null
	}: {
		course: ICourseDetail;
		progress?: CourseProgressDto | null;
		progressError?: string | null;
		canViewStudentProgress?: boolean;
		certificateHtml?: string;
		certificateError?: string | null;
	} = $props();

	let certificatePending = $state(false);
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
			{#if asNumber(progress.totalLessons) > 0 &&
			asNumber(progress.completedLessons) === asNumber(progress.totalLessons)}
				<form
					method="POST"
					action="?/certificate"
					use:enhanceWithPending={(pending) => (certificatePending = pending)}
				>
					<Button type="submit" loading={certificatePending}>View certificate</Button>
				</form>
			{/if}
		</section>
	{:else if progressError}
		<p class="clr-muted" role="status">Progress could not be loaded: {progressError}</p>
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
</style>
