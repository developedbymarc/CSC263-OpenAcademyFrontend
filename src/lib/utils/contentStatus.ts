const STATUS_LABELS = ['Draft', 'Published', 'ModerationHold'] as const;

export type ContentStatus = (typeof STATUS_LABELS)[number];

export const contentStatusCode = (status: ContentStatus): number => STATUS_LABELS.indexOf(status);

export const contentStatusLabel = (status: string | number): string => {
	if (typeof status === 'number') return STATUS_LABELS[status] ?? `Unknown (${status})`;
	return status;
};
