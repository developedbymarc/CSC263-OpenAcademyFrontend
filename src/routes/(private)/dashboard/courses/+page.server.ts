import { error, fail } from '@sveltejs/kit';
import { call, toInt } from '#lib/server/api.ts';
import {
	contentStatusCode,
	contentStatusLabel,
	type ContentStatus
} from '#lib/utils/contentStatus.ts';
import { isAdmin } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

const COURSE_STATUSES = ['Draft', 'Published', 'ModerationHold'] as const;
const isCourseStatus = (value: string): value is ContentStatus =>
	COURSE_STATUSES.includes(value as ContentStatus);

export const load: PageServerLoad = async ({ locals, url }) => {
	if (!isAdmin(locals.user)) error(403, 'Admins only');
	const search = url.searchParams.get('search')?.trim() ?? '';
	const parsedPage = Number(url.searchParams.get('page') ?? 1);
	const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
	const selectedCourseId = url.searchParams.get('courseId')?.trim() ?? '';
	const result = await call(() =>
		locals.api.admin.adminCoursesGet({
			search: search || undefined,
			page: toInt(page),
			pageSize: toInt(50)
		})
	);
	if (!result.ok)
		return {
			courses: null,
			search,
			page,
			selectedCourse: null,
			componentsLoadError: null,
			loadError: result.error.message
		};

	const coursePage = result.data.data;
	const courses = coursePage
		? {
				...coursePage,
				items: coursePage.items.map((course) => ({
					...course,
					status: contentStatusLabel(course.status)
				}))
			}
		: null;
	let selectedCourse: {
		courseId: string;
		title: string;
		modules: {
			id: string;
			title: string;
			status: string;
			lessons: { id: string; title: string; status: string }[];
		}[];
	} | null = null;
	let componentsLoadError: string | null = null;

	if (selectedCourseId) {
		const course = coursePage?.items.find((item) => item.courseId === selectedCourseId);
		if (!course) {
			componentsLoadError = 'Choose a course from the current results to manage its components.';
		} else {
			const modules = await call(() =>
				locals.api.modules.coursesCourseIdModulesGet({ courseId: selectedCourseId })
			);
			if (!modules.ok) {
				componentsLoadError = modules.error.message;
			} else {
				const moduleDetails = await Promise.all(
					(modules.data.data ?? []).map(async (module) => {
						const lessons = await call(() =>
							locals.api.lessons.coursesCourseIdModulesModuleIdLessonsGet({
								courseId: selectedCourseId,
								moduleId: module.id
							})
						);
						return { module, lessons };
					})
				);
				const failedLessons = moduleDetails.find(({ lessons }) => !lessons.ok);
				if (failedLessons && !failedLessons.lessons.ok) {
					componentsLoadError = failedLessons.lessons.error.message;
				} else {
					selectedCourse = {
						courseId: selectedCourseId,
						title: course.title,
						modules: moduleDetails.flatMap(({ module, lessons }) =>
							lessons.ok
								? [
										{
											id: module.id,
											title: module.title,
											status: contentStatusLabel(module.status),
											lessons: (lessons.data.data ?? []).map((lesson) => ({
												id: lesson.id,
												title: lesson.title,
												status: contentStatusLabel(lesson.status)
											}))
										}
									]
								: []
						)
					};
				}
			}
		}
	}

	return {
		courses,
		search,
		page,
		selectedCourse,
		componentsLoadError,
		loadError: null
	};
};

export const actions: Actions = {
	setStatus: async ({ request, locals }) => {
		if (!isAdmin(locals.user)) error(403, 'Admins only');
		const formData = await request.formData();
		const courseId = String(formData.get('courseId') ?? '');
		const status = String(formData.get('status') ?? '');
		const reason = String(formData.get('reason') ?? '').trim();
		if (!courseId || !isCourseStatus(status))
			return fail(400, { error: 'Choose a valid course status.' });
		const result = await call(() =>
			locals.api.admin.adminCoursesCourseIdStatusPatch({
				courseId,
				updateAdminCourseStatusRequest: {
					status: contentStatusCode(status),
					reason: reason || null
				}
			})
		);
		return result.ok
			? { success: 'Course status updated.' }
			: fail(400, { error: result.error.message });
	},
	setModuleStatus: async ({ request, locals }) => {
		if (!isAdmin(locals.user)) error(403, 'Admins only');
		const formData = await request.formData();
		const moduleId = String(formData.get('moduleId') ?? '').trim();
		const status = String(formData.get('status') ?? '');
		const reason = String(formData.get('reason') ?? '').trim();
		if (!moduleId || !isCourseStatus(status))
			return fail(400, { error: 'Choose a valid module status.' });
		const result = await call(() =>
			locals.api.admin.adminModulesModuleIdStatusPatch({
				moduleId,
				updateAdminModuleStatusRequest: { status, reason: reason || null }
			})
		);
		return result.ok
			? { success: 'Module status updated.' }
			: fail(400, { error: result.error.message });
	},
	setLessonStatus: async ({ request, locals }) => {
		if (!isAdmin(locals.user)) error(403, 'Admins only');
		const formData = await request.formData();
		const lessonId = String(formData.get('lessonId') ?? '').trim();
		const status = String(formData.get('status') ?? '');
		const reason = String(formData.get('reason') ?? '').trim();
		if (!lessonId || !isCourseStatus(status))
			return fail(400, { error: 'Choose a valid lesson status.' });
		const result = await call(() =>
			locals.api.admin.adminLessonsLessonIdStatusPatch({
				lessonId,
				updateAdminLessonStatusRequest: { status, reason: reason || null }
			})
		);
		return result.ok
			? { success: 'Lesson status updated.' }
			: fail(400, { error: result.error.message });
	}
};
