import { AnyZodObject, ZodArray, z } from 'zod';

export const createDocumentListResponseSchema = <Document extends AnyZodObject>(
	document: Document
) => {
	return z.object({
		docs: document.array(),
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
};
