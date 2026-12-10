import { API_BASE_URL } from '$app/env/private';
import type { RequestEvent } from '@sveltejs/kit';
import { message, setError, type SuperValidated } from 'sveltekit-superforms';
import {
	AdminApi,
	AuthApi,
	BaseAPI,
	Configuration,
	CourseProgressApi,
	CoursesApi,
	LessonApi,
	LessonAssetsApi,
	MeApi,
	ModerationApi,
	ModuleApi,
	QuizApi,
	QuizAttemptsApi,
	ReportsApi,
	ResponseError,
	RootApi,
	type AdminUsersGetPageParameter,
	type Middleware
} from '#lib/api/index.ts';
import { ApiResponseOfLessonAssetDtoFromJSON } from '#lib/api/models/ApiResponseOfLessonAssetDto.ts';
import { ApiResponseOfCourseThumbnailDtoFromJSON } from '#lib/api/models/ApiResponseOfCourseThumbnailDto.ts';

/** Name of the antiforgery header the backend expects (ASP.NET default is "X-CSRF-TOKEN"). */
const CSRF_HEADER = 'X-CSRF-TOKEN';
/** Multipart field names required by the API contract; generated IFormFile serialization is incorrect. */
const AVATAR_FIELD = 'profileImage';
const LESSON_ASSET_FIELD = 'file';
const COURSE_THUMBNAIL_FIELD = 'thumbnailImage';
const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
const API_ORIGIN = new URL(API_BASE_URL).origin;

class CsrfTokenError extends Error {}

/**
 * The generator emits an empty interface (`CourseCatalogPageDtoPage`, `{}`) for every int/long in the OpenAPI document
 * (order, page, pageSize, totalCount, ids, sizeBytes, ...). At runtime these are plain JSON numbers.
 */
export type ApiInt = AdminUsersGetPageParameter;
/** number -> generated `{}` int type (for request bodies / query params). */
export const toInt = (x: number) => x as unknown as ApiInt;
/** generated `{}` int type -> number (for response values). */
export const fromInt = (x: ApiInt | null | undefined, fallback = 0) =>
	typeof x === 'number' ? x : Number(x ?? fallback);

// ---------- errors ----------

export type ApiFailure = {
	status: number;
	code: string;
	message: string;
	details?: Record<string, string[]> | null;
};
export type CallResult<T> = { ok: true; data: T } | { ok: false; error: ApiFailure };

async function toFailure(e: unknown): Promise<ApiFailure> {
	if (e instanceof ResponseError) {
		const status = e.response.status;
		try {
			const body = await e.response.clone().json();
			const err = body?.error ?? body;
			if (err?.message)
				return {
					status,
					code: err.code ?? String(status),
					message: err.message,
					details: err.details
				};
			// ASP.NET ProblemDetails / validation problem
			if (body?.errors)
				return {
					status,
					code: 'validation',
					message: body.title ?? 'Validation failed',
					details: body.errors
				};
			if (body?.title) return { status, code: String(status), message: body.title };
		} catch {
			/* not JSON */
		}
		return { status, code: String(status), message: e.response.statusText || 'Request failed' };
	}
	if (e instanceof CsrfTokenError) {
		return { status: 0, code: 'csrf', message: e.message };
	}
	return { status: 0, code: 'network', message: 'Could not reach the server' };
}

/** Runs an SDK call and normalises thrown errors and `{ success: false }` envelopes. */
export async function call<T>(fn: () => Promise<T>): Promise<CallResult<T>> {
	try {
		const data = await fn();
		const envl = data as {
			success?: boolean;
			error?: { code?: string; message?: string; details?: Record<string, string[]> } | null;
		};
		if (envl && typeof envl === 'object' && envl.success === false) {
			return {
				ok: false,
				error: {
					status: 400,
					code: envl.error?.code ?? 'error',
					message: envl.error?.message ?? 'Request failed',
					details: envl.error?.details
				}
			};
		}
		return { ok: true, data };
	} catch (e) {
		return { ok: false, error: await toFailure(e) };
	}
}

