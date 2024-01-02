import { z } from 'zod';

export const LexicalElementFormat = z.enum([
	'',
	'left',
	'start',
	'center',
	'right',
	'end',
	'justify',
]);

export type LexicalElementFormat = z.infer<typeof LexicalElementFormat>;
