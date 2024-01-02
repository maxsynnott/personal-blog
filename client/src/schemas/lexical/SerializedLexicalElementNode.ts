import { z } from 'zod';
import { SerializedLexicalNode } from './SerializedLexicalNode';
import { LexicalElementFormat } from './LexicalElementFormat';

export const SerializedLexicalElementNode = SerializedLexicalNode.extend({
	direction: z.enum(['ltr', 'rtl']).nullable(),
	format: LexicalElementFormat,
	indent: z.number(),
	children: z.array(SerializedLexicalNode),
});

export type SerializedLexicalElementNode = z.infer<
	typeof SerializedLexicalElementNode
>;
