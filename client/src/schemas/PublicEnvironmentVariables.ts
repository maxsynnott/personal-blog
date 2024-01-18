import { z } from 'zod';

export const PublicEnvironmentVariables = z.object({
	NEXT_PUBLIC_CMS_BASE_URL: z.string(),
	NEXT_PUBLIC_CLIENT_BASE_URL: z.string(),
});

export type PublicEnvironmentVariables = z.infer<
	typeof PublicEnvironmentVariables
>;
