import { error, fail } from '@sveltejs/kit';
import { call } from '#lib/server/api.ts';
import { canModerate, isAdmin } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

const isResolutionReason = (value: string): value is 'Resolved' | 'Spam' | 'Other' =>
	value === 'Resolved' || value === 'Spam' || value === 'Other';

export const load: PageServerLoad = async ({ locals }) => {
	if (!canModerate(locals.user)) error(403, 'Moderators only');
	const admin = isAdmin(locals.user);
	const [reports, alerts, bannedWords] = await Promise.all([
		call(() => locals.api.moderation.moderationReportsGet()),
		admin
			? call(() => locals.api.moderation.moderationAdminAlertsGet({}))
			: call(() => locals.api.moderation.moderationAlertsGet({})),
		call(() => locals.api.moderation.moderationBannedWordsGet())
	]);
	return {
		isAdmin: admin,
		reports: reports.ok ? (reports.data.data ?? []) : [],
		alerts: alerts.ok ? (alerts.data.data ?? []) : [],
		bannedWords: bannedWords.ok ? (bannedWords.data.data ?? []) : [],
		bannedWordsLoadError: bannedWords.ok ? null : bannedWords.error.message,
		loadError:
			[reports.ok ? null : reports.error.message, alerts.ok ? null : alerts.error.message]
				.filter(Boolean)
				.join(' ') || null
	};
};

export const actions: Actions = {
	addBannedWord: async ({ request, locals }) => {
		if (!canModerate(locals.user)) error(403, 'Moderators and admins only');
		const word = String((await request.formData()).get('word') ?? '').trim();
		if (!word) return fail(400, { error: 'Enter a banned word.' });
		const result = await call(() =>
			locals.api.moderation.moderationBannedWordsPost({
				addBannedWordRequest: { word }
			})
		);
		if (!result.ok) return fail(400, { error: result.error.message });
		if (!result.data.data) return fail(502, { error: 'The API did not confirm the banned word.' });
		return { success: `Added "${result.data.data.word}" to the banned-word list.` };
	},
	deleteBannedWord: async ({ request, locals }) => {
		if (!canModerate(locals.user)) error(403, 'Moderators and admins only');
		const wordId = Number((await request.formData()).get('wordId'));
		if (!Number.isSafeInteger(wordId) || wordId <= 0)
			return fail(400, { error: 'Choose a valid banned word.' });
		const result = await call(() =>
			locals.api.moderation.moderationBannedWordsWordIdDelete({ wordId })
		);
		return result.ok
			? { success: 'Banned word removed.' }
			: fail(400, { error: result.error.message });
	},
	claim: async ({ request, locals }) => {
		if (!canModerate(locals.user) || isAdmin(locals.user))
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
		const reason = String(formData.get('reason') ?? '');
		const note = String(formData.get('note') ?? '').trim();
		if (!Number.isSafeInteger(reportId) || !isResolutionReason(reason))
			return fail(400, { error: 'Provide a case ID and valid decision.' });
		if (isAdmin(locals.user) && !note)
			return fail(400, { error: 'Admins must provide a decision note.' });
		const result = await call(() =>
			locals.api.moderation.moderationReportsReportIdResolvePost({
				reportId,
				resolveReportRequest: {
					reason: ['Resolved', 'Spam', 'Other'].indexOf(reason),
					note: note || null
				}
			})
		);
		return result.ok
			? { success: 'Decision documented and case resolved.' }
			: fail(400, { error: result.error.message });
	},
	escalate: async ({ request, locals }) => {
		if (!canModerate(locals.user) || isAdmin(locals.user))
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
			isAdmin(locals.user)
				? locals.api.moderation.moderationAdminAlertsAlertIdReadPost({ alertId })
				: locals.api.moderation.moderationAlertsAlertIdReadPost({ alertId })
		);
		return result.ok
			? { success: 'Alert marked as read.' }
			: fail(400, { error: result.error.message });
	}
};
