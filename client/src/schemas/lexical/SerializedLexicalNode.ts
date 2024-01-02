import { z } from 'zod';

export const SerializedLexicalNode = z.object({
	type: z.string(),
	version: z.number(),
});

export type SerializedLexicalNode = z.infer<typeof SerializedLexicalNode>;
