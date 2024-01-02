import { z } from 'zod';

export const LexicalTextFormat = z.enum([
	'code',
	'bold',
	'underline',
	'strikethrough',
	'italic',
	'highlight',
	'subscript',
	'superscript',
]);

export type LexicalTextFormat = z.infer<typeof LexicalTextFormat>;
