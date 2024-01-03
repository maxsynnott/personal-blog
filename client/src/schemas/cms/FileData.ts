import { z } from 'zod';

export const FileData = z.object({
	url: z.string().nullable(),
	width: z.number().nullable(),
	height: z.number().nullable(),
	mimeType: z.string().nullable(),
	filesize: z.number().nullable(),
	filename: z.string().nullable(),
});

export type FileData = z.infer<typeof FileData>;
