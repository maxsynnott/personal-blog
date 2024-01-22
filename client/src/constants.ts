import { getPublicEnvVar } from './utilities/getPublicEnvVar';

export const CMS_API_BASE_URL = `${getPublicEnvVar(
	'NEXT_PUBLIC_CMS_BASE_URL',
)}/api`;
