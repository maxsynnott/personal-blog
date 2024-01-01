import { z } from 'zod';

export const EnvironmentVariables = z.object({
	NODE_ENV: z.enum(['development', 'production']),
	DATABASE_URI: z.string(),
	PAYLOAD_SECRET: z.string(),
	CLIENT_API_BASE_URL: z.string(),
	REVALIDATE_API_TOKEN: z.string(),
});

export type EnvironmentVariables = z.infer<typeof EnvironmentVariables>;
