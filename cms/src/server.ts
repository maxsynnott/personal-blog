import dotenv from 'dotenv';
dotenv.config();

import { getEnvVar } from './utilities/getEnvVar';

import express from 'express';
import payload from 'payload';
import cookieParser from 'cookie-parser';
import { auth0Middleware } from './middleware/auth0Middleware';
import { populateReqUser } from './middleware/populateReqUser';

const app = express();

// Redirect root to Admin panel
app.get('/', (_, res) => {
	res.redirect('/admin');
});

const start = async () => {
	app.use(cookieParser(getEnvVar('PAYLOAD_SECRET')));
	app.use(auth0Middleware);

	// Initialize Payload
	await payload.init({
		secret: getEnvVar('PAYLOAD_SECRET'),
		express: app,
		onInit: async () => {
			payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
		},
	});

	app.use(payload.authenticate);
	app.use(populateReqUser);

	// Add your own express routes here

	const port = process.env.PORT ?? 8080;
	app.listen(port, async () => {
		if (getEnvVar('NODE_ENV') === 'development') {
			console.log(`Listening on http://localhost:${port}`);
		}
	});
};

start();
