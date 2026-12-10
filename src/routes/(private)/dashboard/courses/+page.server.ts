import { error, fail } from '@sveltejs/kit';
import { call, toInt } from '#lib/server/api.ts';
import { isAdminOrRoot } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (!isAdminOrRoot(locals.user)) error(403, 'Admins only');
	const search = url.searchParams.get('search')?.trim() ?? '';
	const parsedPage = Number(url.searchParams.get('page') ?? 1);
	const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
	const result = await call(() =>
		locals.api.admin.adminCoursesGet({
			search: search || undefined,
			page: toInt(page),
			pageSize: toInt(50)
		})
	);
	if (!result.ok) return { courses: null, search, page, loadError: result.error.message };
	return { courses: result.data.data, search, page, loadError: null };
};

export const actions: Actions = {
	setStatus: async ({ request, locals }) => {
		if (!isAdminOrRoot(locals.user)) error(403, 'Admins only');
		const formData = await request.formData();
		const courseId = String(formData.get('courseId') ?? '');
		const statusValue = String(formData.get('status') ?? '');
		const status = Number(statusValue);
		const reason = String(formData.get('reason') ?? '').trim();
		if (!courseId || !statusValue || !Number.isInteger(status))
			return fail(400, { error: 'Choose a course and numeric status.' });
		const result = await call(() =>
			locals.api.admin.adminCoursesCourseIdStatusPatch({
				courseId,
				updateAdminCourseStatusRequest: { status, reason: reason || null }
			})
		);
		return result.ok
			? { success: 'Course status updated.' }
			: fail(400, { error: result.error.message });
	}
};
