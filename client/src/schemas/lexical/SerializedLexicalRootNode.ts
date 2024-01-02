import { z } from 'zod';
import { SerializedLexicalElementNode } from './SerializedLexicalElementNode';

export const SerializedLexicalRootNode = SerializedLexicalElementNode.extend({
	type: z.literal('root'),
});

export type SerializedLexicalRootNode = z.infer<
	typeof SerializedLexicalRootNode
>;
