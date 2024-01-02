import { z } from 'zod';
import { SerializedLexicalNode } from './SerializedLexicalNode';
import { LexicalTextMode } from './LexicalTextMode';
import { LexicalTextFormat } from './LexicalTextFormat';
import { LexicalTextDetail } from './LexicalTextDetail';

export const SerializedLexicalTextNode = SerializedLexicalNode.extend({
	type: z.literal('text'),
	detail: LexicalTextDetail,
	format: LexicalTextFormat,
	mode: LexicalTextMode,
	style: z.string(),
	text: z.string(),
});

export type SerializedLexicalTextNode = z.infer<
	typeof SerializedLexicalTextNode
>;
