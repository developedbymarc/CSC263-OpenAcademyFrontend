import { error, fail, redirect } from '@sveltejs/kit';
import { message, superValidate } from 'sveltekit-superforms';
import { yup } from 'sveltekit-superforms/adapters';
import {
	COURSE_THUMBNAIL_TYPES,
	CourseSchema,
	type ICourseData
} from '#lib/forms.js';
import { applyApiError, call, toInt } from '#lib/server/api.ts';
import { contentStatusLabel } from '#lib/utils/contentStatus.ts';
import { canEnroll, canManageCourses } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { course } = await parent();
	const form = await superValidate<ICourseData>(
		{
			title: course.title,
			description: course.description,
			categoryIds: course.categories.map((category) => category.id),
			modules: [],
			thumbnail: null
		},
		yup(CourseSchema)
	);
	return { editorForm: form };
};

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
	editCourse: async ({ params, request, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can edit courses');
		const form = await superValidate(request, yup(CourseSchema));
		if (!form.valid) return fail(400, { form });

		const course = await call(() =>
			locals.api.courses.coursesCourseIdPut({
				courseId: params.courseId,
				updateCourseRequest: {
					title: form.data.title,
					description: form.data.description,
					categoryIds: form.data.categoryIds.map(toInt)
				}
			})
		);
		if (!course.ok) return applyApiError(form, course.error);
		if (!course.data.data)
			return fail(502, { form, courseActionError: 'The API did not confirm the course update.' });

		for (const [moduleIndex, module] of form.data.modules.entries()) {
			const moduleResult = await call(() =>
				locals.api.modules.coursesCourseIdModulesPost({
					courseId: params.courseId,
					createModuleRequest: {
						title: module.title,
						description: module.description,
						order: toInt(module.order ?? moduleIndex)
					}
				})
			);
			if (!moduleResult.ok)
				return fail(
					moduleResult.error.status >= 400 && moduleResult.error.status < 600
						? moduleResult.error.status
						: 502,
					{
						form,
						courseActionError:
							`Course details were saved, but module "${module.title}" failed: ${moduleResult.error.message}`
					}
				);
			if (!moduleResult.data.data)
				return fail(502, {
					form,
					courseActionError: `Course details were saved, but the API did not confirm module "${module.title}".`
				});
			const moduleId = moduleResult.data.data.id;

			for (const [lessonIndex, lesson] of module.lessons.entries()) {
				const lessonResult = await call(() =>
					locals.api.lessons.coursesCourseIdModulesModuleIdLessonsPost({
						courseId: params.courseId,
						moduleId,
						createLessonRequest: {
							title: lesson.title,
							description: lesson.description,
							content: lesson.content,
							order: toInt(lesson.order ?? lessonIndex)
						}
					})
				);
				if (!lessonResult.ok)
					return fail(
						lessonResult.error.status >= 400 && lessonResult.error.status < 600
							? lessonResult.error.status
							: 502,
						{
							form,
							courseActionError:
								`Course details and module "${module.title}" were saved, but lesson "${lesson.title}" failed: ${lessonResult.error.message}`
						}
					);
				if (!lessonResult.data.data)
					return fail(502, {
						form,
						courseActionError:
							`Course details and module "${module.title}" were saved, but the API did not confirm lesson "${lesson.title}".`
					});
			}
		}

		const thumbnailFile = form.data.thumbnail;
		if (thumbnailFile) {
			const thumbnail = await call(() =>
				locals.api.uploadCourseThumbnail(params.courseId, thumbnailFile)
			);
			if (!thumbnail.ok)
				return fail(502, {
					form,
					thumbnailCourseId: params.courseId,
					thumbnailUploadError: thumbnail.error.message
				});
			if (!thumbnail.data.data)
				return fail(502, {
					form,
					thumbnailCourseId: params.courseId,
					thumbnailUploadError: 'The API did not confirm the thumbnail upload.'
				});
		}

		form.data.modules = [];
		form.data.thumbnail = null;
		return message(form, 'Course details and new content saved.' as never);
	},
	uploadThumbnail: async ({ params, request, locals }) => {
		if (!canManageCourses(locals.user))
			error(403, 'Only instructors can upload course thumbnails');

		const formData = await request.formData();
		const courseId = String(formData.get('courseId') ?? '').trim();
		const candidate = formData.get('thumbnail');
		if (!courseId || courseId !== params.courseId)
			return fail(400, { thumbnailUploadError: 'The course ID is invalid.' });
		if (!candidate || typeof candidate === 'string' || candidate.size === 0)
			return fail(400, {
				thumbnailCourseId: params.courseId,
				thumbnailUploadError: 'Choose an image file to upload.'
			});
		if (!COURSE_THUMBNAIL_TYPES.includes(candidate.type as (typeof COURSE_THUMBNAIL_TYPES)[number]))
			return fail(400, {
				thumbnailCourseId: params.courseId,
				thumbnailUploadError: 'Choose a JPEG or PNG image.'
			});

		const result = await call(() => locals.api.uploadCourseThumbnail(params.courseId, candidate));
		if (!result.ok)
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{
					thumbnailCourseId: params.courseId,
					thumbnailUploadError: result.error.message
				}
			);
		if (!result.data.data)
			return fail(502, {
				thumbnailCourseId: params.courseId,
				thumbnailUploadError: 'The API did not confirm the thumbnail upload.'
			});
		return { thumbnailCourseId: params.courseId, thumbnailUploaded: true };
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
			courseStatus: contentStatusLabel(result.data.data.status)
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
			courseStatus: contentStatusLabel(result.data.data.status)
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
