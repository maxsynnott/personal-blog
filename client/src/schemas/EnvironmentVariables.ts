import { z } from 'zod';

export const EnvironmentVariables = z.object({
	STRAPI_API_TOKEN: z.string(),
	REVALIDATE_API_TOKEN: z.string(),
	PAYLOAD_API_BASE_URL: z.string(),
});

export type EnvironmentVariables = z.infer<typeof EnvironmentVariables>;
