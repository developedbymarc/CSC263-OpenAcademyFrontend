import { error, fail } from '@sveltejs/kit';
import { call } from '#lib/server/api.ts';
import type { SubmitQuizAnswerRequest } from '#lib/api/models/SubmitQuizAnswerRequest.ts';
import { canEnroll } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, parent, locals }) => {
	const { course } = await parent();
	const module = course.modules.find((item) => item.id === params.moduleId);
	if (!module) error(404, 'Module not found');
	const result = await call(() =>
		locals.api.quizAttempts.coursesCourseIdModulesModuleIdQuizzesQuizIdGet({
			courseId: params.courseId,
			moduleId: params.moduleId,
			quizId: params.quizId
		})
	);
	if (!result.ok)
		error(
			result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
			result.error.message
		);
	if (!result.data.data) error(404, 'Quiz not found');
	const attempts = canEnroll(locals.user)
		? await call(() =>
				locals.api.quizAttempts.coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsMeGet({
					courseId: params.courseId,
					moduleId: params.moduleId,
					quizId: params.quizId
				})
			)
		: null;
	return {
		course,
		module,
		quiz: result.data.data,
		canTakeQuiz: canEnroll(locals.user),
		attempts: attempts?.ok ? (attempts.data.data ?? []) : [],
		attemptError: attempts && !attempts.ok ? attempts.error.message : null
	};
};

export const actions: Actions = {
	submit: async ({ request, params, locals }) => {
		if (!canEnroll(locals.user)) error(403, 'Only enrolled students can submit quiz answers');
		const modules = await call(() =>
			locals.api.modules.coursesCourseIdModulesGet({ courseId: params.courseId })
		);
		if (!modules.ok)
			return fail(
				modules.error.status >= 400 && modules.error.status < 600 ? modules.error.status : 502,
				{ submitError: modules.error.message }
			);
		if (!modules.data.data?.some((module) => module.id === params.moduleId))
			return fail(404, { submitError: 'Module not found in this course.' });
		const formData = await request.formData();
		const quizResult = await call(() =>
			locals.api.quizAttempts.coursesCourseIdModulesModuleIdQuizzesQuizIdGet({
				courseId: params.courseId,
				moduleId: params.moduleId,
				quizId: params.quizId
			})
		);
		if (!quizResult.ok) {
			return fail(
				quizResult.error.status >= 400 && quizResult.error.status < 600
					? quizResult.error.status
					: 502,
				{ submitError: quizResult.error.message }
			);
		}
		const quiz = quizResult.data.data;
		if (!quiz) return fail(404, { submitError: 'Quiz not found.' });
		const answers: SubmitQuizAnswerRequest[] = [];
		for (const question of quiz.questions) {
			const optionId = String(formData.get(`answer_${question.id}`) ?? '');
			if (!question.options.some((option) => option.id === optionId)) {
				return fail(400, { submitError: 'Select an answer for every question.' });
			}
			answers.push({ questionId: question.id, optionId });
		}
		const result = await call(() =>
			locals.api.quizAttempts.coursesCourseIdModulesModuleIdQuizzesQuizIdAttemptsPost({
				courseId: params.courseId,
				moduleId: params.moduleId,
				quizId: params.quizId,
				submitQuizRequest: { answers }
			})
		);
		if (!result.ok) {
			return fail(
				result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
				{ submitError: result.error.message }
			);
		}
		if (!result.data.data)
			return fail(502, { submitError: 'The API did not return a quiz result.' });
		return { attempt: result.data.data };
	}
};
