import { error, fail } from '@sveltejs/kit';
import { call } from '#lib/server/api.ts';
import { canModerate, isAdminOrRoot } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!canModerate(locals.user)) error(403, 'Moderators only');
	const isAdmin = isAdminOrRoot(locals.user);
	const [reports, alerts] = await Promise.all([
		call(() => locals.api.moderation.moderationReportsGet()),
		isAdmin
			? call(() => locals.api.moderation.moderationAdminAlertsGet({}))
			: call(() => locals.api.moderation.moderationAlertsGet({}))
	]);
	return {
		isAdmin,
		reports: reports.ok ? (reports.data.data ?? []) : [],
		alerts: alerts.ok ? (alerts.data.data ?? []) : [],
		loadError:
			[reports.ok ? null : reports.error.message, alerts.ok ? null : alerts.error.message]
				.filter(Boolean)
				.join(' ') || null
	};
};

export const actions: Actions = {
	claim: async ({ request, locals }) => {
		if (!canModerate(locals.user) || isAdminOrRoot(locals.user))
			error(403, 'Only moderators can claim a case');
		const reportId = Number((await request.formData()).get('reportId'));
		if (!Number.isSafeInteger(reportId)) return fail(400, { error: 'Invalid case ID.' });
		const result = await call(() =>
			locals.api.moderation.moderationReportsReportIdClaimPost({ reportId })
		);
		return result.ok ? { success: 'Case claimed.' } : fail(400, { error: result.error.message });
	},
	resolve: async ({ request, locals }) => {
		if (!canModerate(locals.user)) error(403, 'Moderators and admins only');
		const formData = await request.formData();
		const reportId = Number(formData.get('reportId'));
		const reasonValue = String(formData.get('reason') ?? '');
		const reason = Number(reasonValue);
		const note = String(formData.get('note') ?? '').trim();
		if (!Number.isSafeInteger(reportId) || !reasonValue || !Number.isInteger(reason) || !note)
			return fail(400, { error: 'Provide a case ID, decision code, and decision note.' });
		const result = await call(() =>
			locals.api.moderation.moderationReportsReportIdResolvePost({
				reportId,
				resolveReportRequest: { reason, note }
			})
		);
		return result.ok
			? { success: 'Decision documented and case resolved.' }
			: fail(400, { error: result.error.message });
	},
	escalate: async ({ request, locals }) => {
		if (!canModerate(locals.user) || isAdminOrRoot(locals.user))
			error(403, 'Only moderators can escalate a case');
		const formData = await request.formData();
		const reportId = Number(formData.get('reportId'));
		const adminId = String(formData.get('adminId') ?? '').trim();
		if (!Number.isSafeInteger(reportId) || !adminId)
			return fail(400, { error: 'Provide a case ID and receiving admin ID.' });
		const result = await call(() =>
			locals.api.moderation.moderationReportsReportIdEscalatePost({
				reportId,
				escalateReportRequest: { adminId }
			})
		);
		return result.ok
			? { success: 'Case escalated to an admin.' }
			: fail(400, { error: result.error.message });
	},
	markRead: async ({ request, locals }) => {
		if (!canModerate(locals.user)) error(403, 'Moderators and admins only');
		const alertId = Number((await request.formData()).get('alertId'));
		if (!Number.isSafeInteger(alertId)) return fail(400, { error: 'Invalid alert ID.' });
		const result = await call(() =>
			isAdminOrRoot(locals.user)
				? locals.api.moderation.moderationAdminAlertsAlertIdReadPost({ alertId })
				: locals.api.moderation.moderationAlertsAlertIdReadPost({ alertId })
		);
		return result.ok
			? { success: 'Alert marked as read.' }
			: fail(400, { error: result.error.message });
	}
};
