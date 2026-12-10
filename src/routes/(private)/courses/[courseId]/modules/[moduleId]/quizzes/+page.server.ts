import { error, fail } from '@sveltejs/kit';
import { call, toInt } from '#lib/server/api.ts';
import type { CreateQuizQuestionRequest } from '#lib/api/models/CreateQuizQuestionRequest.ts';
import { canManageCourses } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, parent, locals }) => {
	const { course } = await parent();
	const module = course.modules.find((item) => item.id === params.moduleId);
	if (!module) error(404, 'Module not found');
	const result = await call(() =>
		locals.api.quizzes.coursesCourseIdModulesModuleIdQuizzesGet({
			courseId: params.courseId,
			moduleId: params.moduleId
		})
	);
	if (!result.ok)
		error(
			result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
			result.error.message
		);
	return {
		course,
		module,
		quizzes: result.data.data ?? [],
		canManageQuizzes: canManageCourses(locals.user)
	};
};

export const actions: Actions = {
	create: async ({ request, params, locals }) => {
		if (!canManageCourses(locals.user)) error(403, 'Only instructors can create quizzes');
		const modules = await call(() =>
			locals.api.modules.coursesCourseIdModulesGet({ courseId: params.courseId })
		);
		if (!modules.ok)
			error(
				modules.error.status >= 400 && modules.error.status < 600 ? modules.error.status : 502,
				modules.error.message
			);
		if (!modules.data.data?.some((module) => module.id === params.moduleId))
			error(404, 'Module not found in this course');
		const formData = await request.formData();
		const title = String(formData.get('title') ?? '').trim();
		const description = String(formData.get('description') ?? '').trim();
		const thresholdValue = String(formData.get('passingPercentage') ?? '');
		const threshold = Number(thresholdValue);
		const questions: CreateQuizQuestionRequest[] = [];
		for (let questionIndex = 0; questionIndex < 3; questionIndex++) {
			const text = String(formData.get(`question_${questionIndex}`) ?? '').trim();
			const options = [0, 1, 2, 3].map((optionIndex) =>
				String(formData.get(`option_${questionIndex}_${optionIndex}`) ?? '').trim()
			);
			const correctOptionValue = String(formData.get(`correctOption_${questionIndex}`) ?? '');
			const correctOption = Number(correctOptionValue);
			if (!text) {
				if (options.some(Boolean) || correctOptionValue) {
					return fail(400, { error: `Add text for question ${questionIndex + 1}.` });
				}
				continue;
			}
			const filledOptions = options.filter(Boolean);
			if (
				filledOptions.length < 2 ||
				!correctOptionValue ||
				!Number.isInteger(correctOption) ||
				!options[correctOption]
			) {
				return fail(400, {
					error: `Question ${questionIndex + 1} needs at least two options and one correct answer.`
				});
			}
			questions.push({
				text,
				order: toInt(questions.length + 1),
				options: options.flatMap((optionText, index) =>
					optionText ? [{ text: optionText, isCorrect: index === correctOption }] : []
				)
			});
		}
		if (!title || questions.length === 0) {
			return fail(400, { error: 'Add a quiz title and at least one complete question.' });
		}
		if (!Number.isInteger(threshold) || threshold < 0 || threshold > 100) {
			return fail(400, { error: 'The pass threshold must be a whole percentage from 0 to 100.' });
		}
		const result = await call(() =>
			locals.api.quizzes.coursesCourseIdModulesModuleIdQuizzesPost({
				courseId: params.courseId,
				moduleId: params.moduleId,
				createQuizRequest: {
					title,
					description,
					passingPercentage: toInt(threshold),
					questions
				}
			})
		);
		if (!result.ok) {
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ error: result.error.message }
			);
		}
		if (!result.data.data) return fail(502, { error: 'The API did not return the created quiz.' });
		return { createdQuizId: result.data.data.id };
	}
};
