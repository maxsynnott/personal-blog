import { z } from 'zod';

export const EnvironmentVariables = z.object({
	NODE_ENV: z.enum(['development', 'production']),
	DATABASE_URI: z.string(),
	PAYLOAD_SECRET: z.string(),
	REVALIDATE_API_TOKEN: z.string(),
	OIDC_SECRET: z.string(),
	OIDC_CLIENT_ID: z.string(),
	OIDC_CLIENT_SECRET: z.string(),
	OIDC_ISSUER_BASE_URL: z.string(),
	OIDC_ISSUER_DOMAIN: z.string(),
	PAYLOAD_PUBLIC_CLIENT_BASE_URL: z.string(),
	PAYLOAD_PUBLIC_SERVER_BASE_URL: z.string(),
});

export type EnvironmentVariables = z.infer<typeof EnvironmentVariables>;
