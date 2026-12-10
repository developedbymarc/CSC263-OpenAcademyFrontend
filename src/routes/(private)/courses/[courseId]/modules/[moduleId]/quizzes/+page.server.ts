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
		const thresholdValue = String(formData.get('passingPercentage') ?? '').trim();
		const threshold = Number(thresholdValue);
		const questionCountValue = String(formData.get('questionCount') ?? '').trim();
		const questionCount = Number(questionCountValue);
		const questions: CreateQuizQuestionRequest[] = [];
		if (!Number.isInteger(questionCount) || questionCount < 1 || questionCount > 20) {
			return fail(400, { error: 'A quiz must contain between 1 and 20 questions.' });
		}
		for (let questionIndex = 0; questionIndex < questionCount; questionIndex++) {
			const text = String(formData.get(`question_${questionIndex}`) ?? '').trim();
			const optionCountValue = String(formData.get(`optionCount_${questionIndex}`) ?? '').trim();
			const optionCount = Number(optionCountValue);
			if (!Number.isInteger(optionCount) || optionCount < 2 || optionCount > 10) {
				return fail(400, {
					error: `Question ${questionIndex + 1} must have between 2 and 10 answer options.`
				});
			}
			const options = Array.from({ length: optionCount }, (_, optionIndex) =>
				String(formData.get(`option_${questionIndex}_${optionIndex}`) ?? '').trim()
			);
			const correctOptionValue = String(formData.get(`correctOption_${questionIndex}`) ?? '').trim();
			const correctOption = Number(correctOptionValue);
			if (!text) {
				return fail(400, { error: `Add text for question ${questionIndex + 1}.` });
			}
			if (text.length > 1000) {
				return fail(400, {
					error: `Question ${questionIndex + 1} must be 1,000 characters or fewer.`
				});
			}
			if (
				options.some((option) => !option) ||
				options.some((option) => option.length > 500) ||
				correctOptionValue === '' ||
				!Number.isInteger(correctOption) ||
				correctOption < 0 ||
				correctOption >= options.length
			) {
				return fail(400, {
					error: `Question ${questionIndex + 1} needs complete answer options (500 characters max) and one correct answer.`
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
		if (!title || title.length > 200 || questions.length === 0) {
			return fail(400, { error: 'Add a title of 200 characters or fewer and at least one question.' });
		}
		if (description.length > 2000) {
			return fail(400, { error: 'The description must be 2,000 characters or fewer.' });
		}
		if (
			thresholdValue === '' ||
			!Number.isInteger(threshold) ||
			threshold < 0 ||
			threshold > 100
		) {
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
