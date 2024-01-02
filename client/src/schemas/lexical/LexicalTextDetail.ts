import { z } from 'zod';

export const LexicalTextDetail = z.enum(['directionless', 'unmergable']);

export type LexicalTextDetail = z.infer<typeof LexicalTextDetail>;
