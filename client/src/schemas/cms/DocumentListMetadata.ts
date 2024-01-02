import { z } from 'zod';

export const DocumentListMetaData = z.object({
	page: z.number(),
	totalPages: z.number(),
	pagingCounter: z.number(),
	prevPage: z.number().nullable(),
	nextPage: z.number().nullable(),
	hasNextPage: z.boolean(),
	hasPrevPage: z.boolean(),
	limit: z.number(),
	totalDocs: z.number(),
});

export type DocumentListMetaData = z.infer<typeof DocumentListMetaData>;
