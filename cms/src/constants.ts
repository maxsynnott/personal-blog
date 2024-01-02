import { getPublicEnvVar } from './utilities/getPublicEnvVar';

export const CLIENT_API_BASE_URL = `${getPublicEnvVar(
	'PAYLOAD_PUBLIC_CLIENT_BASE_URL'
)}/api`;
