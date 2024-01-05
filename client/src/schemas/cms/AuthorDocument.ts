import { z } from 'zod';
import { UserDocument } from './UserDocument';
import { MediaDocument } from './MediaDocument';

export const AuthorDocument = z.object({
	id: z.number(),
	displayName: z.string(),
	owner: z.union([z.number(), UserDocument]),
	avatar: z.union([z.number(), MediaDocument]).nullable(),
	updatedAt: z.string().datetime(),
	createdAt: z.string().datetime(),
});

export type AuthorDocument = z.infer<typeof AuthorDocument>;
