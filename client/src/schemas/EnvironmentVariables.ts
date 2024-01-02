import { z } from 'zod';

export const EnvironmentVariables = z.object({
	REVALIDATE_API_TOKEN: z.string(),
});

export type EnvironmentVariables = z.infer<typeof EnvironmentVariables>;
