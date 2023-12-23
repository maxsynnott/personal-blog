import { z } from 'zod';
import { ArticleAttributes } from './ArticleAttributes';

export const ArticleResponse = z.object({
	id: z.number(),
	attributes: ArticleAttributes,
});

export type ArticleResponse = z.infer<typeof ArticleResponse>;
