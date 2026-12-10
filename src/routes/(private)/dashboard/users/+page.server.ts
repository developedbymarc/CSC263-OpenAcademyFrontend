import { StaffSchema, type IStaffData } from '#lib/forms.js';
import { superValidate, message } from 'sveltekit-superforms';
import { error, fail } from '@sveltejs/kit';
import { yup } from 'sveltekit-superforms/adapters';
import { applyApiError, call, toInt } from '#lib/server/api.ts';
import { isAdmin, isRoot } from '#lib/utils/roles.ts';

const USER_STATUSES = ['Active', 'Disabled'] as const;
const isUserStatus = (value: string): value is (typeof USER_STATUSES)[number] =>
	USER_STATUSES.includes(value as (typeof USER_STATUSES)[number]);

export const load = async ({ locals, url }) => {
	if (!isAdmin(locals.user)) error(403, 'Admins only');
	const search = url.searchParams.get('search')?.trim() ?? '';
	const parsedPage = Number(url.searchParams.get('page') ?? 1);
	const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
	const [moderators, admins, accounts] = await Promise.all([
		call(() => locals.api.admin.adminModeratorsGet()),
		isRoot(locals.user) ? call(() => locals.api.root.rootAdminsGet()) : null,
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
		admins: admins?.ok ? (admins.data.data ?? []) : null,
		accounts: accounts.ok ? accounts.data.data : null,
		search,
		page,
		loadError:
			[
				moderators.ok ? null : moderators.error.message,
				admins && !admins.ok ? admins.error.message : null,
				accounts.ok ? null : accounts.error.message
			]
				.filter(Boolean)
				.join(' ') || null,
		moderatorForm: await superValidate<IStaffData>(yup(StaffSchema), { id: 'moderator' }),
		adminForm: await superValidate<IStaffData>(yup(StaffSchema), { id: 'admin' })
	};
};

const create =
	(role: 'Moderator' | 'Admin', id: string) =>
	async ({ request, locals }: { request: Request; locals: App.Locals }) => {
		if ((role === 'Admin' && !isRoot(locals.user)) || (role === 'Moderator' && !isAdmin(locals.user))) {
			error(403, 'You do not have permission to create this role');
		}
		const form = await superValidate(request, yup(StaffSchema), { id });
		if (!form.valid) return fail(400, { form });
		const { username, firstName, lastName, email, password, confirmedPassword } = form.data;
		const signUpDto = {
			userName: username,
			firstName,
			lastName,
			email,
			password,
			confirmedPassword,
			role
		};
		const res = await call(() =>
			role === 'Moderator'
				? locals.api.admin.adminCreateModeratorPost({ signUpDto })
				: locals.api.root.rootCreateAdminPost({ signUpDto })
		);
		return res.ok ? message(form, `${role} created.`) : applyApiError(form, res.error);
	};

const remove =
	(kind: 'moderator' | 'admin') =>
	async ({ request, locals }: { request: Request; locals: App.Locals }) => {
		if ((kind === 'admin' && !isRoot(locals.user)) || (kind === 'moderator' && !isAdmin(locals.user))) {
			error(403, 'You do not have permission to remove this role');
		}
		const id = String((await request.formData()).get('id') ?? '');
		const res = await call(() =>
			kind === 'moderator'
				? locals.api.admin.adminDeleteModeratorModeratorIdDelete({ moderatorId: id })
				: locals.api.root.rootDeleteAdminAdminIdDelete({ adminId: id })
		);
		return res.ok ? { success: true } : fail(400, { error: res.error.message });
	};

export const actions = {
	createModerator: create('Moderator', 'moderator'),
	createAdmin: create('Admin', 'admin'),
	deleteModerator: remove('moderator'),
	deleteAdmin: remove('admin'),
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
				updateAdminUserStatusRequest: { status, reason: reason || null }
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
