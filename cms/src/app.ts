import express from 'express';
import payload from 'payload';

export const initApp = async ({ payloadSecret }: { payloadSecret: string }) => {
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
