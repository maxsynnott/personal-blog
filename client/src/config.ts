import { getEnvVar } from './utilities/getEnvVar';

export const config = {
	services: {
		email: {
			apiKey: getEnvVar('RESEND_API_KEY'),
			audiences: {
				subscribers: {
					id: '7a137499-106a-4c15-bb6e-3ee2c909f9bb',
				},
			},
		},
	},
} as const;
