import { PublicEnvironmentVariables } from '../schemas/PublicEnvironmentVariables';

// "Note that dynamic lookups will not be inlined" from: https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables#bundling-environment-variables-for-the-browser
// Due to this we must manually reference the environment variables we want to use in the browser.
const publicEnvironmentVariables = {
	NEXT_PUBLIC_CMS_BASE_URL: process.env.NEXT_PUBLIC_CMS_BASE_URL,
};

const env = PublicEnvironmentVariables.parse(publicEnvironmentVariables);

export const getPublicEnvVar = (key: keyof PublicEnvironmentVariables) =>
	env[key];
