import { PublicEnvironmentVariables } from '../schemas/PublicEnvironmentVariables';

// "Note that dynamic lookups will not be inlined" from: https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables#bundling-environment-variables-for-the-browser
// Due to this we must manually reference the environment variables we want to use in the browser.
const env = PublicEnvironmentVariables.parse({
	PAYLOAD_PUBLIC_CLIENT_BASE_URL: process.env.PAYLOAD_PUBLIC_CLIENT_BASE_URL,
});

export const getPublicEnvVar = (key: keyof PublicEnvironmentVariables) =>
	env[key];
