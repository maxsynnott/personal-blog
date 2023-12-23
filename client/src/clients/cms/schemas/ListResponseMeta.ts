import { z } from 'zod';

export const ListResponseMeta = z.object({
	pagination: z.object({
		page: z.number(),
		pageSize: z.number(),
		pageCount: z.number(),
		total: z.number(),
	}),
});

export type ListResponseMeta = z.infer<typeof ListResponseMeta>;
