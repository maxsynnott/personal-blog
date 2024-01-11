import { z } from 'zod';
import { SerializedLexicalEditorData } from '../lexical/SerializedLexicalEditorData';
import { UserDocument } from './UserDocument';

export const PostDocument = z.object({
	id: z.number(),
	slug: z.string(),
	title: z.string().nullable(),
	body: SerializedLexicalEditorData.nullable(),
	createdAt: z.string().datetime(),
	updatedAt: z.string().datetime(),
	author: z.union([z.number(), UserDocument]),
});

export type PostDocument = z.infer<typeof PostDocument>;
