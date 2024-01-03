import { PublicEnvironmentVariables } from '../schemas/PublicEnvironmentVariables';

type PublicEnvironmentVariablesKey = keyof PublicEnvironmentVariables;

// "Note that dynamic lookups will not be inlined" from: https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables#bundling-environment-variables-for-the-browser
// Due to this we must manually reference the environment variables we want to use in the browser.
const envObjectToParse: Record<
	PublicEnvironmentVariablesKey,
	string | undefined
> = {
	PAYLOAD_PUBLIC_CLIENT_BASE_URL: process.env.PAYLOAD_PUBLIC_CLIENT_BASE_URL,
	PAYLOAD_PUBLIC_SERVER_BASE_URL: process.env.PAYLOAD_PUBLIC_SERVER_BASE_URL,
};

const env = PublicEnvironmentVariables.parse(envObjectToParse);

export const getPublicEnvVar = (key: PublicEnvironmentVariablesKey) => env[key];
