import { z } from 'zod';
import { ArticleResponse } from './ArticleResponse';
import { ListResponseMeta } from './ListResponseMeta';

export const ArticleListResponse = z.object({
	data: z.array(ArticleResponse),
	meta: ListResponseMeta,
});

export type ArticleListResponse = z.infer<typeof ArticleListResponse>;
