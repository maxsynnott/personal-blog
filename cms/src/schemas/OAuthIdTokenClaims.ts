import { z } from 'zod';

const GoogleIdTokenClaims = z.object({
	email: z.string().email(),
	name: z.string(),
	sub: z.string(),
});

const FacebookIdTokenClaims = z.object({
	email: z.string().email(),
	name: z.string(),
	sub: z.string(),
});

export const IdTokenClaims = z.union([
	GoogleIdTokenClaims,
	FacebookIdTokenClaims,
]);

export type IdTokenClaims = z.infer<typeof IdTokenClaims>;
