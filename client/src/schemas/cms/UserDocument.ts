import { z } from 'zod';
import { MediaDocument } from './MediaDocument';

export const UserDocument = z.object({
	id: z.number(),
	updatedAt: z.string().datetime(),
	createdAt: z.string().datetime(),
	loginAttempts: z.number().nullable(),
	displayName: z.string(),
	avatar: z.union([z.number(), MediaDocument]).optional(),
});

export type UserDocument = z.infer<typeof UserDocument>;
