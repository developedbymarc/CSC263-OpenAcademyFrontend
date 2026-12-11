import { error, fail, redirect } from '@sveltejs/kit';
import { call, toInt } from '#lib/server/api.ts';
import { canEnroll, canManageCourses } from '#lib/utils/roles.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	certificate: async ({ params, locals }) => {
		if (!canEnroll(locals.user)) error(403, 'Only students can request a course certificate');
		const result = await call(() => locals.api.getCourseCertificate(params.courseId));
		if (!result.ok) {
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ certificateError: result.error.message }
			);
		}
		return { certificateHtml: result.data };
	},
	updateCourse: async ({ params, request, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can edit courses');
		const formData = await request.formData();
		const title = String(formData.get('title') ?? '').trim();
		const description = String(formData.get('description') ?? '').trim();
		const categoryIdValues = formData.getAll('categoryIds').map(Number);
		if (!title || !description)
			return fail(400, { courseActionError: 'Title and description are required.' });
		if (categoryIdValues.some((id) => !Number.isSafeInteger(id) || id < 0))
			return fail(400, { courseActionError: 'The course categories are invalid.' });
		const result = await call(() =>
			locals.api.courses.coursesCourseIdPut({
				courseId: params.courseId,
				updateCourseRequest: {
					title,
					description,
					categoryIds: categoryIdValues.map(toInt)
				}
			})
		);
		if (!result.ok)
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ courseActionError: result.error.message }
			);
		if (!result.data.data)
			return fail(502, { courseActionError: 'The API did not confirm the course update.' });
		return {
			courseActionSuccess: 'Course details updated.',
			courseStatus: result.data.data.status
		};
	},
	addModule: async ({ params, request, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can add course modules');
		const formData = await request.formData();
		const title = String(formData.get('title') ?? '').trim();
		const description = String(formData.get('description') ?? '').trim();
		const orderValue = String(formData.get('order') ?? '').trim();
		const order = Number(orderValue);
		if (!title || !description || !orderValue || !Number.isSafeInteger(order) || order < 0)
			return fail(400, { courseActionError: 'Enter a module title and description.' });
		const result = await call(() =>
			locals.api.modules.coursesCourseIdModulesPost({
				courseId: params.courseId,
				createModuleRequest: { title, description, order: toInt(order) }
			})
		);
		if (!result.ok)
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ courseActionError: result.error.message }
			);
		if (!result.data.data)
			return fail(502, { courseActionError: 'The API did not confirm the module creation.' });
		return {
			courseActionSuccess: `Module "${result.data.data.title}" added with status ${result.data.data.status}.`
		};
	},
	addLesson: async ({ params, request, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can add course lessons');
		const formData = await request.formData();
		const moduleId = String(formData.get('moduleId') ?? '').trim();
		const title = String(formData.get('title') ?? '').trim();
		const description = String(formData.get('description') ?? '').trim();
		const content = String(formData.get('content') ?? '').trim();
		const orderValue = String(formData.get('order') ?? '').trim();
		const order = Number(orderValue);
		if (
			!moduleId ||
			!title ||
			!description ||
			!content ||
			!orderValue ||
			!Number.isSafeInteger(order) ||
			order < 0
		)
			return fail(400, { courseActionError: 'Enter the lesson title, description, and content.' });
		const result = await call(() =>
			locals.api.lessons.coursesCourseIdModulesModuleIdLessonsPost({
				courseId: params.courseId,
				moduleId,
				createLessonRequest: { title, description, content, order: toInt(order) }
			})
		);
		if (!result.ok)
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ courseActionError: result.error.message }
			);
		if (!result.data.data)
			return fail(502, { courseActionError: 'The API did not confirm the lesson creation.' });
		return {
			courseActionSuccess: `Lesson "${result.data.data.title}" added with status ${result.data.data.status}.`
		};
	},
	publishCourse: async ({ params, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can publish courses');
		const result = await call(() =>
			locals.api.courses.coursesCourseIdPublishPost({ courseId: params.courseId })
		);
		if (!result.ok)
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ courseActionError: result.error.message }
			);
		if (!result.data.data)
			return fail(502, { courseActionError: 'The API did not confirm the course publication.' });
		return {
			courseActionSuccess: 'Course published.',
			courseStatus: result.data.data.status
		};
	},
	unpublishCourse: async ({ params, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can return courses to draft');
		const result = await call(() =>
			locals.api.courses.coursesCourseIdUnpublishPost({ courseId: params.courseId })
		);
		if (!result.ok)
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ courseActionError: result.error.message }
			);
		if (!result.data.data)
			return fail(502, { courseActionError: 'The API did not confirm the course draft status.' });
		return {
			courseActionSuccess: 'Course returned to draft.',
			courseStatus: result.data.data.status
		};
	},
	deleteCourse: async ({ params, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can delete courses');
		const result = await call(() =>
			locals.api.courses.coursesCourseIdDelete({ courseId: params.courseId })
		);
		if (!result.ok)
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ courseActionError: result.error.message }
			);
		redirect(303, '/');
	}
};
