import dotenv from 'dotenv';
dotenv.config();

import { getEnvVar } from './utilities/getEnvVar';

import express from 'express';
import payload from 'payload';

const app = express();

// Redirect root to Admin panel
app.get('/', (_, res) => {
	res.redirect('/admin');
});

const start = async () => {
	// Initialize Payload
	await payload.init({
		secret: getEnvVar('PAYLOAD_SECRET'),
		express: app,
		onInit: async () => {
			payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
		},
	});

	// Add your own express routes here

	const port = process.env.PORT ?? 8080;
	app.listen(port, async () => {
		if (getEnvVar('NODE_ENV') === 'development') {
			console.log(`Listening on http://localhost:${port}`);
		}
	});
};

start();
