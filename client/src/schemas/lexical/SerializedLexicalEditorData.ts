import { z } from 'zod';
import { SerializedLexicalRootNode } from './SerializedLexicalRootNode';

export const SerializedLexicalEditorData = z
	.object({ root: SerializedLexicalRootNode })
	.passthrough();

export type SerializedLexicalEditorData = z.infer<
	typeof SerializedLexicalEditorData
>;
