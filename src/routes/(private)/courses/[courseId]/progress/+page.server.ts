import { error } from '@sveltejs/kit';
import { call } from '#lib/server/api.ts';
import { canManageCourses } from '#lib/utils/roles.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!canManageCourses(locals.user)) error(403, 'Instructors only');
	const result = await call(() =>
		locals.api.progress.coursesCourseIdProgressStudentsGet({ courseId: params.courseId })
	);
	if (!result.ok)
		error(
			result.error.status >= 400 && result.error.status < 600 ? result.error.status : 502,
			result.error.message
		);
	return { students: result.data.data ?? [] };
};
