import { z } from 'zod';

export const SeoMetadata = z.object({
	title: z.string().nullable(),
	description: z.string().nullable(),
});

export type SeoMetadata = z.infer<typeof SeoMetadata>;