/** Maps an API failure onto a superform: per-field errors when `details` match, otherwise a form message. */
export function applyApiError<T extends Record<string, unknown>>(
	form: SuperValidated<T>,
	error: ApiFailure
) {
	const fields = Object.keys(form.data);
	let result: ReturnType<typeof setError> | undefined;
	for (const [key, msgs] of Object.entries(error.details ?? {})) {
		const field = fields.find((f) => f.toLowerCase() === key.toLowerCase());
		if (field) result = setError(form, field as never, msgs);
	}
	return (
		result ??
		message(form, error.message as never, {
			status: error.status >= 400 && error.status < 600 ? (error.status as 400) : 400
		})
	);
}

// ---------- cookies ----------

type ParsedCookie = {
	name: string;
	value: string;
	path: string;
	httpOnly: boolean;
	secure: boolean;
	sameSite?: 'lax' | 'strict' | 'none';
	maxAge?: number;
	expires?: Date;
};

function parseSetCookie(header: string): ParsedCookie {
	const [pair, ...attrs] = header.split(';').map((s) => s.trim());
	const eq = pair.indexOf('=');
	const c: ParsedCookie = {
		name: pair.slice(0, eq),
		value: pair.slice(eq + 1),
		path: '/',
		httpOnly: false,
		secure: false
	};
	for (const a of attrs) {
		const [k, ...v] = a.split('=');
		const val = v.join('=');
		switch (k.toLowerCase()) {
			case 'path':
				c.path = val || '/';
				break;
			case 'httponly':
				c.httpOnly = true;
				break;
			case 'secure':
				c.secure = true;
				break;
			case 'samesite':
				c.sameSite = val.toLowerCase() as ParsedCookie['sameSite'];
				break;
			case 'max-age':
				c.maxAge = Number(val);
				break;
			case 'expires':
				c.expires = new Date(val);
				break;
		}
	}
	return c;
}

// ---------- api factory ----------

/** Raw requests for multipart endpoints and non-JSON responses the generated client cannot deserialize. */
class RawApi extends BaseAPI {
	get(path: string) {
		return this.request({ path, method: 'GET', headers: {} });
	}

	put(path: string, body: FormData) {
		return this.request({ path, method: 'PUT', headers: {}, body });
	}

	post(path: string, body: FormData) {
		return this.request({ path, method: 'POST', headers: {}, body });
	}
}

/**
 * Creates the SDK clients for one incoming request. Forwards the browser's cookies to the backend,
 * relays the backend's Set-Cookie headers back to the browser, and attaches the CSRF header to mutating calls.
 */
