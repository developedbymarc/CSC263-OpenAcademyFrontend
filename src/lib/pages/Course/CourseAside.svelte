<script lang="ts">
	import { resolve } from "$app/paths";
	import { page } from "$app/state";
	import type { ICourseDetail } from "#lib/types/entities/course.ts";
	import type { CourseProgressDto } from "#lib/api/models/CourseProgressDto.ts";

	let {
		course,
		progress = null,
		canManageCourses = false
	}: { course: ICourseDetail; progress?: CourseProgressDto | null; canManageCourses?: boolean } =
		$props();

	const modules = $derived([...course.modules].sort((a, b) => a.order - b.order));
	const lessonHref = (lessonId: string) =>
		resolve("/(private)/courses/[courseId]/lessons/[lessonId]", { courseId: course.id, lessonId });
	const overviewHref = $derived(resolve("/(private)/courses/[courseId]", { courseId: course.id }));
</script>

<aside class="course-aside flex flex-direction-column gap-1" aria-label="Course modules">
	<h2><a href={overviewHref} data-active={page.url.pathname === overviewHref}>{course.title}</a></h2>

	{#each modules as module (module.id)}
		<nav class="course-aside__module flex flex-direction-column gap-0-5" aria-label={module.title}>
			<h3 class="fs1">
				{module.title}
				{#if canManageCourses}
					<span class="content-status-badge" class:published={module.status === 'Published'}
						>{module.status}</span
					>
				{/if}
			</h3>
			<ul class="flex flex-direction-column gap-0-25">
				{#each [...module.lessons].sort((a, b) => a.order - b.order) as lesson (lesson.id)}
					{@const href = lessonHref(lesson.id)}
					{@const progressLesson = progress?.modules
						.find((item) => item.moduleId === module.id)
						?.lessons.find((item) => item.lessonId === lesson.id)}
					<li class="flex align-items-center gap-1">
						<a
							class="course-aside__lesson"
							{href}
							data-active={page.url.pathname === href}
							aria-current={page.url.pathname === href ? "page" : undefined}
						>
							{#if progressLesson?.isCompleted}
								<i class="fa-solid fa-circle-check clr-accent" aria-label="Completed"></i>
							{:else}
								<i class="fa-regular fa-circle-play" aria-hidden="true"></i>
							{/if}
							{lesson.title}
							{#if canManageCourses}
								<span class="content-status-badge" class:published={lesson.status === 'Published'}
									>{lesson.status}</span
								>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{:else}
		<p class="clr-muted">This course has no modules yet.</p>
	{/each}
</aside>

<style>
	.course-aside {
		padding: var(--cardSpacing);
		border-inline-end: var(--mainNavBorderThickness) solid var(--bgOverlay);
	}

	ul { list-style: none; padding: 0; margin: 0; }

	.course-aside__lesson {
		display: flex;
		gap: 0.5rem;
		padding: 0.35em 0.75em;
		border-radius: var(--globBorderRadius);
	}

	.course-aside__lesson[data-active="true"] {
		background-color: hsl(from var(--accent) h s l / var(--btnOutlineAlpha));
		text-decoration: none;
	}

	.content-status-badge {
		display: inline-block;
		padding: 0.1rem 0.35rem;
		border: var(--globBorderThickness) solid var(--bgOverlay);
		border-radius: var(--globBorderRadius);
		font-size: 0.75em;
		white-space: nowrap;
	}

	.content-status-badge.published {
		color: var(--accent);
	}
</style>
