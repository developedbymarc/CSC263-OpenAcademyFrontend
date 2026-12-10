import { enhance as kitEnhance } from '$app/forms';

export function enhanceWithPending(
	form: HTMLFormElement,
	setPending: (pending: boolean) => void
) {
	return kitEnhance(form, () => {
		setPending(true);
		return async ({ update }) => {
			try {
				await update();
			} finally {
				setPending(false);
			}
		};
	});
}
