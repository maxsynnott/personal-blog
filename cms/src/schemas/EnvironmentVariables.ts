import { z } from 'zod';

export const EnvironmentVariables = z.object({
	NODE_ENV: z.enum(['development', 'production', 'test']),
	DATABASE_URI: z.string(),
	PAYLOAD_SECRET: z.string(),
	REVALIDATE_API_TOKEN: z.string(),
	PAYLOAD_SEED: z.string().optional(),
});

export type EnvironmentVariables = z.infer<typeof EnvironmentVariables>;
