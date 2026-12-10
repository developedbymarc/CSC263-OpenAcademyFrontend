import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	API_BASE_URL: {
		description: 'Base URL of the OpenAcademy backend',
		schema: (value) => value ?? 'https://localhost:7034'
	},
	ACCESS_COOKIE_NAME: {
		description: 'Name of the backend access-token cookie',
		schema: (value) => value ?? 'AccessToken'
	},
	REFRESH_COOKIE_NAME: {
		description: 'Name of the backend refresh-token cookie',
		schema: (value) => value ?? 'RefreshToken'
	}
});
