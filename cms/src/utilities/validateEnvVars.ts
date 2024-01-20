import { EnvironmentVariables } from '../schemas/EnvironmentVariables';

export const validateEnvVars = () => {
	EnvironmentVariables.parse(process.env);
};
