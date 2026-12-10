import { StaffSchema, type IStaffData } from '#lib/forms.js';
import { error, fail } from '@sveltejs/kit';
import { message, superValidate } from 'sveltekit-superforms';
import { yup } from 'sveltekit-superforms/adapters';
import { applyApiError, call } from '#lib/server/api.ts';
import { isRoot } from '#lib/utils/roles.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!isRoot(locals.user)) error(403, 'Root administrators only');

	const admins = await call(() => locals.api.root.rootAdminsGet());
	return {
		admins: admins.ok ? (admins.data.data ?? []) : null,
		loadError: admins.ok ? null : admins.error.message,
		adminForm: await superValidate<IStaffData>(yup(StaffSchema), { id: 'root-admin' })
	};
};

export const actions: Actions = {
	createAdmin: async ({ request, locals }) => {
		if (!isRoot(locals.user)) error(403, 'Root administrators only');
		const form = await superValidate(request, yup(StaffSchema), { id: 'root-admin' });
		if (!form.valid) return fail(400, { form });

		const { username, firstName, lastName, email, password, confirmedPassword } = form.data;
		const result = await call(() =>
			locals.api.root.rootCreateAdminPost({
				signUpDto: {
					userName: username,
					firstName,
					lastName,
					email,
					password,
					confirmedPassword,
					role: 'Admin'
				}
			})
		);
		return result.ok ? message(form, 'Admin created.') : applyApiError(form, result.error);
	},
	deleteAdmin: async ({ request, locals }) => {
		if (!isRoot(locals.user)) error(403, 'Root administrators only');
		const adminId = String((await request.formData()).get('adminId') ?? '').trim();
		if (!adminId) return fail(400, { error: 'Choose an admin to remove.' });

		const result = await call(() => locals.api.root.rootDeleteAdminAdminIdDelete({ adminId }));
		return result.ok ? { success: 'Admin removed.' } : fail(400, { error: result.error.message });
	}
};