export function createApi(
	event: Pick<RequestEvent, 'request' | 'cookies' | 'fetch' | 'getClientAddress'>
) {
	const jar = new Map<string, string>();
	for (const part of (event.request.headers.get('cookie') ?? '').split(';')) {
		const i = part.indexOf('=');
		if (i > 0) jar.set(part.slice(0, i).trim(), part.slice(i + 1).trim());
	}
	let csrf: string | null | undefined;

	const middleware: Middleware = {
		async pre({ url, init }) {
			if (new URL(url).origin !== API_ORIGIN) {
				throw new Error('Refusing to send API credentials outside the configured API origin.');
			}
			const headers = new Headers(init.headers);
			const method = (init.method ?? 'GET').toUpperCase();
			if (!SAFE_METHODS.has(method) && !url.includes('/Auth/csrf')) {
				if (!csrf) csrf = (await auth.authCsrfGet()).data?.requestToken ?? null;
				if (!csrf)
					throw new CsrfTokenError('Could not obtain the CSRF token; the request was not sent.');
				headers.set(CSRF_HEADER, csrf);
			}
			headers.set('Cookie', [...jar].map(([k, v]) => `${k}=${v}`).join('; '));
			// The backend only sees plain HTTP from this container: pass on what the visitor used.
			headers.set('X-Forwarded-Proto', 'https');
			headers.set('X-Forwarded-For', event.getClientAddress());
			return { url, init: { ...init, headers } };
		},
		async post({ url, response }) {
			const setCookies = response.headers.getSetCookie();
			// The antiforgery token is bound to the user: a new session needs a new token.
			if (setCookies.length > 0 && !url.includes('/Auth/csrf')) csrf = undefined;

			for (const raw of setCookies) {
				const c = parseSetCookie(raw);
				const expired = c.maxAge === 0 || (c.expires && c.expires.getTime() <= Date.now());
				if (expired) jar.delete(c.name);
				else jar.set(c.name, c.value);
				// Re-emit with the backend's own attributes (an expired cookie stays expired). event.cookies.delete()
				// would use SvelteKit's defaults and the browser may ignore it if Secure/SameSite/prefix differ.
				event.cookies.set(c.name, expired ? '' : c.value, {
					path: c.path,
					httpOnly: c.httpOnly,
					secure: c.secure,
					sameSite: c.sameSite,
					maxAge: expired ? 0 : c.maxAge,
					expires: expired ? new Date(0) : c.expires,
					encode: (v) => v
				});
			}
		}
	};

	const config = new Configuration({
		basePath: API_BASE_URL.replace(/\/+$/, ''),
		credentials: 'include',
		fetchApi: event.fetch,
		middleware: [middleware]
	});
	const auth = new AuthApi(config);

	return {
		auth,
		me: new MeApi(config),
		courses: new CoursesApi(config),
		modules: new ModuleApi(config),
		lessons: new LessonApi(config),
		assets: new LessonAssetsApi(config),
		admin: new AdminApi(config),
		moderation: new ModerationApi(config),
		quizzes: new QuizApi(config),
		quizAttempts: new QuizAttemptsApi(config),
		progress: new CourseProgressApi(config),
		reports: new ReportsApi(config),
		root: new RootApi(config),
		/** PUT /Me/avatar as multipart (the generated client sends no file). */
		uploadAvatar: (file: File) => {
			const body = new FormData();
			body.append(AVATAR_FIELD, file, file.name);
			return new RawApi(config).put('/Me/avatar', body);
		},
		/** PUT /Courses/{id}/thumbnail as multipart; the generated client serializes IFormFile metadata instead of bytes. */
		uploadCourseThumbnail: async (courseId: string, file: File) => {
			const body = new FormData();
			body.append(COURSE_THUMBNAIL_FIELD, file, file.name);
			const response = await new RawApi(config).put(
				`/Courses/${encodeURIComponent(courseId)}/thumbnail`,
				body
			);
			return ApiResponseOfCourseThumbnailDtoFromJSON(await response.json());
		},
		/** The certificate endpoint returns raw HTML rather than an ApiResponse envelope. */
		getCourseCertificate: (courseId: string) =>
			new RawApi(config)
				.get(`/Courses/${encodeURIComponent(courseId)}/Progress/Certificate`)
				.then((response) => response.text()),
		/** POST lesson media as multipart; the generated methods incorrectly serialize File as a form URL value. */
		uploadLessonAsset: async (
			courseId: string,
			moduleId: string,
			lessonId: string,
			file: File,
			kind: 'images' | 'videos'
		) => {
			const body = new FormData();
			body.append(LESSON_ASSET_FIELD, file, file.name);
			const path = `/Courses/${encodeURIComponent(courseId)}/Modules/${encodeURIComponent(moduleId)}/Lessons/${encodeURIComponent(lessonId)}/Assets/${kind}`;
			const response = await new RawApi(config).post(path, body);
			return ApiResponseOfLessonAssetDtoFromJSON(await response.json());
		}
	};
}
export type Api = ReturnType<typeof createApi>;
