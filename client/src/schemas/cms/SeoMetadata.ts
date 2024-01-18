import { z } from 'zod';
import { MediaDocument } from './MediaDocument';

export const SeoMetadata = z.object({
	title: z.string(),
	description: z.string(),
	image: z.union([z.number(), MediaDocument]).nullish(),
});

export type SeoMetadata = z.infer<typeof SeoMetadata>;
