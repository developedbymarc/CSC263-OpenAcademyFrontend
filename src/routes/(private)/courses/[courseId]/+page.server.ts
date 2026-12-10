import { error, fail } from '@sveltejs/kit';
import { call } from '#lib/server/api.ts';
import { canEnroll } from '#lib/utils/roles.ts';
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
	}
};
