import { z } from 'zod';

export const PublicEnvironmentVariables = z.object({
	PAYLOAD_PUBLIC_CLIENT_BASE_URL: z.string(),
	PAYLOAD_PUBLIC_SERVER_BASE_URL: z.string(),
	PAYLOAD_PUBLIC_ENABLE_AUTOLOGIN: z.string().optional(),
});

export type PublicEnvironmentVariables = z.infer<
	typeof PublicEnvironmentVariables
>;
