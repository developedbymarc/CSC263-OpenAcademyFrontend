import { StaffSchema, type IStaffData } from '#lib/forms.js';
import { superValidate, message } from 'sveltekit-superforms';
import { error, fail } from '@sveltejs/kit';
import { yup } from 'sveltekit-superforms/adapters';
import { applyApiError, call, toInt } from '#lib/server/api.ts';
import { isAdmin } from '#lib/utils/roles.ts';
import type { Actions } from './$types';

const USER_STATUSES = ['Active', 'Disabled'] as const;
const isUserStatus = (value: string): value is (typeof USER_STATUSES)[number] =>
	USER_STATUSES.includes(value as (typeof USER_STATUSES)[number]);
const userStatusCode = (value: (typeof USER_STATUSES)[number]) => USER_STATUSES.indexOf(value);
const userStatusLabel = (value: number | string) =>
	typeof value === 'number' ? (USER_STATUSES[value] ?? `Unknown (${value})`) : value;

export const load = async ({ locals, url }) => {
	if (!isAdmin(locals.user)) error(403, 'Admins only');
	const search = url.searchParams.get('search')?.trim() ?? '';
	const parsedPage = Number(url.searchParams.get('page') ?? 1);
	const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
	const [moderators, accounts] = await Promise.all([
		call(() => locals.api.admin.adminModeratorsGet()),
		call(() =>
			locals.api.admin.adminUsersGet({
				search: search || undefined,
				page: toInt(page),
				pageSize: toInt(50)
			})
		)
	]);
	return {
		currentUserId: locals.user?.userId ?? null,
		moderators: moderators.ok ? (moderators.data.data ?? []) : [],
		accounts: accounts.ok
			? {
					...accounts.data.data,
					items: (accounts.data.data?.items ?? []).map((account) => ({
						...account,
						status: userStatusLabel(account.status)
					}))
				}
			: null,
		search,
		page,
		loadError:
			[
				moderators.ok ? null : moderators.error.message,
				accounts.ok ? null : accounts.error.message
			]
				.filter(Boolean)
				.join(' ') || null,
		moderatorForm: await superValidate<IStaffData>(yup(StaffSchema), { id: 'moderator' })
	};
};

export const actions: Actions = {
	createModerator: async ({ request, locals }) => {
		if (!isAdmin(locals.user)) error(403, 'Admins only');
		const form = await superValidate(request, yup(StaffSchema), { id: 'moderator' });
		if (!form.valid) return fail(400, { form });
		const { username, firstName, lastName, email, password, confirmedPassword } = form.data;
		const res = await call(() =>
			locals.api.admin.adminCreateModeratorPost({
				signUpDto: {
					userName: username,
					firstName,
					lastName,
					email,
					password,
					confirmedPassword,
					role: 'Moderator'
				}
			})
		);
		return res.ok ? message(form, 'Moderator created.') : applyApiError(form, res.error);
	},
	deleteModerator: async ({ request, locals }) => {
		if (!isAdmin(locals.user)) error(403, 'Admins only');
		const id = String((await request.formData()).get('id') ?? '');
		if (!id) return fail(400, { error: 'Choose a moderator to remove.' });
		const res = await call(() =>
			locals.api.admin.adminDeleteModeratorModeratorIdDelete({ moderatorId: id })
		);
		return res.ok ? { success: 'Moderator removed.' } : fail(400, { error: res.error.message });
	},
	setUserStatus: async ({ request, locals }: { request: Request; locals: App.Locals }) => {
		if (!isAdmin(locals.user)) error(403, 'Admins only');
		const formData = await request.formData();
		const userId = String(formData.get('userId') ?? '');
		const status = String(formData.get('status') ?? '');
		const reason = String(formData.get('reason') ?? '').trim();
		if (!userId || !isUserStatus(status))
			return fail(400, { error: 'Choose a valid account status.' });
		if (status === 'Disabled' && !reason)
			return fail(400, { error: 'Provide a reason when disabling an account.' });
		const result = await call(() =>
			locals.api.admin.adminUsersUserIdStatusPatch({
				userId,
				updateAdminUserStatusRequest: {
					status: userStatusCode(status),
					reason: reason || null
				}
			})
		);
		return result.ok
			? { success: 'Account status updated.' }
			: fail(400, { error: result.error.message });
	},
	deleteUser: async ({ request, locals }: { request: Request; locals: App.Locals }) => {
		if (!isAdmin(locals.user)) error(403, 'Admins only');
		const userId = String((await request.formData()).get('userId') ?? '');
		if (!userId) return fail(400, { error: 'Choose a user to remove.' });
		const result = await call(() => locals.api.admin.adminUsersUserIdDelete({ userId }));
		return result.ok ? { success: 'Account removed.' } : fail(400, { error: result.error.message });
	}
};
