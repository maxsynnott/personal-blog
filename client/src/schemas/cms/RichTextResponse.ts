import { z } from 'zod';
import { SerializedLexicalRootNode } from '../lexical/SerializedLexicalRootNode';

export const RichTextResponse = z.object({ root: SerializedLexicalRootNode });

export type RichTextResponse = z.infer<typeof RichTextResponse>;
