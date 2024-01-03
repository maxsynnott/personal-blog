import { z } from 'zod';

export const UserDocument = z.object({
	id: z.number(),
	updatedAt: z.string().datetime(),
	createdAt: z.string().datetime(),
	email: z.string(),
	loginAttempts: z.number().nullable(),
	lockUntil: z.string().nullable(),
});

export type UserDocument = z.infer<typeof UserDocument>;
