import type { WhoAmIDto } from '#lib/api/index.ts';

const roleOf = (user: Pick<WhoAmIDto, 'role'> | null | undefined) =>
	user?.role.trim().toLowerCase() ?? '';

export const isAdmin = (user: Pick<WhoAmIDto, 'role'> | null | undefined) =>
	roleOf(user) === 'admin';

export const isRoot = (user: Pick<WhoAmIDto, 'role'> | null | undefined) => roleOf(user) === 'root';

export const canManageCourses = (user: Pick<WhoAmIDto, 'role'> | null | undefined) =>
	roleOf(user) === 'instructor';

export const canEnroll = (user: Pick<WhoAmIDto, 'role'> | null | undefined) =>
	roleOf(user) === 'student';

export const canModerate = (user: Pick<WhoAmIDto, 'role'> | null | undefined) =>
	['moderator', 'admin'].includes(roleOf(user));
