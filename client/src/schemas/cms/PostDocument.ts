import { z } from 'zod';
import { RichTextResponse } from './RichTextResponse';

export const PostDocument = z.object({
	id: z.number(),
	slug: z.string(),
	title: z.string().nullable(),
	body: RichTextResponse.nullable(),
	bodyHtml: z.string().nullable(),
	createdAt: z.string().datetime(),
	updatedAt: z.string().datetime(),
});

export type PostDocument = z.infer<typeof PostDocument>;
