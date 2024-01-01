import { EnvironmentVariables } from '../schemas/EnvironmentVariables';

const env = EnvironmentVariables.parse(process.env);

export const getEnvVar = (key: keyof EnvironmentVariables) => env[key];
