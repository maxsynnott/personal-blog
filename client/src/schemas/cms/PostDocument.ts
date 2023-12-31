import { z } from 'zod';

export const PostDocument = z.object({
	id: z.number(),
	slug: z.string(),
	title: z.string().nullable(),
	body: z.any().nullable(),
	bodyHtml: z.string().nullable(),
	createdAt: z.string().datetime(),
	updatedAt: z.string().datetime(),
});

export type PostDocument = z.infer<typeof PostDocument>;
