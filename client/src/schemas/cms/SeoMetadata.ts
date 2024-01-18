import { z } from 'zod';

export const SeoMetadata = z.object({
	title: z.string(),
	description: z.string(),
});

export type SeoMetadata = z.infer<typeof SeoMetadata>;
