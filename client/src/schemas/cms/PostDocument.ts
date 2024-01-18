import { z } from 'zod';
import { SerializedLexicalEditorData } from '../lexical/SerializedLexicalEditorData';
import { UserDocument } from './UserDocument';
import { SeoMetadata } from './SeoMetadata';

export const PostDocument = z.object({
	id: z.number(),
	description: z.string(),
	slug: z.string(),
	title: z.string(),
	body: SerializedLexicalEditorData.nullable(),
	createdAt: z.string().datetime(),
	updatedAt: z.string().datetime(),
	author: z.union([z.number(), UserDocument]),
	_status: z.enum(['draft', 'published']),
	meta: SeoMetadata,
});

export type PostDocument = z.infer<typeof PostDocument>;
