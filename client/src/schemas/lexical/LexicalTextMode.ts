import { z } from 'zod';

export const LexicalTextMode = z.enum(['normal', 'token', 'segmented']);

export type LexicalTextMode = z.infer<typeof LexicalTextMode>;
