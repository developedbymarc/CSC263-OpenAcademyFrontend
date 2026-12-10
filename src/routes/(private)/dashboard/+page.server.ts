import { isAdmin, isRoot } from '#lib/utils/roles.ts';
import { call } from '#lib/server/api.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const admin = isAdmin(locals.user);
	const root = isRoot(locals.user);
	const defaultTo = new Date();
	const defaultFrom = new Date(defaultTo.getTime() - 30 * 24 * 60 * 60 * 1000);
	const requestedFrom = new Date(url.searchParams.get('from') ?? '');
	const requestedTo = new Date(url.searchParams.get('to') ?? '');
	const hasValidRange =
		!Number.isNaN(requestedFrom.getTime()) &&
		!Number.isNaN(requestedTo.getTime()) &&
		requestedFrom <= requestedTo;
	const from = hasValidRange ? requestedFrom : defaultFrom;
	const to = hasValidRange ? requestedTo : defaultTo;
	const report = admin
		? await call(() =>
				locals.api.admin.adminReportsPlatformGet({
					from,
					to
				})
			)
		: null;
	const admins = root ? await call(() => locals.api.root.rootAdminsGet()) : null;
	return {
		isAdmin: admin,
		isRoot: root,
		adminCount: admins?.ok ? (admins.data.data ?? []).length : null,
		adminLoadError: admins && !admins.ok ? admins.error.message : null,
		firstName: locals.user?.firstName ?? '',
		report: report?.ok ? report.data.data : null,
		reportError: report && !report.ok ? report.error.message : null,
		reportFrom: from.toISOString().slice(0, 10),
		reportTo: to.toISOString().slice(0, 10)
	};
};
