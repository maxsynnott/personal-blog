import { z } from 'zod';
import { StrapiRichTextBlocks } from './StrapiRichTextBlocks';

export const ArticleAttributes = z.object({
	slug: z.string(),
	title: z.string().nullable(),
	description: z.string().nullable(),
	content: StrapiRichTextBlocks.nullable(),
	createdAt: z.string().datetime(),
	updatedAt: z.string().datetime(),
	publishedAt: z.string().datetime().nullable(),
});

export type ArticleAttributes = z.infer<typeof ArticleAttributes>;
