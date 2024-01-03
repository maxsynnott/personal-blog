import { z } from 'zod';
import { FileData } from './FileData';

export const MediaDocument = FileData.extend({
	id: z.number(),
	alt: z.string().nullable(),
	updatedAt: z.string().datetime(),
	createdAt: z.string().datetime(),
	sizes: z.record(z.string(), FileData),
});

export type MediaDocument = z.infer<typeof MediaDocument>;
