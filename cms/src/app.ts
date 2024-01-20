import express from 'express';
import payload from 'payload';
import { validateEnvVars } from './utilities/validateEnvVars';
import { validatePublicEnvVars } from './utilities/validatePublicEnvVars';

export const initApp = async ({ payloadSecret }: { payloadSecret: string }) => {
	validateEnvVars();
	validatePublicEnvVars();

	const app = express();

	await payload.init({
		secret: payloadSecret,
		express: app,
		onInit: async () => {
			payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
		},
	});

	return app;
};
