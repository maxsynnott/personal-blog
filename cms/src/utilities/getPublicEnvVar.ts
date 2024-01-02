import { PublicEnvironmentVariables } from '../schemas/PublicEnvironmentVariables';

const env = PublicEnvironmentVariables.parse(process.env);

export const getPublicEnvVar = (key: keyof PublicEnvironmentVariables) =>
	env[key];
